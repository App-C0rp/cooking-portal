import type { Metadata } from "next";

import { getPublicSiteUrl } from "@/config/site-url";

export { HomePage as default } from "@/features/home/page";

const canonical = getPublicSiteUrl();

export const metadata: Metadata = {
  title: "مطبخنا | وصفات رمضان وأفكار للفطار",
  description: "اكتشف وصفات وأفكار لسفرة رمضان مع مطبخنا.",
  ...(canonical
    ? { alternates: { canonical } }
    : { robots: { index: false, follow: true } }),
};
