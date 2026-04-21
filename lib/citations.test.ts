import { describe, it, expect } from "vitest";
import { getCitation, allCitations, formatCitation } from "./citations";

describe("getCitation", () => {
  it("returns a known citation", () => {
    const c = getCitation("philip2022");
    expect(c.year).toBe(2022);
    expect(c.venue).toContain("Earth System");
  });

  it("throws on unknown code", () => {
    expect(() => getCitation("does-not-exist")).toThrow(/citation/i);
  });
});

describe("allCitations", () => {
  it("returns all seeded citations", () => {
    const all = allCitations();
    expect(all.length).toBeGreaterThanOrEqual(3);
    expect(all.every((c) => c.id)).toBe(true);
  });
});

describe("formatCitation", () => {
  it("formats a paper citation", () => {
    const out = formatCitation(getCitation("philip2022"));
    expect(out).toContain("Philip");
    expect(out).toContain("2022");
  });

  it("formats a glossary entry without authors", () => {
    const out = formatCitation(getCitation("ams-glossary-cape"));
    expect(out).toContain("AMS Glossary");
  });
});
