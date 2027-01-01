import { ChefHatIcon } from "@hugeicons/core-free-icons";
import Image from "next/image";
import type { ReactNode } from "react";

import { Icon } from "@/components/ui/icon";

import { getPublicMediaUrl } from "../lib/home-media.utils";
import type { HomeRecipe } from "../lib/home.service";

interface RecipeCardProps {
  recipe: HomeRecipe;
  children?: ReactNode;
}

const formatMinutes = new Intl.NumberFormat("ar-EG");

export function RecipeCard({ recipe, children }: RecipeCardProps) {
  const image = getPublicMediaUrl(recipe.image?.url);

  return (
    <article className="min-w-0 overflow-hidden rounded-2xl border border-(--or-border) bg-white">
      {children ?? (
        <div className="relative grid aspect-16/10 place-items-center bg-(--or-surface-soft)">
          {image ? (
            <Image
              src={image}
              alt=""
              fill
              unoptimized
              sizes="(min-width: 1024px) 36vw, 92vw"
              className="object-cover"
            />
          ) : (
            <Icon
              icon={ChefHatIcon}
              className="size-10 text-(--or-text-muted)"
            />
          )}
        </div>
      )}
      <div className="space-y-1 p-3">
        <h3 className="font-(family-name:--home-display) text-lg font-bold wrap-break-word">
          {recipe.title?.trim() || "وصفة"}
        </h3>
        {recipe.cook_minutes > 0 && (
          <p className="text-sm text-(--or-text-muted)">
            {formatMinutes.format(recipe.cook_minutes)} دقيقة
          </p>
        )}
        {recipe.is_locked && <p className="text-sm">وصفة مقفلة</p>}
      </div>
    </article>
  );
}
