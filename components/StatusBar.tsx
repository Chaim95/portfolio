import { profile } from "@/content/profile";
import { buildInfo } from "@/lib/build-info";
import { Lamp } from "./Lamp";

// The footer reads like a monitor's status line: which build is live, and where it came from.
export function StatusBar() {
  return (
    <footer className="mt-12 border-t border-line">
      <div className="mono mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-7 gap-y-1.5 px-4 py-3.5 text-xs leading-4 text-ink-subtle sm:px-12">
        <span className="inline-flex items-center gap-1.5">
          <Lamp tone="nominal" />
          {buildInfo.environment}
        </span>
        <span>
          Commit{" "}
          {buildInfo.commitUrl ? (
            <a href={buildInfo.commitUrl} className="text-ink-muted hover:text-signal">
              {buildInfo.commit}
            </a>
          ) : (
            buildInfo.commit
          )}
        </span>
        <span>
          Built <time dateTime={buildInfo.builtAtIso}>{buildInfo.builtAtLabel}</time>
        </span>
        <span>Next.js on Vercel</span>
        <a href={profile.links.repository} className="text-ink-muted hover:text-signal sm:ml-auto">
          Source on GitHub
        </a>
      </div>
    </footer>
  );
}
