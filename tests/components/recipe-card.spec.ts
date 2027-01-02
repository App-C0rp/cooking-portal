import { expect, test } from "@playwright/test";

test("an Arabic recipe card with missing artwork keeps a focusable details link", async ({
  page,
}) => {
  await page.goto(
    "/iframe.html?id=ui-recipe-card--missing-image&viewMode=story",
  );
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  const card = page.getByRole("article");
  const link = card.getByRole("link", { name: "عدس بالكمون" });

  await expect(link).toHaveAttribute("href", "/recipes/7");
  await expect(card.getByRole("img")).toHaveCount(0);
  await page.keyboard.press("Tab");
  await expect(link).toBeFocused();
  await expect(link).toHaveCSS("outline-style", "solid");
});

test("the desktop portrait variant announces a locked recipe without a playback control", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/iframe.html?id=ui-recipe-card--locked&viewMode=story");
  const card = page.getByRole("article");
  await expect(
    card.getByRole("link", { name: "طاجن خضار بالبهارات" }),
  ).toBeVisible();
  await expect(card.getByText("وصفة مقفلة")).toBeVisible();
  await expect(card.getByRole("button")).toHaveCount(0);
});

test("the shared card inherits direction from an isolated LTR wrapper", async ({
  page,
}) => {
  await page.goto(
    "/iframe.html?id=ui-recipe-card--isolated-ltr&viewMode=story",
  );
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page.getByRole("article")).toHaveCSS("direction", "ltr");
});

test("editorial artwork has a reading-direction-aware duration badge", async ({
  page,
}) => {
  for (const [story, direction] of [
    ["editorial", "rtl"],
    ["isolated-ltr", "ltr"],
  ]) {
    await page.goto(`/iframe.html?id=ui-recipe-card--${story}&viewMode=story`);
    const card = page.getByRole("article");
    const badge = card.getByText("٢٥ دقيقة");
    await expect(card).toHaveCSS("direction", direction);
    await expect(badge).toBeVisible();
    const [cardBox, badgeBox] = await Promise.all([
      card.boundingBox(),
      badge.boundingBox(),
    ]);
    const startGap = badgeBox!.x - cardBox!.x;
    const endGap = cardBox!.width - badgeBox!.width - startGap;
    if (direction === "rtl") expect(startGap).toBeLessThan(endGap);
    else expect(endGap).toBeLessThan(startGap);
  }
});

test("a category card uses a landscape crop and puts the duration at inline start", async ({
  page,
}) => {
  await page.goto("/iframe.html?id=ui-recipe-card--category&viewMode=story");
  const card = page.getByRole("article");
  const badge = card.getByText("٢٥ دقيقة");
  await expect(card.locator(":scope > div").first()).toHaveCSS(
    "aspect-ratio",
    "4 / 3",
  );
  const [cardBox, badgeBox] = await Promise.all([
    card.boundingBox(),
    badge.boundingBox(),
  ]);
  const endGap = cardBox!.x + cardBox!.width - (badgeBox!.x + badgeBox!.width);
  expect(endGap).toBeLessThan(badgeBox!.x - cardBox!.x);
});
