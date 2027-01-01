import { SegmentedTabs } from "@/components/ui/segmented-tabs";

import type { getRecipeContent } from "../lib/recipe-detail.utils";

type Instructions = Pick<
  ReturnType<typeof getRecipeContent>,
  "ingredients" | "steps"
>;

export function RecipeInstructions({ ingredients, steps }: Instructions) {
  return (
    <section
      aria-label="تحضير الوصفة"
      className="min-w-0 text-center lg:text-start **:[[role=tab]]:flex-1 **:[[role=tablist]]:w-full **:[[role=tablist]]:max-w-64 **:[[role=tablist]]:bg-(image:--or-cta-fill) lg:**:[[role=tablist]]:max-w-none"
    >
      <SegmentedTabs
        label="تحضير الوصفة"
        segments={[
          {
            value: "ingredients",
            label: "المكونات",
            content: (
              <div className="space-y-4 rounded-2xl bg-(--or-timer-surface) p-4 text-start sm:p-6">
                <h2 className="font-(family-name:--recipe-display) text-2xl font-bold">
                  المكونات
                </h2>
                {ingredients.length ? (
                  <ul role="list" className="divide-y divide-(--or-border)">
                    {ingredients.map(({ id, text, quantity, unit }) => (
                      <li
                        key={id}
                        className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-3 wrap-anywhere"
                      >
                        <span>{text}</span>
                        {(quantity || unit) && (
                          <span className="font-medium">
                            {quantity && <bdi>{quantity}</bdi>}
                            {quantity && unit && " "}
                            {unit}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>لا توجد مكونات متاحة لهذه الوصفة.</p>
                )}
              </div>
            ),
          },
          {
            value: "steps",
            label: "الخطوات",
            content: (
              <div className="space-y-4 px-4 py-2 text-start sm:px-6">
                <h2 className="font-(family-name:--recipe-display) text-2xl font-bold">
                  الخطوات
                </h2>
                {steps.length ? (
                  <ol className="list-decimal space-y-4 ps-6 marker:font-semibold">
                    {steps.map((step, index) => (
                      <li
                        key={index}
                        className="ps-2 leading-relaxed wrap-anywhere"
                      >
                        {step}
                      </li>
                    ))}
                  </ol>
                ) : (
                  <p>لا توجد خطوات متاحة لهذه الوصفة.</p>
                )}
              </div>
            ),
          },
        ]}
      />
    </section>
  );
}
