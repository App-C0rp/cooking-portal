import { expect, test } from "@playwright/test";

test("supports keyboard submission and clearing with focus restored to the search field", async ({
  page,
}) => {
  await page.goto("/iframe.html?id=ui-search-input--default&viewMode=story");
  const search = page.getByRole("searchbox", { name: "عبارة البحث" });
  await expect(search).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(search).toBeFocused();
  await search.fill("تمر");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toHaveText("تم البحث عن: تمر");

  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "مسح البحث" })).toBeFocused();
  await page.keyboard.press("Space");
  await expect(search).toBeEmpty();
  await expect(search).toBeFocused();
  await expect(
    page.getByRole("button", { name: "بحث", exact: true }),
  ).toBeVisible();
});
