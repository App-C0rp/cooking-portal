import { connection } from "next/server";
import type { ReactNode } from "react";

import { RecipeCard } from "@/components/ui/recipe-card";
import { getPublicMediaUrl } from "@/lib/public-media-url";

import { getPublicVideoUrl } from "../lib/home-media.utils";
import { getHomeData } from "../lib/home.service";
import { HomeCarousel } from "./home-carousel";

interface FeedSectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export function FeedSection({ id, title, children }: FeedSectionProps) {
  return (
    <section aria-labelledby={id} className="min-w-0 space-y-3">
      <h2
        id={id}
        className="font-(family-name:--home-display) text-2xl font-bold"
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

async function homeFeeds() {
  await connection();
  return getHomeData(process.env.COOKING_API_BASE_URL);
}

function FeedMessage({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-2xl border border-(--or-border) bg-(--or-surface-soft) p-4 text-sm text-(--or-text-muted)">
      {children}
    </p>
  );
}

export async function RamadanDetails() {
  const ramadan = await (await homeFeeds()).ramadan;
  const day = ramadan?.is_ramadan ? ramadan.day : null;

  return (
    <div className="space-y-2">
      {day != null && day > 0 && (
        <p className="inline-flex rounded-full bg-(--or-timer-surface) px-3 py-1 text-sm font-semibold">
          اليوم {new Intl.NumberFormat("ar-EG").format(day)}
        </p>
      )}
      {ramadan?.is_ramadan && ramadan.upcoming_meal.label && (
        <p>الوجبة القادمة: {ramadan.upcoming_meal.label}</p>
      )}
      <p className="text-sm text-(--or-text-muted)">
        مواعيد الفطار غير متاحة الآن.
      </p>
    </div>
  );
}

export async function FeaturedVideo() {
  const featured = await (await homeFeeds()).featured;
  if (!featured)
    return <FeedMessage>تعذّر تحميل الفيديوهات المميزة الآن.</FeedMessage>;

  for (const recipe of featured) {
    const video = getPublicVideoUrl(recipe);
    if (!video) continue;

    return (
      <RecipeCard recipe={recipe}>
        <video
          aria-label={recipe.title?.trim() || "فيديو وصفة"}
          className="aspect-video w-full bg-(--or-ink) object-contain focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white"
          src={video}
          poster={getPublicMediaUrl(recipe.image?.url)}
          controls
          preload="none"
          playsInline
        />
      </RecipeCard>
    );
  }

  return <FeedMessage>لا توجد فيديوهات متاحة الآن.</FeedMessage>;
}

export async function CarouselRecipes() {
  const recipes = await (await homeFeeds()).carousel;
  if (!recipes)
    return <FeedMessage>تعذّر تحميل الوصفات المميزة الآن.</FeedMessage>;
  if (recipes.length === 0)
    return <FeedMessage>لا توجد وصفات مميزة الآن.</FeedMessage>;

  return (
    <HomeCarousel
      items={recipes.map((recipe) => ({
        id: recipe.id,
        title: recipe.title?.trim() || "وصفة",
        card: <RecipeCard recipe={recipe} />,
      }))}
    />
  );
}

export async function LatestRecipes() {
  const recipes = await (await homeFeeds()).latest;
  if (!recipes) return <FeedMessage>تعذّر تحميل أحدث الوصفات الآن.</FeedMessage>;
  if (recipes.length === 0)
    return <FeedMessage>لا توجد وصفات منشورة الآن.</FeedMessage>;

  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4">
      {recipes.slice(0, 4).map((recipe) => (
        <li key={recipe.id} className="min-w-0">
          <RecipeCard recipe={recipe} />
        </li>
      ))}
    </ul>
  );
}
