import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getPublicSiteUrl } from "@/config/site-url";
import { getRecipeDetail } from "@/features/recipe-detail/lib/recipe-detail.service";
import { getRecipeContent } from "@/features/recipe-detail/lib/recipe-detail.utils";
import { RecipeDetailPage } from "@/features/recipe-detail/page";

export async function generateMetadata({
  params,
}: PageProps<"/recipes/[id]">): Promise<Metadata> {
  const { id } = await params;
  const result = await getRecipeDetail(id);

  if (result.kind === "not-found") notFound();
  if (result.kind !== "public") {
    return {
      title:
        result.kind === "locked"
          ? "وصفة مقفلة | مطبخنا"
          : "الوصفة غير متاحة | مطبخنا",
      description: null,
      robots: { index: false },
    };
  }

  const { title, description, ingredients, steps } = getRecipeContent(
    result.recipe,
  );
  const isSubstantive = Boolean(
    title && (description || ingredients.length || steps.length),
  );
  const site = getPublicSiteUrl();
  return {
    title: `${title || "وصفة"} | مطبخنا`,
    description:
      description || (title && `تعرّف على وصفة ${title} في مطبخنا.`) || null,
    robots: site && isSubstantive ? undefined : { index: false },
    alternates:
      site && isSubstantive
        ? { canonical: new URL(`/recipes/${id}`, site) }
        : undefined,
  };
}

export default RecipeDetailPage;
