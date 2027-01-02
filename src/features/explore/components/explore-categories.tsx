import Image from "next/image";

import { getPublicMediaUrl } from "@/lib/public-media-url";

import { type ExploreFilters, exploreHref } from "../lib/explore-filters";
import { type getExploreData } from "../lib/explore.service";
import { ExploreCategoryLink } from "./explore-category-link";
import { ExploreRetry } from "./explore-retry";

const categoriesId = "explore-categories";
const formatId = new Intl.NumberFormat("ar-EG");

interface CategoryIdentity {
  id: number;
  name: string | null;
  slug?: string;
}

function categoryLabel({ id, name, slug }: CategoryIdentity) {
  return name?.trim() || slug || `نوع الطبق ${formatId.format(id)}`;
}

interface CategoryOption {
  id: number;
  label: string;
  href: string;
}

interface CategoryLinksProps {
  options: CategoryOption[] | undefined;
  label: string;
  unavailable: string;
  headingId: string;
}

function CategoryLinks({
  options,
  label,
  unavailable,
  headingId,
}: CategoryLinksProps) {
  if (!options) {
    return <ExploreRetry title={unavailable} focusTargetId={categoriesId} />;
  }
  if (!options.length) return null;

  return (
    <div role="group" aria-label={label} className="min-w-0">
      <ul role="list" className="flex flex-wrap gap-2 lg:gap-3">
        {options.map(({ id, label, href }) => (
          <li key={id} className="min-w-0 max-w-full">
            <ExploreCategoryLink
              href={href}
              focusTargetId={headingId}
              className="flex min-h-11 items-center rounded-xl px-3 text-sm font-semibold wrap-anywhere hover:bg-(--or-surface-soft) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--or-focus-ring)"
            >
              {label}
            </ExploreCategoryLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface ExploreCategoriesProps {
  filters: ExploreFilters;
  data: Pick<ReturnType<typeof getExploreData>, "meals" | "dishTypes">;
  headingId: string;
}

export async function ExploreCategories({
  filters,
  data,
  headingId,
}: ExploreCategoriesProps) {
  const [meals, dishTypes] = await Promise.all([data.meals, data.dishTypes]);
  const { search } = filters;

  return (
    <div
      id={categoriesId}
      role="group"
      aria-label="فلاتر الوصفات"
      tabIndex={-1}
      className="flex flex-wrap items-start gap-x-3 gap-y-2 rounded-lg focus-visible:outline-2 focus-visible:outline-(--or-focus-ring)"
    >
      <CategoryLinks
        label="الوجبات"
        headingId={headingId}
        unavailable="تعذّر تحميل الوجبات."
        options={meals?.map((meal) => ({
          id: meal.id,
          label: categoryLabel(meal),
          href: exploreHref({ meal: meal.slug, search }),
        }))}
      />
      <CategoryLinks
        label="أنواع الأطباق"
        headingId={headingId}
        unavailable="تعذّر تحميل تصنيفات الأطباق."
        options={dishTypes?.map((dish) => ({
          id: dish.id,
          label: categoryLabel(dish),
          href: exploreHref({ dishType: dish.id, search }),
        }))}
      />
    </div>
  );
}

export async function ExploreCategoryBanner({
  filters,
  data,
  headingId,
}: ExploreCategoriesProps) {
  const isDish = filters.dishType !== undefined;
  const options = await (isDish ? data.dishTypes : data.meals);
  const category = options?.find((option) => {
    if (isDish) return option.id === filters.dishType;
    return "slug" in option && option.slug === filters.meal;
  });
  const image = getPublicMediaUrl(category?.image?.url);
  const title = category ? categoryLabel(category) : "وصفات التصنيف";

  return (
    <>
      <div className="relative grid min-h-28 place-items-center overflow-hidden rounded-xl bg-(image:--or-iftar-fill) p-4 text-center lg:min-h-44">
        {image && (
          <>
            <Image
              src={image}
              alt=""
              fill
              unoptimized
              sizes="(min-width: 1024px) 80vw, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-(--or-surface-soft)/65"
            />
          </>
        )}
        <h2 className="relative font-(family-name:--or-font-display) text-2xl leading-snug font-extrabold wrap-anywhere lg:text-4xl">
          {title}
        </h2>
      </div>
      {!options && (
        <ExploreRetry title="تعذّر تحميل التصنيف." focusTargetId={headingId} />
      )}
    </>
  );
}
