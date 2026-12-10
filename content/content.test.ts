import { describe, expect, it } from "vitest";
import { experience } from "./experience";
import { journey } from "./journey";
import { profile } from "./profile";
import { projects } from "./projects";
import { skills } from "./skills";

// Guards on the content itself, so a careless edit fails CI instead of reaching the site.

describe("experience", () => {
  it("lists roles newest first", () => {
    const starts = experience.map((role) => role.start);
    expect(starts).toEqual([...starts].sort((a, b) => b - a));
  });

  it("has at most one current role, and it comes first", () => {
    const current = experience.filter((role) => role.end === "now");
    expect(current.length).toBeLessThanOrEqual(1);
    if (current.length === 1) expect(experience[0]?.end).toBe("now");
  });
});

describe("projects", () => {
  it("links every open-source project to a public https address", () => {
    for (const project of projects.filter((p) => p.status === "open-source")) {
      expect(project.href, project.name).toMatch(/^https:\/\//);
    }
  });

  it("uses each project name once", () => {
    const names = projects.map((project) => project.name);
    expect(new Set(names).size).toBe(names.length);
  });
});

describe("journey", () => {
  it("has between three and eight stops with unique ids", () => {
    expect(journey.length).toBeGreaterThanOrEqual(3);
    expect(journey.length).toBeLessThanOrEqual(8);
    expect(new Set(journey.map((step) => step.id)).size).toBe(journey.length);
  });
});

describe("privacy", () => {
  it("never publishes a phone number", () => {
    const everything = JSON.stringify({ profile, experience, projects, skills, journey });
    // Seven or more digits in a row, allowing spaces, dashes and a leading +.
    expect(everything).not.toMatch(/\+?\d(?:[\s-]?\d){6,}/);
  });
});
