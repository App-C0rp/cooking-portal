import "server-only";

import { cache } from "react";
import { z } from "zod";

import { getCookingApiBase } from "@/config/cooking-api";
import { readPublicCookingData } from "@/lib/cooking-api/public-data";
import { recipeSummaryListSchema } from "@/lib/cooking-api/recipe-summary.schema";

import { type ExploreFilters, exploreQuery } from "./explore-filters";

const categorySchema = z.object({
  id: z.int(),
  name: z.string().nullable(),
});
const dishTypesSchema = z.array(
  categorySchema.extend({ image: z.object({ url: z.string() }).nullable() }),
);
const mealsSchema = z.array(
  dishTypesSchema.element.extend({ slug: z.string() }),
);

// Metadata and the results view use the same recipe feed within a render.
const getExploreRecipes = cache((query: string) =>
  readPublicCookingData(
    getCookingApiBase(process.env.COOKING_API_BASE_URL),
    `recipes${query}`,
    recipeSummaryListSchema,
    { feature: "explore", resource: "recipes" },
  ),
);

export async function hasIndexableExploreFeed() {
  return Boolean((await getExploreRecipes(""))?.length);
}

export function getExploreData(filters: ExploreFilters) {
  const base = getCookingApiBase(process.env.COOKING_API_BASE_URL);

  return {
    dishTypes: readPublicCookingData(base, "dish-types", dishTypesSchema, {
      feature: "explore",
      resource: "dish-types",
    }),
    meals: readPublicCookingData(base, "meals", mealsSchema, {
      feature: "explore",
      resource: "meals",
    }),
    recipes: getExploreRecipes(exploreQuery(filters)),
  };
}
