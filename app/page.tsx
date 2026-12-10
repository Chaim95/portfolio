// First light: the smallest page that proves the whole pipeline works,
// from a commit on GitHub to a build on Vercel. Every value shown is real.

const commit = process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "local";
const environment = process.env.VERCEL_ENV ?? "development";
const builtAt = new Date().toISOString().replace("T", " ").slice(0, 16) + " UTC";

const readings = [
  { label: "Commit", value: commit },
  { label: "Environment", value: environment },
  { label: "Built at", value: builtAt },
];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center px-6 py-16">
      <section
        aria-labelledby="title"
        className="overflow-hidden rounded-md border border-line bg-panel"
      >
        <header className="mono flex items-center gap-2 border-b border-line px-4 py-3 text-sm text-ink-muted">
          <span aria-hidden="true" className="size-2 rounded-full bg-nominal" />
          <span>System online</span>
        </header>

        <div className="flex flex-col gap-5 p-6 sm:p-10">
          <h1 id="title" className="text-5xl font-semibold tracking-tight text-balance sm:text-6xl">
            Chaim Ashkenazi
          </h1>
          <p className="max-w-prose text-lg text-ink-muted">
            Software engineer building real-time C++ services. This site is being built in the open,
            one pull request at a time.
          </p>

          <dl className="mt-2 grid gap-4 border-t border-line pt-6 sm:grid-cols-3">
            {readings.map((r) => (
              <div key={r.label} className="flex flex-col gap-1">
                <dt className="text-sm text-ink-muted">{r.label}</dt>
                <dd className="mono text-lg">{r.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
