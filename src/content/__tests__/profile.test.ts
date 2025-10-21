import { describe, expect, it } from "vitest";

import { profile } from "../profile";
import { aboutSection, introSection, workSection } from "../narratives";

describe("content structure", () => {
  it("provides primary profile metadata", () => {
    expect(profile.name).toBe("Anirach Mingkhwan");
    expect(profile.titles).toContain("Associate Professor");
    expect(profile.primaryAction.href).toMatch(/^https:\/\//);
    expect(profile.highlights.length).toBeGreaterThan(1);
  });

  it("ensures narrative sections include copy", () => {
    const sections = [introSection, workSection, aboutSection];

    sections.forEach((section) => {
      expect(section.paragraphs.length).toBeGreaterThan(0);
      section.paragraphs.forEach((paragraph) => {
        expect(typeof paragraph).toBe("string");
        expect(paragraph.length).toBeGreaterThan(20);
      });
    });
  });
});
