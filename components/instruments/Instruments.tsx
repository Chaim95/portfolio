"use client";

import { useCallback, useEffect, useState } from "react";
import { Lamp } from "@/components/Lamp";
import type { EdgeInfo } from "@/lib/edge-regions";
import { Oscilloscope } from "./Oscilloscope";

type Edge = EdgeInfo & { roundTripMs: number | null };

/** Time from navigation start to the end of the load event, from the Navigation Timing API. */
function readPageLoad(): number | null {
  const [entry] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  if (!entry || entry.loadEventEnd <= 0) return null;
  return Math.round(entry.loadEventEnd);
}

/** Shortest of three round trips to a small static file on Vercel's edge, in ms. */
async function measureRoundTrip(signal: AbortSignal): Promise<number> {
  const times: number[] = [];
  for (let i = 0; i < 3; i++) {
    const startedAt = performance.now();
    await fetch("/ping.txt", { method: "HEAD", cache: "no-store", signal });
    times.push(performance.now() - startedAt);
  }
  return Math.round(Math.min(...times));
}

/**
 * The live readings under the hero. Every number is measured on this visit:
 * frame time from the browser, page load from the Navigation Timing API, and the
 * edge region and round trip from Vercel.
 */
export function Instruments() {
  const [frameMs, setFrameMs] = useState<number | null>(null);
  const [pageLoadMs, setPageLoadMs] = useState<number | null>(null);
  const [edge, setEdge] = useState<Edge | null>(null);
  const [edgeFailed, setEdgeFailed] = useState(false);

  const onReading = useCallback((meanMs: number) => setFrameMs(meanMs), []);

  useEffect(() => {
    // The load event may still be running; read the timing just after it ends.
    const read = () => window.setTimeout(() => setPageLoadMs(readPageLoad()), 0);
    if (document.readyState === "complete") {
      const timer = read();
      return () => window.clearTimeout(timer);
    }
    window.addEventListener("load", read, { once: true });
    return () => window.removeEventListener("load", read);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    (async () => {
      try {
        const response = await fetch("/api/edge", { cache: "no-store", signal: controller.signal });
        const info = (await response.json()) as EdgeInfo;
        const roundTripMs = await measureRoundTrip(controller.signal);
        setEdge({ ...info, roundTripMs });
      } catch (error) {
        if (!controller.signal.aborted) setEdgeFailed(true);
        if (process.env.NODE_ENV === "development") console.warn(error);
      }
    })();
    return () => controller.abort();
  }, []);

  const live = frameMs !== null;
  const edgeNote = edge
    ? [edge.city, edge.roundTripMs !== null ? `${edge.roundTripMs} ms away` : null]
        .filter(Boolean)
        .join(", ")
    : edgeFailed
      ? "Unavailable"
      : "Locating";

  return (
    <div className="flex flex-wrap items-center gap-6 border-t border-line px-5 py-6 sm:px-12 sm:py-7">
      <div className="flex min-w-0 flex-[999_1_460px] flex-col gap-2">
        <p className="flex items-center gap-2 text-sm text-ink-muted">
          <Lamp tone={live ? "signal" : "idle"} live={live} />
          Frame time in your browser, {live ? "live" : "acquiring"}
        </p>
        <Oscilloscope onReading={onReading} />
        <p className="text-[13px] leading-[18px] text-ink-subtle">
          Measured on this visit. The dashed line is the 16.7 ms budget for 60 frames a second.
        </p>
      </div>

      <dl className="grid flex-[1_1_280px] grid-cols-3 gap-4">
        <Reading label="Frame time" value={frameMs?.toFixed(1)} unit="ms" note="Last 30 frames" />
        <Reading label="Page load" value={pageLoadMs?.toString()} unit="ms" note="This visit" />
        <Reading label="Served from" value={edge?.region ?? undefined} note={edgeNote} />
      </dl>
    </div>
  );
}

function Reading({
  label,
  value,
  unit,
  note,
}: {
  label: string;
  value: string | undefined;
  unit?: string;
  note: string;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <dt className="text-sm text-ink-muted">{label}</dt>
      <dd className="mono text-[26px] leading-8 font-medium sm:text-[32px] sm:leading-9">
        {value ?? <span className="text-ink-subtle">–</span>}
        {value && unit && <span className="ml-1 text-[15px] text-ink-subtle">{unit}</span>}
      </dd>
      <dd className="text-[13px] leading-[18px] text-ink-subtle">{note}</dd>
    </div>
  );
}
