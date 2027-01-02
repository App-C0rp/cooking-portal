import {
  ChefHatIcon,
  Clock01Icon,
  Money01Icon,
} from "@hugeicons/core-free-icons";
import { notFound } from "next/navigation";

import { Icon } from "@/components/ui/icon";

import { RecipeInstructions } from "./components/recipe-instructions";
import { RecipeMedia } from "./components/recipe-media";
import { getRecipeDetail } from "./lib/recipe-detail.service";
import { getRecipeContent } from "./lib/recipe-detail.utils";

const formatMinutes = new Intl.NumberFormat("ar-EG");
const heading =
  "font-(family-name:--recipe-display) text-3xl leading-snug font-bold wrap-anywhere lg:text-4xl";

export async function RecipeDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const result = await getRecipeDetail(id);

  if (result.kind === "not-found") notFound();
  if (result.kind === "locked") {
    return <h1 className={heading}>هذه الوصفة مقفلة</h1>;
  }
  if (result.kind === "unavailable") {
    return (
      <div className="space-y-2 rounded-2xl border border-(--or-border) bg-(--or-surface-soft) p-6">
        <h1 className={heading}>تعذّر تحميل الوصفة</h1>
        <a
          href={`/recipes/${id}`}
          className="inline-flex min-h-11 items-center rounded-sm underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        >
          إعادة المحاولة
        </a>
      </div>
    );
  }

  const { recipe } = result;
  const { title, description, image, ingredients, steps } =
    getRecipeContent(recipe);
  const displayTitle = title || "وصفة";
  const minutes = recipe.cook_minutes > 0 ? recipe.cook_minutes : undefined;
  const stats = [
    { label: "الصعوبة", value: recipe.difficulty.label, icon: ChefHatIcon },
    {
      label: "التكلفة للفرد",
      value: recipe.cost_per_person,
      icon: Money01Icon,
    },
    {
      label: "وقت الطهي",
      value: minutes ? `${formatMinutes.format(minutes)} دقيقة` : undefined,
      icon: Clock01Icon,
    },
  ].filter(({ value }) => value?.trim());

  const cookTime = minutes ? `PT${minutes}M` : undefined;
  const structuredData =
    title && image && ingredients.length && steps.length
      ? {
          "@context": "https://schema.org",
          "@type": "Recipe",
          name: title,
          image,
          description: description || undefined,
          cookTime,
          recipeIngredient: ingredients.map(({ text, quantity, unit }) =>
            [text, quantity, unit].filter(Boolean).join(" "),
          ),
          recipeInstructions: steps.map((text) => ({
            "@type": "HowToStep",
            text,
          })),
        }
      : null;

  return (
    <article className="space-y-4 lg:space-y-6">
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <h1 className={`${heading} text-center lg:text-start`}>{displayTitle}</h1>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-6">
        <div className="min-w-0 space-y-4">
          {image && <RecipeMedia key={image} image={image} />}
          {recipe.has_video && (
            <p className="text-sm text-(--or-text-muted)">
              الفيديو غير متاح حاليًا.
            </p>
          )}
          {stats.length > 0 && (
            <dl className="flex flex-wrap gap-2 sm:gap-3">
              {stats.map(({ label, value, icon }) => (
                <div
                  key={label}
                  className="flex min-w-21 flex-1 flex-col items-center gap-1 rounded-xl border border-(--or-border) bg-white px-2 py-3 text-center wrap-anywhere"
                >
                  <Icon
                    icon={icon}
                    className="size-5 text-(--or-orange-headline)"
                  />
                  <dt className="order-last text-xs text-(--or-text-muted)">
                    {label}
                  </dt>
                  <dd className="text-sm font-semibold">
                    <bdi>{value}</bdi>
                  </dd>
                </div>
              ))}
            </dl>
          )}
          {description && (
            <p className="leading-relaxed wrap-anywhere">{description}</p>
          )}
        </div>
        <RecipeInstructions ingredients={ingredients} steps={steps} />
      </div>
    </article>
  );
}
