import { ArrowLeft02Icon } from "@hugeicons/core-free-icons";
import { Baloo_Bhaijaan_2, Rubik } from "next/font/google";
import { Suspense } from "react";

import { DesktopSideRail } from "@/components/layout/desktop-side-rail";
import { MobileTabBar } from "@/components/layout/mobile-tab-bar";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { LoadingState } from "@/components/ui/loading-state";
import { RecipeCard } from "@/components/ui/recipe-card";
import { type RecipeSummary } from "@/lib/cooking-api/recipe-summary.schema";

import {
  ExploreCategories,
  ExploreCategoryBanner,
} from "./components/explore-categories";
import { ExploreCategoryLink } from "./components/explore-category-link";
import { ExploreRetry } from "./components/explore-retry";
import { ExploreSearch } from "./components/explore-search";
import {
  exploreHref,
  exploreQuery,
  readExploreFilters,
} from "./lib/explore-filters";
import { getExploreData } from "./lib/explore.service";

const display = Baloo_Bhaijaan_2({
  subsets: ["arabic", "latin"],
  variable: "--explore-display",
});
const body = Rubik({
  subsets: ["arabic", "latin"],
  variable: "--explore-body",
});

const availableHrefs = ["/", "/explore"];
const navigationClass =
  "[--accent:var(--or-surface)] [--card:var(--or-orange)] [--card-foreground:var(--or-ink)]";
const resultsHeadingId = "explore-results";
const exploreHeadingId = "explore-heading";
const formatResultCount = new Intl.NumberFormat("ar-EG");

interface ExploreResultsProps {
  recipes: Promise<RecipeSummary[] | null>;
  query: string;
  categoryView: boolean;
}

type ExploreRouteProps = Pick<PageProps<"/explore">, "searchParams">;

async function ExploreBackLink({ searchParams }: ExploreRouteProps) {
  const filters = readExploreFilters(await searchParams);
  if (filters.dishType === undefined && !filters.meal) return null;

  return (
    <ExploreCategoryLink
      href={exploreHref({ search: filters.search })}
      label="العودة إلى استكشف"
      focusTargetId={exploreHeadingId}
      className="grid size-11 shrink-0 place-items-center rounded-lg hover:bg-(--or-surface-soft) focus-visible:outline-2 focus-visible:outline-(--or-focus-ring)"
    >
      <Icon icon={ArrowLeft02Icon} directional className="size-7" />
    </ExploreCategoryLink>
  );
}

async function ExploreHeaderSearch({ searchParams }: ExploreRouteProps) {
  return <ExploreSearch filters={readExploreFilters(await searchParams)} />;
}

async function ExploreResults({
  recipes,
  query,
  categoryView,
}: ExploreResultsProps) {
  const results = await recipes;
  const mediaAspect = categoryView ? "landscape" : "portrait-on-desktop";

  return (
    <>
      <p role="status" className="sr-only">
        {results && (
          <span key={query}>
            عدد الوصفات المعروضة: {formatResultCount.format(results.length)}
          </span>
        )}
      </p>
      {!results && (
        <ExploreRetry
          title="تعذّر تحميل الوصفات."
          focusTargetId={resultsHeadingId}
        />
      )}
      {results && results.length > 0 && (
        <ul className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-3 sm:gap-x-4 xl:grid-cols-4 xl:gap-x-6">
          {results.map((recipe) => (
            <li key={recipe.id} className="min-w-0">
              <RecipeCard
                recipe={recipe}
                variant={categoryView ? "category" : "editorial"}
                mediaAspect={mediaAspect}
                imageSizes="(min-width: 1280px) 20vw, (min-width: 640px) 32vw, 48vw"
              />
            </li>
          ))}
        </ul>
      )}
      {results?.length === 0 && (
        <EmptyState
          title="لا توجد وصفات"
          description="جرّب البحث عن وصفة أخرى أو تصفّح تصنيفًا مختلفًا."
        />
      )}
    </>
  );
}

async function ExploreContent({ searchParams }: ExploreRouteProps) {
  const filters = readExploreFilters(await searchParams);
  const data = getExploreData(filters);
  const categoryView = filters.dishType !== undefined || Boolean(filters.meal);

  return (
    <>
      <Suspense fallback={<LoadingState label="جارٍ تحميل التصنيفات" />}>
        {categoryView ? (
          <ExploreCategoryBanner
            filters={filters}
            data={data}
            headingId={exploreHeadingId}
          />
        ) : (
          <ExploreCategories
            filters={filters}
            data={data}
            headingId={exploreHeadingId}
          />
        )}
      </Suspense>
      <section aria-labelledby={resultsHeadingId} className="min-w-0 space-y-3">
        <h2
          id={resultsHeadingId}
          tabIndex={-1}
          className="sr-only font-(family-name:--or-font-display) text-xl font-bold focus:not-sr-only focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--or-focus-ring)"
        >
          الوصفات
        </h2>
        <Suspense fallback={<LoadingState label="جارٍ تحميل الوصفات" />}>
          <ExploreResults
            recipes={data.recipes}
            query={exploreQuery(filters)}
            categoryView={categoryView}
          />
        </Suspense>
      </section>
    </>
  );
}

export function ExplorePage({ searchParams }: PageProps<"/explore">) {
  return (
    <div
      className={`${display.variable} ${body.variable} flex h-dvh flex-col bg-(--or-surface) font-(family-name:--explore-body) text-(--or-ink) [--or-font-display:var(--explore-display)] lg:h-auto lg:min-h-dvh lg:flex-row`}
    >
      <aside
        className={`${navigationClass} sticky top-0 hidden h-dvh shrink-0 self-start overflow-y-auto bg-(image:--or-cta-fill) lg:block [&>div]:border-0 [&>div]:bg-transparent [&>div>span]:mx-auto [&>div>span]:grid [&>div>span]:size-16 [&>div>span]:place-items-center [&>div>span]:rounded-lg [&>div>span]:bg-(--or-orange-headline) [&>div>span]:font-(family-name:--or-font-display) [&>div>span]:shadow-(--or-shadow-cta)`}
      >
        <DesktopSideRail
          currentPath="/explore"
          availableHrefs={availableHrefs}
        />
      </aside>
      <div className="min-h-0 min-w-0 flex-1 overflow-y-auto lg:overflow-visible">
        <main className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-4 py-5 sm:px-6 lg:gap-6 lg:px-10 lg:py-8">
          <header className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-w-0 items-center gap-2">
              <Suspense fallback={null}>
                <ExploreBackLink searchParams={searchParams} />
              </Suspense>
              <h1
                id={exploreHeadingId}
                tabIndex={-1}
                className="rounded-sm font-(family-name:--or-font-display) text-2xl leading-snug font-extrabold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--or-focus-ring) lg:text-3xl"
              >
                اكتشف وصفات الشيف
              </h1>
            </div>
            <Suspense fallback={null}>
              <ExploreHeaderSearch searchParams={searchParams} />
            </Suspense>
          </header>
          <Suspense fallback={<LoadingState label="جارٍ تحميل الوصفات" />}>
            <ExploreContent searchParams={searchParams} />
          </Suspense>
        </main>
      </div>
      <div className={`${navigationClass} shrink-0 lg:hidden`}>
        <MobileTabBar currentPath="/explore" availableHrefs={availableHrefs} />
      </div>
    </div>
  );
}
