import type { MetadataRoute } from "next";

import { getPublicSiteUrl } from "@/config/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getPublicSiteUrl();
  return site ? [{ url: site.href }] : [];
}
