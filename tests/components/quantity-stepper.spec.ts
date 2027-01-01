import { expect, test } from "@playwright/test";

test("the quantity is announced and keyboard controls respect both bounds", async ({
  page,
}) => {
  await page.goto(
    "/iframe.html?id=ui-quantity-stepper--default&viewMode=story",
  );
  const group = page.getByRole("group", { name: "الكمية" });
  await expect(group).toBeVisible();
  const decrease = group.getByRole("button", { name: "تقليل الكمية" });
  const increase = group.getByRole("button", { name: "زيادة الكمية" });
  const count = group.getByRole("status");
  await expect(count).toHaveText("١");
  await expect(decrease).toBeDisabled();

  await page.keyboard.press("Tab");
  await expect(decrease).toBeFocused();
  await page.keyboard.press("Space");
  await expect(count).toHaveText("١");

  await page.keyboard.press("Tab");
  await expect(increase).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(count).toHaveText("٢");
  await expect(increase).toBeDisabled();
  await expect(increase).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(count).toHaveText("٢");

  await page.keyboard.press("Shift+Tab");
  await expect(decrease).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(count).toHaveText("١");
  await expect(decrease).toBeDisabled();
});
