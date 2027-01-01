import { BrandLogo } from "@/components/ui/brand-logo";

import {
  SharedNavigation,
  type SharedNavigationProps,
} from "./shared-navigation";

export function DesktopSideRail(props: Omit<SharedNavigationProps, "layout">) {
  return (
    <div className="w-56 shrink-0 space-y-6 border-e bg-card p-4 text-card-foreground">
      <BrandLogo />
      <SharedNavigation {...props} layout="rail" />
    </div>
  );
}
