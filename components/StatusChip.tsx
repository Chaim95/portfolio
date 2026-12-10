import type { ReactNode } from "react";
import { Lamp, type LampTone } from "./Lamp";

export function StatusChip({
  tone,
  live = false,
  className = "",
  children,
}: {
  tone: LampTone;
  live?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`mono inline-flex items-center gap-2 self-start justify-self-start rounded-full border border-line-strong py-0.5 pr-3 pl-2.5 text-[13px] leading-[18px] text-ink-muted ${className}`}
    >
      <Lamp tone={tone} live={live} />
      {children}
    </span>
  );
}
