import { expect, test } from "@playwright/test";

test("lists the shared destinations as links and marks exactly one current page", async ({
  page,
}) => {
  await page.goto(
    "/iframe.html?id=ui-shared-navigation--default&viewMode=story",
  );
  const nav = page.getByRole("navigation", { name: "التنقل الرئيسي" });
  const links = nav.getByRole("link");
  await expect(links).toHaveText([
    "الرئيسية",
    "استكشف",
    "اختيارات الشيف",
    "المفضلة",
    "حسابي",
  ]);
  expect(
    await links.evaluateAll((nodes) =>
      nodes.map((node) => node.getAttribute("href")),
    ),
  ).toEqual(["/", "/explore", "/chef-picks", "/favorites", "/account"]);
  await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
  const current = nav.getByRole("link", { name: "اختيارات الشيف" });
  await expect(current).toHaveAttribute("aria-current", "page");
  await expect(current).toHaveCSS("text-decoration-line", "underline");
  await expect(nav.getByRole("link", { name: "استكشف" })).toHaveCSS(
    "text-decoration-line",
    "none",
  );
});

test("does not announce a current link for unrelated routes", async ({
  page,
}) => {
  await page.goto(
    "/iframe.html?id=ui-shared-navigation--no-current-destination&viewMode=story",
  );
  const nav = page.getByRole("navigation", { name: "التنقل الرئيسي" });
  await expect(nav.getByRole("link", { name: "الرئيسية" })).toBeVisible();
  await expect(nav.locator("[aria-current]")).toHaveCount(0);
});
