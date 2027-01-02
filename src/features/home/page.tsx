import { Baloo_Bhaijaan_2, Rubik } from "next/font/google";
import { Suspense } from "react";

import { DesktopSideRail } from "@/components/layout/desktop-side-rail";
import { MobileTabBar } from "@/components/layout/mobile-tab-bar";
import { BrandLogo } from "@/components/ui/brand-logo";
import { LoadingState } from "@/components/ui/loading-state";

import {
  CarouselRecipes,
  FeaturedVideo,
  FeedSection,
  LatestRecipes,
} from "./components/home-feeds";
import { RamadanPanel } from "./components/ramadan-panel";

const displayFont = Baloo_Bhaijaan_2({
  subsets: ["arabic", "latin"],
  variable: "--home-display",
});
const bodyFont = Rubik({
  subsets: ["arabic", "latin"],
  variable: "--home-body",
});

const availableHrefs = ["/", "/explore"];
const navigationClass =
  "[--accent:var(--or-surface)] [--card:var(--or-orange)] [--card-foreground:var(--or-ink)]";

export function HomePage() {
  return (
    <div
      className={`${displayFont.variable} ${bodyFont.variable} flex h-dvh flex-col bg-(--or-surface) font-(family-name:--home-body) text-(--or-ink) lg:h-auto lg:min-h-dvh lg:flex-row`}
    >
      <aside
        className={`${navigationClass} sticky top-0 hidden h-dvh shrink-0 self-start overflow-y-auto bg-(image:--or-cta-fill) lg:block [&>div]:border-0 [&>div]:bg-transparent`}
      >
        <DesktopSideRail currentPath="/" availableHrefs={availableHrefs} />
      </aside>
      <div className="min-h-0 min-w-0 flex-1 overflow-y-auto lg:overflow-visible">
        <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 pb-8 sm:px-6 lg:gap-8 lg:px-8 lg:py-8">
          <div className="flex min-h-14 items-center border-b border-(--or-border) lg:hidden">
            <BrandLogo className="font-(family-name:--home-display)" />
          </div>
          <h1 className="font-(family-name:--home-display) text-3xl leading-snug font-extrabold lg:text-4xl">
            خلّي سفرتك في رمضان ألذ وأسهل.
          </h1>
          <div className="grid gap-5 lg:grid-cols-[minmax(15rem,1fr)_minmax(0,2fr)]">
            <RamadanPanel />
            <FeedSection id="featured-video" title="فيديوهات مميزة">
              <Suspense
                fallback={<LoadingState label="جارٍ تحميل الفيديوهات المميزة" />}
              >
                <FeaturedVideo />
              </Suspense>
            </FeedSection>
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <FeedSection id="carousel-recipes" title="وصفات مميزة">
              <Suspense
                fallback={<LoadingState label="جارٍ تحميل الوصفات المميزة" />}
              >
                <CarouselRecipes />
              </Suspense>
            </FeedSection>
            <FeedSection id="latest-recipes" title="أحدث الوصفات">
              <Suspense
                fallback={<LoadingState label="جارٍ تحميل أحدث الوصفات" />}
              >
                <LatestRecipes />
              </Suspense>
            </FeedSection>
          </div>
        </main>
      </div>
      <div className={`${navigationClass} shrink-0 lg:hidden`}>
        <MobileTabBar currentPath="/" availableHrefs={availableHrefs} />
      </div>
    </div>
  );
}
