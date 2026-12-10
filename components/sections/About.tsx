import { Panel } from "@/components/Panel";
import { profile } from "@/content/profile";

export function About({ className = "" }: { className?: string }) {
  return (
    <Panel id="about" label="About" className={className}>
      <div className="flex flex-col gap-5 p-6">
        <p className="text-base leading-[26px]">{profile.about}</p>
        <dl className="grid grid-cols-[max-content_minmax(0,1fr)] gap-x-4 gap-y-2.5 text-[15px] leading-[22px]">
          <dt className="text-ink-subtle">Based in</dt>
          <dd>{profile.location}</dd>
          <dt className="text-ink-subtle">Languages</dt>
          <dd>{profile.languages.join(", ")}</dd>
          {profile.education.map((item) => (
            <div key={item.title} className="contents">
              <dt className="text-ink-subtle">{item.years}</dt>
              <dd>
                {item.title}, {item.school}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Panel>
  );
}
