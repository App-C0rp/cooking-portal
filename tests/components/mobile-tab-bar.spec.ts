import { expect, test } from "@playwright/test";

test("mobile and desktop share links and the single current destination", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 700 });
  await page.goto("/iframe.html?id=ui-mobile-tab-bar--default&viewMode=story");
  const nav = page.getByRole("navigation", { name: "التنقل الرئيسي" });
  await expect(nav.getByRole("link")).toHaveCount(5);
  await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
  await expect(
    nav.getByRole("link", { name: "اختيارات الشيف" }),
  ).toHaveAttribute("aria-current", "page");
  const mobileUrls = await nav
    .getByRole("link")
    .evaluateAll((links) => links.map((link) => link.getAttribute("href")));
  expect(mobileUrls).toEqual([
    "/",
    "/explore",
    "/chef-picks",
    "/favorites",
    "/account",
  ]);

  await page.goto(
    "/iframe.html?id=ui-desktop-side-rail--default&viewMode=story",
  );
  await expect(nav.getByRole("link")).toHaveCount(5);
  expect(
    await nav
      .getByRole("link")
      .evaluateAll((links) => links.map((link) => link.getAttribute("href"))),
  ).toEqual(mobileUrls);
});

for (const direction of ["rtl", "ltr"] as const) {
  test(`mobile content and keyboard targets stay above the tab bar in ${direction}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 700 });
    const story = direction === "rtl" ? "default" : "isolated-ltr";
    await page.goto(
      `/iframe.html?id=ui-mobile-tab-bar--${story}&viewMode=story`,
    );
    const last = page.getByRole("button", { name: "آخر إجراء" });
    const nav = page.getByRole("navigation");
    await expect(last).toBeVisible();
    await page.getByRole("main").focus();
    await page.keyboard.press("Tab");
    await expect(last).toBeFocused();
    await expect(last).toBeInViewport({ ratio: 1 });
    const lastBox = (await last.boundingBox())!;
    const navBox = (await nav.boundingBox())!;
    expect(lastBox.y + lastBox.height).toBeLessThan(navBox.y);

    const links = nav.getByRole("link");
    const firstBox = (await links.first().boundingBox())!;
    const finalBox = (await links.last().boundingBox())!;
    expect(
      direction === "rtl" ? firstBox.x - finalBox.x : finalBox.x - firstBox.x,
    ).toBeGreaterThan(0);
    for (const link of await links.all()) {
      await page.keyboard.press("Tab");
      await expect(link).toBeFocused();
      await expect(link).toBeInViewport({ ratio: 1 });
    }
  });
}
