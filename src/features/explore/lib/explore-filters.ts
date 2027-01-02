export interface ExploreFilters {
  dishType?: number;
  meal?: string;
  search?: string;
}

export function readExploreFilters(
  params: Record<string, string | string[] | undefined>,
): ExploreFilters {
  const requestedDishType =
    typeof params.dish_type === "string" ? Number(params.dish_type) : NaN;
  const dishType =
    Number.isSafeInteger(requestedDishType) &&
    String(requestedDishType) === params.dish_type
      ? requestedDishType
      : undefined;
  const search = typeof params.search === "string" ? params.search.trim() : "";

  return {
    dishType,
    meal:
      dishType === undefined && typeof params.meal === "string"
        ? params.meal || undefined
        : undefined,
    search: [...search].length >= 2 ? search : undefined,
  };
}

export function exploreQuery({ dishType, meal, search }: ExploreFilters) {
  const query = new URLSearchParams();
  if (dishType !== undefined) {
    query.set("dish_type", String(dishType));
  } else if (meal) {
    query.set("meal", meal);
  }
  if (search) query.set("search", search);
  const serialized = query.toString();
  return serialized ? `?${serialized}` : "";
}

export function exploreHref(filters: ExploreFilters) {
  return `/explore${exploreQuery(filters)}`;
}
