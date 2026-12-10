import type { ReactNode } from "react";
import { Lamp, type LampTone } from "./Lamp";

// The container every page section sits in: a header strip that names the section,
// an optional lamp for a real state, and an optional fact on the right.
// overflow-clip (not hidden) rounds the corners without creating a scroll
// container, so position: sticky still works inside.
export function Panel({
  id,
  label,
  meta,
  lamp,
  className = "",
  children,
}: {
  id: string;
  label: string;
  meta?: ReactNode;
  lamp?: LampTone;
  className?: string;
  children: ReactNode;
}) {
  const titleId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={`overflow-clip rounded-md border border-line bg-panel ${className}`}
    >
      <header className="mono flex items-center gap-2 border-b border-line px-4 py-3 text-sm text-ink-muted">
        {lamp && <Lamp tone={lamp} />}
        <h2 id={titleId}>{label}</h2>
        {meta && <span className="ml-auto text-ink-subtle">{meta}</span>}
      </header>
      {children}
    </section>
  );
}
