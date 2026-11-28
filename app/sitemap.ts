import type { MetadataRoute } from "next";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: "https://frenzlyss-sketch.github.io/stroikaveka-nsk/", lastModified: new Date("2026-11-28") }];
}
