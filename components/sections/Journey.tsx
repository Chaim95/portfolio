import { JourneyScroller } from "@/components/journey/JourneyScroller";
import { Panel } from "@/components/Panel";
import { journey } from "@/content/journey";

export function Journey() {
  return (
    <Panel id="journey" label="From sensor to screen" meta={`${journey.length} stops`}>
      <p className="max-w-[62ch] px-4 pt-6 text-[17px] leading-7 sm:px-6">
        Most of my work happens between a sensor and a screen. Scroll to follow one reading along
        the way.
      </p>
      <JourneyScroller steps={journey} />
    </Panel>
  );
}
