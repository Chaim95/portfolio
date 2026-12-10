import type { ReactNode } from "react";
import { Lamp, type LampTone } from "./Lamp";

export function StatusChip({
  tone,
  live = false,
  children,
}: {
  tone: LampTone;
  live?: boolean;
  children: ReactNode;
}) {
  return (
    <span className="mono inline-flex items-center gap-2 self-start rounded-full border border-line-strong py-0.5 pr-3 pl-2.5 text-[13px] leading-[18px] text-ink-muted">
      <Lamp tone={tone} live={live} />
      {children}
    </span>
  );
}
