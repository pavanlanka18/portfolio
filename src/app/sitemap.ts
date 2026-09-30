import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// `/` is the only real route; sections are in-page anchors and don't belong here.
// Static route, so `new Date()` resolves once — at build time.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
