import {
  commercialProjects,
  type ProjectType,
  projects,
  residentialProjects,
} from "@/content/projects";

describe("projects data", () => {
  it("every project has a valid type", () => {
    const validTypes: ProjectType[] = ["residential", "commercial"];
    for (const p of projects) {
      expect(validTypes).toContain(p.type);
    }
  });

  it("residentialProjects contains only residential type", () => {
    for (const p of residentialProjects) {
      expect(p.type).toBe("residential");
    }
  });

  it("commercialProjects contains only commercial type", () => {
    for (const p of commercialProjects) {
      expect(p.type).toBe("commercial");
    }
  });

  it("residential and commercial together equal the full list", () => {
    expect(residentialProjects.length + commercialProjects.length).toBe(projects.length);
  });

  it("every project has localized title and category", () => {
    for (const p of projects) {
      for (const locale of ["en", "es"] as const) {
        expect(p.title[locale]).toBeTruthy();
        expect(p.category[locale]).toBeTruthy();
      }
    }
  });

  it("every project has at least one image", () => {
    for (const p of projects) {
      expect(p.images.length).toBeGreaterThan(0);
    }
  });

  it("every project slug is unique", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
