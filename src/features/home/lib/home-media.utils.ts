import { getPublicMediaUrl } from "@/lib/public-media-url";

import type { HomeRecipe } from "./home.service";

export function getPublicVideoUrl(recipe: HomeRecipe) {
  if (!recipe.has_video || !recipe.is_free || recipe.is_locked)
    return undefined;
  return getPublicMediaUrl(recipe.video?.url);
}
