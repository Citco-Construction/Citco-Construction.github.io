import fs from "node:fs";
import path from "node:path";
import { projects } from "@/content/projects";

describe("projects data", () => {
  it("contains no reference to Amerant", () => {
    for (const p of projects) {
      expect(p.slug).not.toMatch(/amerant/i);
      expect(p.title.en).not.toMatch(/amerant/i);
      expect(p.title.es).not.toMatch(/amerant/i);
      expect(p.category.en).not.toMatch(/amerant/i);
      expect(p.category.es).not.toMatch(/amerant/i);
    }
  });

  it("contains no reference to Miami Heat", () => {
    for (const p of projects) {
      expect(p.slug).not.toMatch(/miami[\s-]heat/i);
      expect(p.title.en).not.toMatch(/miami[\s-]heat/i);
      expect(p.title.es).not.toMatch(/miami[\s-]heat/i);
      expect(p.category.en).not.toMatch(/miami[\s-]heat/i);
      expect(p.category.es).not.toMatch(/miami[\s-]heat/i);
    }
  });

  it("has a commercial-project entry with non-empty titles", () => {
    const entry = projects.find((p) => p.slug === "commercial-project");
    if (!entry) {
      throw new Error("commercial-project entry missing from projects data");
    }
    expect(entry.title.en.length).toBeGreaterThan(0);
    expect(entry.title.es.length).toBeGreaterThan(0);
  });

  it("every project has a non-empty slug, titles, categories, and at least one image", () => {
    for (const p of projects) {
      expect(p.slug.length).toBeGreaterThan(0);
      expect(p.title.en.length).toBeGreaterThan(0);
      expect(p.title.es.length).toBeGreaterThan(0);
      expect(p.category.en.length).toBeGreaterThan(0);
      expect(p.category.es.length).toBeGreaterThan(0);
      expect(p.images.length).toBeGreaterThan(0);
    }
  });

  it("every project has unique image filenames with .jpg extension", () => {
    for (const p of projects) {
      const unique = new Set(p.images);
      expect(unique.size).toBe(p.images.length);
      for (const img of p.images) {
        expect(img).toMatch(/\.jpg$/i);
      }
    }
  });

  it("all slugs are unique", () => {
    const slugs = projects.map((p) => p.slug);
    const unique = new Set(slugs);
    expect(unique.size).toBe(slugs.length);
  });

  it("every project image file exists on disk", () => {
    const projectsRoot = path.join(process.cwd(), "public", "images", "projects");
    for (const p of projects) {
      for (const img of p.images) {
        const imgPath = path.join(projectsRoot, p.slug, img);
        expect(fs.existsSync(imgPath)).toBe(true);
      }
    }
  });
});
