import { expect, test } from "@playwright/test";

test("a filter chip toggles its pressed state without moving focus", async ({
  page,
}) => {
  await page.goto("/iframe.html?id=ui-filter-chip--default&viewMode=story");
  const chip = page.getByRole("button", { name: "الأحدث", pressed: false });
  await expect(chip).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(chip).toBeFocused();
  await page.keyboard.press("Space");
  const pressed = page.getByRole("button", { name: "الأحدث", pressed: true });
  await expect(pressed).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(chip).toBeFocused();
});
