import type { Profile } from "./types";

export const profile: Profile = {
  name: "Chaim Ashkenazi",
  role: "Software engineer",
  employer: "Elta Systems",
  headline: "I build real-time C++ services that stay fast and reliable under load.",
  summary:
    "Low-latency microservices on Linux, the messaging between them, and the desktop tools people use to watch them run.",
  about:
    "I work where timing matters: low-latency services, and the tools that show people what those services are doing.",
  location: "Beit Shemesh, Israel",
  languages: ["Hebrew", "English"],
  email: "95chaim@gmail.com",
  cv: "/cv/Chaim-Ashkenazi-CV.pdf",
  links: {
    github: "https://github.com/Chaim95",
    linkedin: "https://www.linkedin.com/in/chaim-ashkenazi-b28ba9226",
    repository: "https://github.com/Chaim95/portfolio",
  },
  education: [
    {
      title: "B.Sc. Software Engineering",
      school: "Jerusalem College of Technology",
      years: "2020 to 2025",
    },
    { title: "OS and networking course", school: "John Bryce", years: "2018" },
  ],
};
