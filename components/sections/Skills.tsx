import { Panel } from "@/components/Panel";
import { skills } from "@/content/skills";

export function Skills() {
  return (
    <Panel id="skills" label="Skills">
      <div className="grid gap-x-8 gap-y-6 p-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => (
          <div key={group.name}>
            <h3 className="mb-2.5 text-[15px] font-semibold">{group.name}</h3>
            <p className="mono text-sm leading-6 text-ink-muted">{group.items.join(", ")}</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}
