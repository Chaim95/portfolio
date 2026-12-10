import type { SkillGroup } from "./types";

export const skills: SkillGroup[] = [
  {
    name: "Languages",
    items: ["C++", "C", "C#", "Java", "Python", "JavaScript", "TypeScript", "Assembly"],
  },
  {
    name: "Real-time and systems",
    items: ["Linux", "DDS", "Shared memory", "Threads and mutexes", "UDP", "CMake"],
  },
  { name: "Infrastructure", items: ["Docker", "Kubernetes", "Rancher", "Jenkins", "Git", "AWS"] },
  { name: "Testing", items: ["Google Test", "JUnit", "Test-driven development"] },
  {
    name: "Apps and web",
    items: [".NET", "WPF", "PyQt", "React", "Next.js", "Node.js", "ASP.NET Core", "MySQL"],
  },
  { name: "Ways of working", items: ["Development with AI agents", "Code review", "Onboarding"] },
];
