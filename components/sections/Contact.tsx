import { ButtonLink } from "@/components/ButtonLink";
import { Panel } from "@/components/Panel";
import { profile } from "@/content/profile";

export function Contact() {
  return (
    <Panel id="contact" label="Contact">
      <div className="flex flex-wrap items-center gap-x-12 gap-y-6 px-6 py-8">
        <div className="min-w-0 flex-[999_1_420px]">
          <p className="text-[28px] leading-9 font-semibold tracking-tight sm:text-[32px] sm:leading-10">
            Email is the fastest way to reach me.
          </p>
          <p className="mono mt-2 text-base break-all text-ink-muted">{profile.email}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={`mailto:${profile.email}`}>Send an email</ButtonLink>
          <ButtonLink href={profile.links.linkedin} variant="secondary">
            LinkedIn
          </ButtonLink>
          <ButtonLink href={profile.links.github} variant="secondary">
            GitHub
          </ButtonLink>
        </div>
      </div>
    </Panel>
  );
}
