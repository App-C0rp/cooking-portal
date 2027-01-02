import type { MetadataRoute } from "next";
import { connection } from "next/server";

import { getPublicSiteUrl } from "@/config/site-url";
import { hasIndexableExploreFeed } from "@/features/explore/lib/explore.service";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const site = getPublicSiteUrl();
  if (!site) return [];

  const entries = [{ url: site.href }];
  if (await hasIndexableExploreFeed()) {
    entries.push({ url: new URL("/explore", site).href });
  }
  return entries;
}
