import { ArrowLeft02Icon } from "@hugeicons/core-free-icons";
import { Baloo_Bhaijaan_2, Rubik } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";

import { DesktopSideRail } from "@/components/layout/desktop-side-rail";
import { MobileTabBar } from "@/components/layout/mobile-tab-bar";
import { Icon } from "@/components/ui/icon";

const display = Baloo_Bhaijaan_2({
  subsets: ["arabic", "latin"],
  variable: "--recipe-display",
});

const body = Rubik({
  subsets: ["arabic", "latin"],
  variable: "--recipe-body",
});

const availableHrefs = ["/", "/explore"];
const navigationClass =
  "[--card:var(--or-orange)] [--card-foreground:var(--or-ink)]";

export function RecipeDetailLayout({ children }: { children: ReactNode }) {
  return (
    <div
      className={`${display.variable} ${body.variable} flex h-dvh flex-col bg-(--or-surface) font-(family-name:--recipe-body) text-(--or-ink) lg:h-auto lg:min-h-dvh lg:flex-row`}
    >
      <aside
        className={`${navigationClass} sticky top-0 hidden h-dvh shrink-0 self-start overflow-y-auto bg-(image:--or-cta-fill) lg:block [&>div]:border-0 [&>div]:bg-transparent`}
      >
        <DesktopSideRail
          currentPath="/recipes"
          availableHrefs={availableHrefs}
        />
      </aside>
      <div className="min-h-0 min-w-0 flex-1 overflow-y-auto lg:overflow-visible">
        <main className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 pt-3 pb-8 sm:px-6 lg:gap-5 lg:px-10 lg:py-8">
          <header>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
            >
              <Icon icon={ArrowLeft02Icon} directional className="size-5" />
              الرجوع إلى الرئيسية
            </Link>
          </header>
          {children}
        </main>
      </div>
      <div className={`${navigationClass} shrink-0 lg:hidden`}>
        <MobileTabBar currentPath="/recipes" availableHrefs={availableHrefs} />
      </div>
    </div>
  );
}
