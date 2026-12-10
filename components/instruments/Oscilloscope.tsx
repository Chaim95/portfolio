"use client";

import { useEffect, useRef } from "react";
import { RingBuffer } from "@/lib/ring-buffer";

const CAPACITY = 240; // about four seconds of frames at 60 Hz
const SCALE_MS = 50; // a frame time at the top of the screen
const BUDGET_MS = 1000 / 60; // the 60 fps frame budget, drawn as a dashed line
const MAX_GAP_MS = 250; // a longer gap (hidden tab, scrolled away) restarts the trace
const REPORT_EVERY_MS = 250; // how often the numeric readout updates

/**
 * Draws the time between animation frames in this browser, live, like an
 * oscilloscope. Every frame's duration goes into a ring buffer; the canvas
 * shows the newest samples on the right. Pauses when off screen.
 */
export function Oscilloscope({
  onReading,
}: {
  /** Called a few times a second with the mean of the latest frame times, in ms. */
  onReading: (meanMs: number) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onReadingRef = useRef(onReading);

  useEffect(() => {
    onReadingRef.current = onReading;
  }, [onReading]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const samples = new RingBuffer(CAPACITY);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const styles = getComputedStyle(canvas);
    const colors = {
      trace: styles.getPropertyValue("--color-signal").trim(),
      grid: styles.getPropertyValue("--color-line").trim(),
      budget: styles.getPropertyValue("--color-line-strong").trim(),
    };

    let width = 0;
    let height = 0;

    const yFor = (ms: number) => height - 6 - (Math.min(ms, SCALE_MS) / SCALE_MS) * (height - 12);

    const draw = () => {
      context.clearRect(0, 0, width, height);

      context.lineWidth = 1;
      context.strokeStyle = colors.grid;
      context.beginPath();
      for (const ms of [0, 25]) {
        const y = Math.round(yFor(ms)) + 0.5;
        context.moveTo(0, y);
        context.lineTo(width, y);
      }
      context.stroke();

      context.setLineDash([2, 6]);
      context.strokeStyle = colors.budget;
      context.beginPath();
      const budgetY = Math.round(yFor(BUDGET_MS)) + 0.5;
      context.moveTo(0, budgetY);
      context.lineTo(width, budgetY);
      context.stroke();
      context.setLineDash([]);

      const count = samples.size;
      if (count < 2) return;
      const step = width / (CAPACITY - 1);
      const firstX = width - (count - 1) * step;
      context.strokeStyle = colors.trace;
      context.lineWidth = 2;
      context.lineJoin = "round";
      context.beginPath();
      for (let i = 0; i < count; i++) {
        const x = firstX + i * step;
        const y = yFor(samples.at(i));
        if (i === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.stroke();
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    };

    let frame = 0;
    let running = false;
    let lastFrame = 0;
    let lastDraw = 0;
    let lastReport = 0;

    const tick = (now: number) => {
      if (lastFrame !== 0) {
        const delta = now - lastFrame;
        if (delta > MAX_GAP_MS) samples.clear();
        else samples.push(delta);
      }
      lastFrame = now;

      // With reduced motion the trace redraws once a second instead of sliding.
      if (now - lastDraw >= (reducedMotion.matches ? 1000 : 0)) {
        draw();
        lastDraw = now;
      }
      if (now - lastReport >= REPORT_EVERY_MS && samples.size >= 10) {
        onReadingRef.current(samples.meanOfLast(30));
        lastReport = now;
      }
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      lastFrame = 0;
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const visibility = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) start();
      else stop();
    });
    const size = new ResizeObserver(resize);
    visibility.observe(canvas);
    size.observe(canvas);

    return () => {
      stop();
      visibility.disconnect();
      size.disconnect();
    };
  }, []);

  return (
    <canvas ref={canvasRef} aria-hidden="true" className="block h-28 w-full rounded-sm bg-well" />
  );
}
