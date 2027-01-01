import { expect, test } from "@playwright/test";

test("the desktop rail keeps crawlable destinations in logical keyboard order", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(
    "/iframe.html?id=ui-desktop-side-rail--default&viewMode=story",
  );
  const nav = page.getByRole("navigation", { name: "التنقل الرئيسي" });
  const links = nav.getByRole("link");
  await expect(links).toHaveCount(5);
  await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
  await expect(
    nav.getByRole("link", { name: "اختيارات الشيف" }),
  ).toHaveAttribute("aria-current", "page");

  for (const [index, href] of [
    "/",
    "/explore",
    "/chef-picks",
    "/favorites",
    "/account",
  ].entries()) {
    const link = links.nth(index);
    await expect(link).toHaveAttribute("href", href);
    await page.keyboard.press("Tab");
    await expect(link).toBeFocused();
    await expect(link).toHaveCSS("outline-style", "solid");
  }
});

test("places the desktop rail at logical inline start in either direction", async ({
  page,
}) => {
  for (const direction of ["rtl", "ltr"] as const) {
    const story = direction === "rtl" ? "default" : "isolated-ltr";
    await page.goto(
      `/iframe.html?id=ui-desktop-side-rail--${story}&viewMode=story`,
    );
    const rail = page.getByRole("navigation");
    await expect(rail).toBeVisible();
    const railBox = (await rail.boundingBox())!;
    const mainBox = (await page.getByRole("main").boundingBox())!;
    if (direction === "rtl") {
      expect(railBox.x).toBeGreaterThan(mainBox.x);
    } else {
      expect(railBox.x).toBeLessThan(mainBox.x);
    }
  }
});
