import { ButtonLink } from "@/components/ButtonLink";
import { StatusChip } from "@/components/StatusChip";
import { profile } from "@/content/profile";

// The first screen. The camera feed, the CV download and the live instruments join it next.
export function Intro() {
  return (
    <section
      aria-labelledby="intro-title"
      className="rounded-md border border-line bg-panel px-6 py-8 sm:p-12"
    >
      <StatusChip tone="nominal">
        {profile.role} at {profile.employer}
      </StatusChip>
      <h1
        id="intro-title"
        className="mt-5 text-5xl font-semibold tracking-tight text-balance sm:text-7xl"
      >
        {profile.name}
      </h1>
      <p className="mt-5 max-w-[34ch] text-xl leading-8 font-[460] sm:text-[26px] sm:leading-[34px]">
        {profile.headline}
      </p>
      <p className="mt-5 max-w-[62ch] text-[17px] leading-7 text-ink-muted">{profile.summary}</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <ButtonLink href="#contact">Get in touch</ButtonLink>
        <ButtonLink href={profile.links.github} variant="secondary">
          View on GitHub
        </ButtonLink>
      </div>
    </section>
  );
}
