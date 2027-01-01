import {
  ChefHatIcon,
  CompassIcon,
  FavouriteIcon,
  Home01Icon,
  UserCircleIcon,
} from "@hugeicons/core-free-icons";
import { cn } from "cn";

import { Icon } from "./icon";

const destinations = [
  { href: "/", label: "الرئيسية", icon: Home01Icon },
  { href: "/explore", label: "استكشف", icon: CompassIcon },
  { href: "/chef-picks", label: "اختيارات الشيف", icon: ChefHatIcon },
  { href: "/favorites", label: "المفضلة", icon: FavouriteIcon },
  { href: "/account", label: "حسابي", icon: UserCircleIcon },
] as const;

export interface SharedNavigationProps {
  /** The current pathname, not a URL with a query string or fragment. */
  currentPath: string;
  label?: string;
  layout?: "rail" | "tabs";
}

export function SharedNavigation({
  currentPath,
  label = "التنقل الرئيسي",
  layout = "rail",
}: SharedNavigationProps) {
  const pathname = currentPath.replace(/\/+$/, "") || "/";
  const tabs = layout === "tabs";

  return (
    <nav aria-label={label}>
      <ul
        role="list"
        className={cn(tabs ? "grid grid-cols-5 gap-1" : "grid gap-1")}
      >
        {destinations.map(({ href, label, icon }) => (
          <li key={href} className="min-w-0">
            <a
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className={cn(
                "flex min-h-11 h-full items-center gap-2 rounded-lg font-semibold hover:bg-muted",
                "aria-[current=page]:bg-accent aria-[current=page]:text-accent-foreground aria-[current=page]:underline underline-offset-4",
                "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground",
                tabs
                  ? "flex-col justify-center gap-1 px-0.5 py-2 text-center text-xs"
                  : "px-3 py-2 text-sm",
              )}
            >
              <Icon icon={icon} className="size-5" />
              <span>{label}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
