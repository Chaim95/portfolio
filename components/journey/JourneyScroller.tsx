"use client";

import { useEffect, useRef, useState } from "react";
import type { JourneyStep } from "@/content/types";

const ROW = 64; // height of one stop on the desktop diagram, in px

/**
 * Scroll-driven story: the steps scroll past on one side while a diagram stays
 * in view on the other, and a dot (the message) moves to the stop being read.
 * The step text is plain HTML, so the story reads fine without JavaScript.
 */
export function JourneyScroller({ steps }: { steps: JourneyStep[] }) {
  const [active, setActive] = useState<number | null>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    // A step becomes active when it crosses the middle of the viewport.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number((entry.target as HTMLElement).dataset.index));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const element of stepRefs.current) if (element) observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const current = active ?? 0;
  const progress = steps.length > 1 ? current / (steps.length - 1) : 0;
  const step = steps[current];

  return (
    <div className="grid gap-x-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      {/* The diagram: a strip on phones, a rail of stops from 1024 px. */}
      <div
        aria-hidden="true"
        className="sticky top-0 z-10 -mx-4 self-start bg-panel px-4 sm:-mx-6 sm:px-6 lg:top-6 lg:mx-0 lg:px-0 lg:py-10"
      >
        <div className="border-b border-line py-3 lg:hidden">
          <div className="relative flex items-center justify-between">
            <span className="absolute inset-x-1.5 top-1/2 h-0.5 -translate-y-1/2 bg-line-strong" />
            <span
              className="absolute left-1.5 top-1/2 h-0.5 -translate-y-1/2 bg-signal transition-[width] duration-500"
              style={{ width: `calc((100% - 12px) * ${progress})` }}
            />
            {steps.map((s, index) => (
              <span
                key={s.id}
                className={`relative size-3 rounded-full border-2 transition-colors duration-500 ${index <= current ? "border-signal bg-signal" : "border-line-strong bg-panel"}`}
              />
            ))}
          </div>
          {step && (
            <p className="mono mt-2 text-[13px] leading-[18px] text-ink-muted">
              {step.station} ({step.tech})
            </p>
          )}
        </div>

        <div className="relative hidden lg:block">
          <span
            className="absolute left-[11px] w-0.5 bg-line-strong"
            style={{ top: ROW / 2, height: (steps.length - 1) * ROW }}
          />
          <span
            className="absolute left-[11px] w-0.5 bg-signal transition-[height] duration-500"
            style={{ top: ROW / 2, height: current * ROW }}
          />
          <ol>
            {steps.map((s, index) => (
              <li key={s.id} className="flex items-center gap-4" style={{ height: ROW }}>
                <span
                  className={`relative size-6 shrink-0 rounded-full border-2 transition-colors duration-500 ${index < current ? "border-signal bg-signal-tint" : index === current ? "border-signal bg-panel" : "border-line-strong bg-panel"}`}
                />
                <span className="flex flex-col">
                  <span
                    className={`text-[15px] font-medium transition-colors duration-500 ${index === current ? "text-ink" : "text-ink-muted"}`}
                  >
                    {s.station}
                  </span>
                  <span className="mono text-[13px] leading-[18px] text-ink-subtle">{s.tech}</span>
                </span>
              </li>
            ))}
          </ol>
          {/* The message itself. */}
          <span
            className="absolute left-1 size-4 rounded-full bg-signal shadow-[0_0_0_6px_rgb(79_216_245/0.18)] transition-transform duration-500 ease-out"
            style={{ top: ROW / 2 - 8, transform: `translateY(${current * ROW}px)` }}
          />
        </div>
      </div>

      <ol>
        {steps.map((s, index) => (
          <li
            key={s.id}
            ref={(element) => {
              stepRefs.current[index] = element;
            }}
            data-index={index}
            className={`flex min-h-[40vh] flex-col justify-center gap-3 py-10 transition-opacity duration-500 lg:min-h-[55vh] ${active === null || active === index ? "opacity-100" : "opacity-40"}`}
          >
            <p className="mono text-[13px] leading-[18px] text-ink-subtle">
              Step {index + 1} of {steps.length}: {s.station}, {s.tech}
            </p>
            <h3 className="text-2xl leading-8 font-semibold tracking-tight">{s.title}</h3>
            <p className="max-w-[52ch] text-[17px] leading-7 text-ink-muted">{s.body}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
