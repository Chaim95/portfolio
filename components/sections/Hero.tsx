import { ButtonLink } from "@/components/ButtonLink";
import { CameraFeed } from "@/components/CameraFeed";
import { StatusChip } from "@/components/StatusChip";
import { profile } from "@/content/profile";

// The first screen: who, what, and the three ways forward.
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="rounded-md border border-line bg-panel">
      <div className="flex flex-wrap items-center gap-x-12 gap-y-6 px-6 py-8 sm:p-12">
        <div className="flex min-w-0 flex-[999_1_520px] flex-col items-start gap-5">
          <StatusChip tone="nominal">
            {profile.role} at {profile.employer}
          </StatusChip>
          <h1
            id="hero-title"
            className="text-5xl font-semibold tracking-tight text-balance sm:text-7xl"
          >
            {profile.name}
          </h1>
          <p className="max-w-[34ch] text-xl leading-8 font-[460] sm:text-[26px] sm:leading-[34px]">
            {profile.headline}
          </p>
          <p className="max-w-[62ch] text-[17px] leading-7 text-ink-muted">{profile.summary}</p>
          <div className="mt-2 flex flex-wrap gap-3">
            <ButtonLink href="#contact">Get in touch</ButtonLink>
            <ButtonLink href={profile.cv} variant="attention" download>
              Download CV<span className="sr-only"> (PDF)</span>
            </ButtonLink>
            <ButtonLink href={profile.links.github} variant="secondary">
              View on GitHub
            </ButtonLink>
          </div>
        </div>
        <CameraFeed
          alt={`${profile.name}, smiling, in a white shirt`}
          className="order-first w-28 flex-none sm:order-none sm:w-full sm:max-w-[320px] sm:flex-[1_1_260px]"
        />
      </div>
    </section>
  );
}
