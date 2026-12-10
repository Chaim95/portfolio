"use client";

import { useEffect, useRef, useState } from "react";
import type { JourneyStep } from "@/content/types";
import { JourneyVisual } from "./JourneyVisuals";

/**
 * Scroll-driven story. From 1024 px the steps scroll on the right while the
 * diagram of the current stop stays in view on the left. On phones each step
 * carries its own diagram, and a progress strip sticks to the top of the panel.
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
  const step = steps[current];

  return (
    <div className="grid gap-x-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
      <div
        aria-hidden="true"
        className="sticky top-0 z-10 -mx-4 self-start bg-panel px-4 sm:-mx-6 sm:px-6 lg:top-6 lg:mx-0 lg:px-0 lg:py-10"
      >
        <div className="border-b border-line py-3 lg:border-b-0 lg:py-0">
          <div className="flex items-center gap-1.5">
            {steps.map((s, index) => (
              <span
                key={s.id}
                className={`h-1 flex-1 rounded-full transition-colors duration-500 ${index <= current ? "bg-signal" : "bg-line-strong"}`}
              />
            ))}
          </div>
          {step && (
            <p className="mono mt-2 text-[13px] leading-[18px] text-ink-muted">
              {current + 1}/{steps.length} {step.station} ({step.tech})
            </p>
          )}
        </div>
        {step && (
          <div className="mt-4 hidden overflow-hidden rounded-md border border-line bg-well lg:block">
            {/* The key restarts the diagram's animation on every new stop. */}
            <JourneyVisual key={step.id} id={step.id} />
          </div>
        )}
      </div>

      <ol>
        {steps.map((s, index) => {
          const isActive = active === null || active === index;
          return (
            <li
              key={s.id}
              ref={(element) => {
                stepRefs.current[index] = element;
              }}
              data-index={index}
              className={`flex min-h-[50vh] flex-col justify-center gap-3 py-8 transition-opacity duration-500 lg:min-h-[60vh] ${isActive ? "opacity-100" : "opacity-40"}`}
            >
              <div
                aria-hidden="true"
                className={`mb-2 overflow-hidden rounded-md border border-line bg-well lg:hidden ${isActive ? "" : "journey-paused"}`}
              >
                <JourneyVisual id={s.id} />
              </div>
              <p className="mono text-[13px] leading-[18px] text-ink-subtle">
                Step {index + 1} of {steps.length}: {s.station}, {s.tech}
              </p>
              <h3 className="text-2xl leading-8 font-semibold tracking-tight">{s.title}</h3>
              <p className="max-w-[52ch] text-[17px] leading-7 text-ink-muted">{s.body}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
