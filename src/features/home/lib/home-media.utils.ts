import type { HomeRecipe } from "./home.service";

export function getPublicMediaUrl(value: string | null | undefined) {
  if (!value) return undefined;
  const url = URL.parse(value);
  return url?.protocol === "https:" && !url.username && !url.password
    ? url.href
    : undefined;
}

export function getPublicVideoUrl(recipe: HomeRecipe) {
  if (!recipe.has_video || !recipe.is_free || recipe.is_locked)
    return undefined;
  return getPublicMediaUrl(recipe.video?.url);
}
