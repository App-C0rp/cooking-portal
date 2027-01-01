import { getPublicMediaUrl } from "@/lib/public-media-url";

import type { RecipeDetail } from "./recipe-detail.service";

export function getRecipeContent(recipe: RecipeDetail) {
  const ingredients = recipe.ingredients.flatMap(
    ({ id, text, quantity, unit }) =>
      text?.trim() ? [{ id, text, quantity, unit: unit?.label }] : [],
  );
  const steps = (recipe.steps ?? []).flatMap(({ text }) =>
    text?.trim() ? [text] : [],
  );

  return {
    title: recipe.title?.trim(),
    description: recipe.description?.trim(),
    image: getPublicMediaUrl(recipe.image?.url),
    ingredients,
    steps,
  };
}
