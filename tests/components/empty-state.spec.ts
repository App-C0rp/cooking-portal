import { expect, test } from "@playwright/test";

test("provides an explanation without inventing an action", async ({
  page,
}) => {
  await page.goto("/iframe.html?id=ui-empty-state--default&viewMode=story");
  await expect(
    page.getByRole("heading", { name: "مفيش عناصر هنا" }),
  ).toBeVisible();
  await expect(page.getByText("العناصر اللي تضيفها هتظهر هنا.")).toBeVisible();
  await expect(page.getByRole("button")).toHaveCount(0);
});

test("an optional action can be reached and activated by keyboard", async ({
  page,
}) => {
  await page.goto("/iframe.html?id=ui-empty-state--with-action&viewMode=story");
  const action = page.getByRole("button", { name: "إضافة عنصر" });
  await expect(action).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(action).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toHaveText("تمت الإضافة");
});
