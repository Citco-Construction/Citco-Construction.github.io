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

  it("project found by slug has required shape", () => {
    const project = projects.find((p) => p.slug === "amerant");
    expect(project).toBeDefined();
    expect(project).toHaveProperty("slug");
    expect(project).toHaveProperty("type");
    expect(project).toHaveProperty("title");
    expect(project).toHaveProperty("images");
    expect(project).toHaveProperty("category");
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
