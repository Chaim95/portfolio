import { Panel } from "@/components/Panel";
import { StatusChip } from "@/components/StatusChip";
import { projects } from "@/content/projects";
import type { ProjectStatus } from "@/content/types";

const statusChip: Record<ProjectStatus, { label: string; tone: "nominal" | "idle" }> = {
  "open-source": { label: "Open source", tone: "nominal" },
  internal: { label: "Internal", tone: "idle" },
};

export function Projects() {
  const featured = projects.filter((project) => project.featured);
  const earlier = projects.filter((project) => !project.featured);

  return (
    <Panel
      id="projects"
      label="Projects"
      meta={`${featured.length} featured, ${earlier.length} earlier`}
    >
      <div className="grid gap-6 p-4 sm:grid-cols-2 sm:p-6 lg:grid-cols-3">
        {featured.map((project) => {
          const chip = statusChip[project.status];
          return (
            <article
              key={project.name}
              className="flex flex-col gap-3 rounded-md border border-line-strong p-6"
            >
              <StatusChip tone={chip.tone}>{chip.label}</StatusChip>
              <h3 className="text-xl font-semibold">{project.name}</h3>
              <p className="text-[15px] leading-6 text-ink-muted">{project.description}</p>
              <p className="mono mt-1 text-[13px] leading-5 text-ink-subtle">
                {project.stack.join(", ")}
              </p>
              {project.href && (
                <a
                  href={project.href}
                  className="mt-auto self-start pt-2 text-[15px] font-medium text-signal hover:text-signal-strong"
                >
                  Source code<span className="sr-only"> of {project.name}</span>
                </a>
              )}
            </article>
          );
        })}
      </div>

      <h3 className="sr-only">Earlier projects</h3>
      <ul className="px-4 pb-4 sm:px-6">
        {earlier.map((project) => (
          <li
            key={project.name}
            className="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-t border-line py-4"
          >
            <span className="basis-full text-[17px] font-semibold sm:basis-[260px]">
              {project.href ? (
                <a href={project.href} className="text-signal hover:text-signal-strong">
                  {project.name}
                </a>
              ) : (
                project.name
              )}
            </span>
            <span className="min-w-0 flex-[999_1_320px] text-[15px] leading-6 text-ink-muted">
              {project.description}
            </span>
            <span className="mono text-[13px] text-ink-subtle">{project.stack.join(", ")}</span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
