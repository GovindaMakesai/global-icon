import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  if (!base) return [];
  return ["/", "/privacy", "/terms"].map((path) => ({
    url: `${base}${path === "/" ? "" : path}`,
  }));
}
