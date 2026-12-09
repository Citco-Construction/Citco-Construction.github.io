import { getDisplayImages, MAX_PROJECT_IMAGES, projects } from "../projects";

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
