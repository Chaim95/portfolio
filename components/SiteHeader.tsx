import { profile } from "@/content/profile";

const sections = [
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <a
        href="#main"
        className="sr-only rounded-sm bg-signal px-3 py-2 text-on-signal focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
      >
        Skip to content
      </a>
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-[1200px] items-center gap-x-8 px-4 py-1 sm:px-12 sm:py-2"
      >
        {/* On phones the hero shows the name right below, so the bar keeps only the sections. */}
        <a
          href="#top"
          className="hidden py-2 text-lg font-semibold tracking-tight text-ink sm:block"
        >
          {profile.name}
        </a>
        <ul className="flex gap-x-5 text-[15px] sm:ml-auto sm:gap-x-6">
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className="inline-block py-2.5 text-ink-muted hover:text-signal"
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
