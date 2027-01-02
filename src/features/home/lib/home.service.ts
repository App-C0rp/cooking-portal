import "server-only";

import { cache } from "react";
import { z } from "zod";

import { getCookingApiBase } from "@/config/cooking-api";
import { readPublicCookingData } from "@/lib/cooking-api/public-data";
import { recipeSummaryListSchema } from "@/lib/cooking-api/recipe-summary.schema";

const ramadanSchema = z.object({
  is_ramadan: z.boolean(),
  day: z.int().nullable(),
  upcoming_meal: z.object({ value: z.string(), label: z.string() }),
  upcoming_meal_at: z.string(),
});

const feedPaths = {
  ramadan: "ramadan",
  carousel: "carousel",
  latest: "recipes",
  featured: "recipes?featured=1&has_video=1&per_page=2",
} as const;

function readApiBase(configuredBase: string | undefined) {
  const base = getCookingApiBase(configuredBase);
  if (!base) {
    const reason = configuredBase ? "invalid" : "missing";
    console.warn(`[home-api] COOKING_API_BASE_URL is ${reason}`);
  }
  return base;
}

export const getHomeData = cache((configuredBase: string | undefined) => {
  const base = readApiBase(configuredBase);
  return {
    ramadan: readPublicCookingData(base, feedPaths.ramadan, ramadanSchema, {
      feature: "home",
      resource: "ramadan",
    }),
    carousel: readPublicCookingData(
      base,
      feedPaths.carousel,
      recipeSummaryListSchema,
      {
        feature: "home",
        resource: "carousel",
      },
    ),
    latest: readPublicCookingData(
      base,
      feedPaths.latest,
      recipeSummaryListSchema,
      {
        feature: "home",
        resource: "latest",
      },
    ),
    featured: readPublicCookingData(
      base,
      feedPaths.featured,
      recipeSummaryListSchema,
      {
        feature: "home",
        resource: "featured",
      },
    ),
  };
});
