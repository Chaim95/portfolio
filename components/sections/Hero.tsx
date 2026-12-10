import { ButtonLink } from "@/components/ButtonLink";
import { CameraFeed } from "@/components/CameraFeed";
import { Instruments } from "@/components/instruments/Instruments";
import { StatusChip } from "@/components/StatusChip";
import { profile } from "@/content/profile";

// The first screen: who, what, and the ways forward.
// Phones: a small feed beside the name, like a profile header, so everything fits one screen.
// From 640 px: text on the left, a large feed on the right.
export function Hero() {
  const chip = (
    <StatusChip tone="nominal">
      {profile.role} at {profile.employer}
    </StatusChip>
  );

  return (
    <section aria-labelledby="hero-title" className="rounded-md border border-line bg-panel">
      <div className="grid grid-cols-[72px_minmax(0,1fr)] items-center gap-x-4 gap-y-5 px-5 py-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,320px)] sm:gap-x-12 sm:p-12">
        <CameraFeed
          alt={`${profile.name}, smiling, in a white shirt`}
          className="col-start-1 row-start-1 sm:col-start-2 sm:row-span-2 sm:row-start-1"
        />

        <div className="col-start-2 row-start-1 flex min-w-0 flex-col items-start gap-5 sm:col-start-1 sm:self-end">
          <div className="hidden sm:block">{chip}</div>
          <h1
            id="hero-title"
            className="text-4xl leading-10 font-semibold tracking-tight text-balance sm:text-7xl"
          >
            {profile.name}
          </h1>
        </div>

        <div className="col-span-2 row-start-2 flex min-w-0 flex-col items-start gap-4 sm:col-span-1 sm:col-start-1 sm:gap-5 sm:self-start">
          <div className="sm:hidden">{chip}</div>
          <p className="max-w-[34ch] text-lg leading-7 font-[460] sm:text-[26px] sm:leading-[34px]">
            {profile.headline}
          </p>
          <p className="max-w-[62ch] text-base leading-7 text-ink-muted sm:text-[17px]">
            {profile.summary}
          </p>
          <div className="mt-1 grid w-full grid-cols-2 gap-3 sm:mt-2 sm:flex sm:w-auto sm:flex-wrap">
            <ButtonLink href="#contact">Get in touch</ButtonLink>
            <ButtonLink href={profile.cv} variant="attention" download>
              Download CV<span className="sr-only"> (PDF)</span>
            </ButtonLink>
            {/* GitHub is in the contact panel too; on phones the hero keeps the two main actions. */}
            <span className="hidden sm:contents">
              <ButtonLink href={profile.links.github} variant="secondary">
                View on GitHub
              </ButtonLink>
            </span>
          </div>
        </div>
      </div>
      <Instruments />
    </section>
  );
}
