import type { Role } from "./types";

// Newest first. Employer work is described at the level of technologies only.
export const experience: Role[] = [
  {
    title: "Software Developer",
    organisation: "Elta Systems",
    start: 2023,
    end: "now",
    highlights: [
      "Real-time services in modern C++ inside a distributed system, tuned for low latency and reliability on Linux.",
      "Microservices that talk over DDS and shared memory, built with threads, mutexes and careful timing.",
      "Earlier: a monitoring tool with a WPF desktop client for live data from Linux controllers.",
      "Started a knowledge hub that helps new engineers through permissions, setup and their first weeks.",
    ],
    tags: ["C++", "DDS", "Linux", "Kubernetes", "Jenkins", "WPF"],
  },
  {
    title: "Information Security Administrator",
    organisation: "Lahav 433, Israel Police",
    start: 2017,
    end: 2019,
    highlights: [
      "Ran information security and access rights for the whole unit and led several high-responsibility projects.",
      "Certificate of Excellence from the Investigations and Intelligence Division.",
    ],
    tags: [],
  },
];
