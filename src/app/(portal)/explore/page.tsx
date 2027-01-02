import type { Metadata } from "next";

import { getPublicSiteUrl } from "@/config/site-url";
import {
  exploreQuery,
  readExploreFilters,
} from "@/features/explore/lib/explore-filters";
import { hasIndexableExploreFeed } from "@/features/explore/lib/explore.service";

export { ExplorePage as default } from "@/features/explore/page";

export async function generateMetadata({
  searchParams,
}: PageProps<"/explore">): Promise<Metadata> {
  const site = getPublicSiteUrl();
  const filtered = Boolean(
    exploreQuery(readExploreFilters(await searchParams)),
  );
  const indexable = site && !filtered && (await hasIndexableExploreFeed());

  return {
    title: "اكتشف وصفات الشيف | مطبخنا",
    description:
      "تصفّح وصفات مطبخنا حسب الوجبة ونوع الطبق، واكتشف أفكارًا جديدة لسفرتك.",
    alternates: site ? { canonical: new URL("/explore", site) } : undefined,
    robots: indexable ? undefined : { index: false, follow: true },
  };
}
