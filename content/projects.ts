import type { Project } from "./types";

export const projects: Project[] = [
  {
    name: "Real-time monitoring tool",
    description:
      "Lets operators watch and change live values on Linux controllers from a Windows desktop.",
    stack: ["C++", "C#", "WPF with MVVM", "UDP", "Linux"],
    status: "internal",
    featured: true,
  },
  {
    name: "Magnet Studio",
    description:
      "Lays out event photos as magnets on A4 pages and prints them, entirely in the browser and offline.",
    stack: ["PWA", "Web Workers", "OffscreenCanvas", "IndexedDB"],
    status: "open-source",
    featured: true,
    href: "https://github.com/Chaim95/photo_editor",
  },
  {
    name: "This site",
    description:
      "Built in the open: every change is checked on a pull request and deployed from main.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "GitHub Actions", "Vercel"],
    status: "open-source",
    featured: true,
    href: "https://github.com/Chaim95/portfolio",
  },
  {
    name: "Drone delivery system",
    description:
      "Three-layer .NET app with a WPF client, a multithreaded simulator and XML storage.",
    stack: ["C#", "WPF", "XML"],
    status: "internal",
    featured: false,
  },
  {
    name: "Graphics library",
    description:
      "Object-oriented rendering library written test-first, using Builder, NVI and Wrapper patterns.",
    stack: ["Java", "JUnit"],
    status: "internal",
    featured: false,
  },
  {
    name: "Full-stack web app",
    description:
      "REST API with authentication and a responsive React client, built with clean separation of layers.",
    stack: ["React", "ASP.NET Core", "Entity Framework"],
    status: "open-source",
    featured: false,
    href: "https://github.com/Chaim95/FSWD-final-porject-client",
  },
  {
    name: "Book management",
    description: "Desktop app and API for managing a book collection, built as a team of two.",
    stack: ["Python", "PyQt", "REST"],
    status: "open-source",
    featured: false,
    href: "https://github.com/ShmuelAmir/books-qt",
  },
];
