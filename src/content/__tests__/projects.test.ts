import { projects } from "../projects";

describe("projects data", () => {
  it("exports at least one project", () => {
    expect(projects.length).toBeGreaterThan(0);
  });

  it("every project has a slug, title, category, and images array", () => {
    for (const p of projects) {
      expect(typeof p.slug).toBe("string");
      expect(p.slug.length).toBeGreaterThan(0);
      expect(typeof p.title.en).toBe("string");
      expect(p.title.en.length).toBeGreaterThan(0);
      expect(typeof p.title.es).toBe("string");
      expect(p.title.es.length).toBeGreaterThan(0);
      expect(typeof p.category.en).toBe("string");
      expect(p.category.en.length).toBeGreaterThan(0);
      expect(typeof p.category.es).toBe("string");
      expect(p.category.es.length).toBeGreaterThan(0);
      expect(Array.isArray(p.images)).toBe(true);
      expect(p.images.length).toBeGreaterThan(0);
    }
  });

  it("slugs are unique", () => {
    const slugs = projects.map((p) => p.slug);
    const unique = new Set(slugs);
    expect(unique.size).toBe(slugs.length);
  });

  it("slugs are URL-safe kebab-case", () => {
    for (const p of projects) {
      expect(p.slug).toMatch(/^[a-z0-9]([a-z0-9-]*[a-z0-9])?$/);
    }
  });

  it("no project title or slug contains a client last name", () => {
    const lastNames = ["burnstein", "chawla", "kern"];
    for (const p of projects) {
      for (const name of lastNames) {
        expect(p.slug.toLowerCase()).not.toContain(name);
        expect(p.title.en.toLowerCase()).not.toContain(name);
        expect(p.title.es.toLowerCase()).not.toContain(name);
      }
    }
  });

  it("every image filename ends with .jpg", () => {
    for (const p of projects) {
      for (const img of p.images) {
        expect(img).toMatch(/\.jpg$/);
      }
    }
  });
});
