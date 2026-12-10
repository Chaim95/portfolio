import { describe, expect, it } from "vitest";
import { parseEdgeRegion, regionCity } from "./edge-regions";

describe("parseEdgeRegion", () => {
  it("reads the edge region from the first part of x-vercel-id", () => {
    expect(parseEdgeRegion("fra1::iad1::sm6fm-1796891382857-942049e423e0")).toBe("fra1");
    expect(parseEdgeRegion("cdg1::lhr1::abc")).toBe("cdg1");
  });

  it("returns null for a missing or malformed header", () => {
    expect(parseEdgeRegion(null)).toBeNull();
    expect(parseEdgeRegion("")).toBeNull();
    expect(parseEdgeRegion("not-a-region")).toBeNull();
  });
});

describe("regionCity", () => {
  it("names known regions and returns null for unknown ones", () => {
    expect(regionCity("fra1")).toBe("Frankfurt");
    expect(regionCity("iad1")).toBe("Washington, D.C.");
    expect(regionCity("zzz9")).toBeNull();
  });
});
