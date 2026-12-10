import { Panel } from "@/components/Panel";
import { TagList } from "@/components/TagList";
import { experience } from "@/content/experience";
import type { Role } from "@/content/types";

function period(role: Role) {
  return `${role.start} to ${role.end === "now" ? "now" : role.end}`;
}

export function Experience({ className = "" }: { className?: string }) {
  return (
    <Panel
      id="experience"
      label="Experience"
      lamp="nominal"
      meta={`${experience.length} roles`}
      className={className}
    >
      <ol className="px-4 pt-8 sm:pr-8 sm:pl-6">
        {experience.map((role, index) => {
          const current = role.end === "now";
          const last = index === experience.length - 1;
          return (
            <li
              key={`${role.organisation}-${role.start}`}
              className="grid grid-cols-[16px_minmax(0,1fr)] gap-x-4 sm:grid-cols-[104px_16px_minmax(0,1fr)]"
            >
              <span className="mono hidden pt-1 text-right text-sm text-ink-subtle sm:block">
                {period(role)}
              </span>
              <span aria-hidden="true" className="relative">
                <span
                  className={`absolute top-0 left-[7px] w-0.5 bg-line-strong ${last ? "h-3.5" : "bottom-0"}`}
                />
                <span
                  className={`absolute top-[7px] left-0.5 size-3 rounded-full ${current ? "bg-nominal" : "border-2 border-ink-subtle bg-panel"}`}
                />
              </span>
              <div className="pb-8">
                <p className="mono pt-1 pb-1 text-sm text-ink-subtle sm:hidden">{period(role)}</p>
                <h3 className="text-xl font-semibold">{role.title}</h3>
                <p className="mt-0.5 text-[15px] leading-[22px] text-ink-muted">
                  {role.organisation}
                </p>
                <ul className="mt-3 flex max-w-[62ch] list-disc flex-col gap-1.5 pl-[18px] text-[15px] leading-6 text-ink-muted">
                  {role.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
                {role.tags.length > 0 && (
                  <div className="mt-4">
                    <TagList items={role.tags} label={`Technologies at ${role.organisation}`} />
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </Panel>
  );
}
