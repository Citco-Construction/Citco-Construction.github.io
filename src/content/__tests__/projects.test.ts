import { projects } from "../projects";

describe("projects ordering", () => {
  it("first three projects share the same category in both locales", () => {
    // The home page spotlight slices the first three projects; they must share one category.
    const first3 = projects.slice(0, 3);
    for (const project of first3) {
      expect(project.category.en).toBe(projects[0].category.en);
      expect(project.category.es).toBe(projects[0].category.es);
    }
  });

  it("every project has at least one image", () => {
    for (const project of projects) {
      expect(project.images.length).toBeGreaterThan(0);
    }
  });

  it("every project slug is unique", () => {
    const slugs = projects.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
