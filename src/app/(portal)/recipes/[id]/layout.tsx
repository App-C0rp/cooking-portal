import type { ReactNode } from "react";

import { RecipeDetailLayout } from "@/features/recipe-detail/components/recipe-detail-layout";

export default function Layout({ children }: { children: ReactNode }) {
  return <RecipeDetailLayout>{children}</RecipeDetailLayout>;
}
