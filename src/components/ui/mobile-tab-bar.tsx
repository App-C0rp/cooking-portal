import {
  SharedNavigation,
  type SharedNavigationProps,
} from "./shared-navigation";

/** Reserve a row for the bar below the scrollable content rather than overlaying it. */
export function MobileTabBar(props: Omit<SharedNavigationProps, "layout">) {
  return (
    <div className="border-t bg-card px-2 pt-1 pb-[max(0.25rem,env(safe-area-inset-bottom))] text-card-foreground">
      <SharedNavigation {...props} layout="tabs" />
    </div>
  );
}
