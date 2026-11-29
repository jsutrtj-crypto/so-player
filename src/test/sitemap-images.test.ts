import { describe, expect, it } from "vitest";
import { sitemapImagesByPage } from "@/data/sitemap-images";
import { appScreenshots } from "@/data/screenshots";
import { downloadSteps } from "@/data/download-guide";
import { previousSteps, scanSteps } from "@/data/install-guide";
import { sitemapXML } from "@/lib/sitemap";

describe("Screenshot sitemap coverage", () => {
  it("includes all 7 app screenshots and all 12 guide screenshots on the homepage", () => {
    const images = sitemapImagesByPage["/"] ?? [];
    expect(images).toHaveLength(19);
    expect(new Set(images.map((image) => image.loc)).size).toBe(19);
    expect(images.map((image) => image.loc)).toEqual([
      ...appScreenshots.map((image) => image.src),
      ...[...downloadSteps, ...scanSteps, ...previousSteps].map((image) => image.src),
    ]);
  });

  it("only includes the 7 displayed app screenshots on App Details", () => {
    expect(sitemapImagesByPage["/app-details"]).toEqual(appScreenshots.map((image) => ({ loc: image.src })));
    expect(sitemapImagesByPage["/app-details"]).toHaveLength(7);
  });

  it("uses absolute public image URLs and escapes XML without inventing lastmod", () => {
    const xml = sitemapXML("https://so-player.lovable.app", [{ path: "/", images: [{ loc: "/shot.jpg?size=1&quality=2" }] }]);
    expect(xml).toContain("https://so-player.lovable.app/shot.jpg?size=1&amp;quality=2");
    expect(xml).toContain('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"');
    expect(xml).not.toContain("<lastmod>");
  });
});