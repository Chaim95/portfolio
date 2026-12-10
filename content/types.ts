// The shape of every piece of content on the site. Pages read these types;
// changing a word means editing a content file, never a component.

export type Profile = {
  name: string;
  role: string;
  employer: string;
  headline: string;
  summary: string;
  about: string;
  location: string;
  languages: string[];
  email: string;
  /** Path of the downloadable CV, a version without the phone number. */
  cv: string;
  links: {
    github: string;
    linkedin: string;
    repository: string;
  };
  education: Education[];
};

export type Education = {
  title: string;
  school: string;
  years: string;
};

export type Role = {
  title: string;
  organisation: string;
  start: number;
  end: number | "now";
  highlights: string[];
  tags: string[];
};

export type ProjectStatus = "internal" | "open-source";

export type Project = {
  name: string;
  description: string;
  stack: string[];
  status: ProjectStatus;
  featured: boolean;
  href?: string;
};

export type SkillGroup = {
  name: string;
  items: string[];
};

export type JourneyStep = {
  id: string;
  /** Short name of the stop, shown on the diagram. */
  station: string;
  /** The technology at that stop. */
  tech: string;
  title: string;
  body: string;
};
