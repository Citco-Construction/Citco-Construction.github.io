import { siteConfig } from "../site";

describe("siteConfig shortDescription", () => {
  it("shortDescription is a non-empty string", () => {
    expect(typeof siteConfig.shortDescription).toBe("string");
    expect(siteConfig.shortDescription.length).toBeGreaterThan(0);
  });

  it("shortDescription has no leading or trailing whitespace", () => {
    expect(siteConfig.shortDescription.trim()).toBe(siteConfig.shortDescription);
  });
});
