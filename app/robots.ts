import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    // A sitemap index; it lists one localised sitemap per language.
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
