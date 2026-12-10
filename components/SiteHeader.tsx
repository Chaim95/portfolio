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
        className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-x-8 gap-y-1 px-4 py-2 sm:px-12"
      >
        <a href="#top" className="py-2 text-lg font-semibold tracking-tight text-ink">
          {profile.name}
        </a>
        <ul className="flex flex-wrap gap-x-6 text-[15px] sm:ml-auto">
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
