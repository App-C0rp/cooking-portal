import { Search01Icon } from "@hugeicons/core-free-icons";

import { Icon } from "@/components/ui/icon";

import { type ExploreFilters } from "../lib/explore-filters";

export function ExploreSearch({ filters }: { filters: ExploreFilters }) {
  return (
    <form
      action="/explore"
      method="get"
      role="search"
      aria-label="البحث في وصفات استكشف"
      className="flex w-full max-w-lg items-center rounded-full border border-(--or-control-border) lg:w-1/2"
    >
      {filters.dishType !== undefined && (
        <input type="hidden" name="dish_type" value={filters.dishType} />
      )}
      {filters.meal && <input type="hidden" name="meal" value={filters.meal} />}
      <input
        key={filters.search}
        type="search"
        name="search"
        aria-label="ابحث في الوصفات"
        placeholder="دوّر على أي أكلة..."
        defaultValue={filters.search}
        minLength={2}
        className="min-h-11 min-w-0 flex-1 rounded-e-full bg-transparent pe-4 text-sm placeholder:text-(--or-text-muted) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--or-focus-ring)"
      />
      <button
        type="submit"
        aria-label="بحث"
        className="order-first grid size-11 shrink-0 place-items-center rounded-full text-(--or-text-muted) hover:bg-(--or-surface-soft) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--or-focus-ring)"
      >
        <Icon icon={Search01Icon} className="size-5" />
      </button>
    </form>
  );
}
