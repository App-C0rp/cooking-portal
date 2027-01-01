import { expect, test } from "@playwright/test";

test("an icon-only button has a name, visible focus, and keyboard activation", async ({
  page,
}) => {
  await page.goto("/iframe.html?id=ui-icon-button--default&viewMode=story");
  const button = page.getByRole("button", { name: "إضافة" });
  await expect(button).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(button).toBeFocused();
  await expect(button).toHaveCSS("outline-style", "solid");
  await expect(button).toHaveCSS("outline-offset", "2px");
  await page.keyboard.press("Space");
  await expect(page.getByRole("status")).toHaveText("تمت الإضافة");
});

test("a disabled icon-only button skips focus and does not activate", async ({
  page,
}) => {
  await page.goto("/iframe.html?id=ui-icon-button--disabled&viewMode=story");
  const button = page.getByRole("button", { name: "إضافة" });
  await expect(button).toBeDisabled();
  await page.keyboard.press("Tab");
  await expect(button).not.toBeFocused();
  await button.evaluate((node: HTMLButtonElement) => node.click());
  await expect(page.getByRole("status")).toHaveText("لم تتم الإضافة");
});
