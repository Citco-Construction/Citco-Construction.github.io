import {
  commercialProjects,
  getDisplayImages,
  MAX_PROJECT_IMAGES,
  type ProjectType,
  projects,
  residentialProjects,
} from "../projects";

describe("MAX_PROJECT_IMAGES", () => {
  it("is a positive integer", () => {
    expect(Number.isInteger(MAX_PROJECT_IMAGES)).toBe(true);
    expect(MAX_PROJECT_IMAGES).toBeGreaterThan(0);
  });
});

describe("getDisplayImages", () => {
  it("returns at most MAX_PROJECT_IMAGES filenames", () => {
    const many = Array.from({ length: 20 }, (_, i) => `${i + 1}.jpg`);
    expect(getDisplayImages(many)).toHaveLength(MAX_PROJECT_IMAGES);
  });

  it("returns images[0] as the first element (hero shot)", () => {
    const imgs = ["hero.jpg", "a.jpg", "b.jpg"];
    expect(getDisplayImages(imgs)[0]).toBe("hero.jpg");
  });

  it("preserves order of the first MAX_PROJECT_IMAGES images", () => {
    const imgs = ["01.jpg", "02.jpg", "03.jpg", "04.jpg", "05.jpg", "06.jpg", "07.jpg"];
    expect(getDisplayImages(imgs)).toEqual([
      "01.jpg",
      "02.jpg",
      "03.jpg",
      "04.jpg",
      "05.jpg",
      "06.jpg",
    ]);
  });

  it("returns all images when count is below the cap", () => {
    const few = ["01.jpg", "02.jpg"];
    expect(getDisplayImages(few)).toEqual(["01.jpg", "02.jpg"]);
  });

  it("returns all images when count equals the cap exactly", () => {
    const exact = Array.from({ length: MAX_PROJECT_IMAGES }, (_, i) => `${i + 1}.jpg`);
    expect(getDisplayImages(exact)).toHaveLength(MAX_PROJECT_IMAGES);
    expect(getDisplayImages(exact)).toEqual(exact);
  });

  it("returns an empty array for an empty input", () => {
    expect(getDisplayImages([])).toEqual([]);
  });
});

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
      expect(p.slug).toMatch(/^[a-z0-9-]+$/);
      expect(p.slug).not.toMatch(/^-|-$/);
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

describe("projects type split", () => {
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
});

describe("projects ordering", () => {
  it("first three residential projects share the same category in both locales", () => {
    // The home page spotlight slices the first three residential projects; they must share one category.
    const first3 = residentialProjects.slice(0, 3);
    for (const project of first3) {
      expect(project.category.en).toBe(first3[0].category.en);
      expect(project.category.es).toBe(first3[0].category.es);
    }
  });
});
