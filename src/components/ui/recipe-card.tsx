import { ChefHatIcon, Clock01Icon } from "@hugeicons/core-free-icons";
import { cn } from "cn";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { Icon } from "@/components/ui/icon";
import type { RecipeSummary } from "@/lib/cooking-api/recipe-summary.schema";
import { getPublicMediaUrl } from "@/lib/public-media-url";

interface RecipeCardProps {
  recipe: Pick<
    RecipeSummary,
    "id" | "title" | "image" | "cook_minutes" | "is_locked"
  >;
  mediaAspect?: "landscape" | "portrait-on-desktop";
  variant?: "standard" | "editorial" | "category";
  imageSizes?: string;
  children?: ReactNode;
}

const formatMinutes = new Intl.NumberFormat("ar-EG");

export function RecipeCard({
  recipe,
  children,
  mediaAspect = "landscape",
  variant = "standard",
  imageSizes = "(min-width: 1024px) 36vw, 92vw",
}: RecipeCardProps) {
  const image = getPublicMediaUrl(recipe.image?.url);
  const editorial = variant !== "standard";
  const category = variant === "category";
  const duration =
    recipe.cook_minutes > 0
      ? `${formatMinutes.format(recipe.cook_minutes)} دقيقة`
      : null;

  return (
    <article
      className={cn(
        "min-w-0",
        editorial
          ? "relative"
          : "overflow-hidden rounded-2xl border border-(--or-border) bg-white",
      )}
    >
      {children ?? (
        <div
          className={cn(
            "relative grid place-items-center bg-(--or-surface-soft)",
            category
              ? "aspect-4/3 overflow-hidden rounded-2xl"
              : "aspect-16/10",
            mediaAspect === "portrait-on-desktop" && "lg:aspect-2/3",
            variant === "editorial" && "overflow-hidden rounded-t-xl",
          )}
        >
          {image ? (
            <Image
              src={image}
              alt=""
              fill
              unoptimized
              sizes={imageSizes}
              className="object-cover"
            />
          ) : (
            <Icon
              icon={ChefHatIcon}
              className="size-10 text-(--or-text-muted)"
            />
          )}
          {editorial && duration && (
            <span
              className={cn(
                "absolute top-3 inline-flex items-center gap-1 rounded-full bg-(--or-surface) px-2 py-1 text-xs text-(--or-ink)",
                category ? "inset-s-3" : "inset-e-3",
              )}
            >
              {category && (
                <Icon
                  icon={Clock01Icon}
                  className="size-3.5 text-(--or-text-muted)"
                />
              )}
              {duration}
            </span>
          )}
        </div>
      )}
      <div className={cn("space-y-1", editorial ? "px-2 pt-2" : "p-3")}>
        <h3 className="font-(family-name:--home-display,var(--or-font-display)) text-lg font-bold wrap-break-word">
          <Link
            href={`/recipes/${recipe.id}`}
            prefetch={false}
            className={cn(
              "rounded-sm underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
              editorial && "after:absolute after:inset-0",
            )}
          >
            {recipe.title?.trim() || "وصفة"}
          </Link>
        </h3>
        {!editorial && duration && (
          <p className="text-sm text-(--or-text-muted)">{duration}</p>
        )}
        {recipe.is_locked && <p className="text-sm">وصفة مقفلة</p>}
      </div>
    </article>
  );
}
