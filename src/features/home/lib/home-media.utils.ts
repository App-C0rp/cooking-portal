import type { RecipeSummary } from "@/lib/cooking-api/recipe-summary.schema";
import { getPublicMediaUrl } from "@/lib/public-media-url";

export function getPublicVideoUrl(recipe: RecipeSummary) {
  if (!recipe.has_video || !recipe.is_free || recipe.is_locked)
    return undefined;
  return getPublicMediaUrl(recipe.video?.url);
}
