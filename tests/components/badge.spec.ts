import { expect, test } from "@playwright/test";

test("the badge is readable text but is not a control or tab stop", async ({
  page,
}) => {
  await page.goto("/iframe.html?id=ui-badge--default&viewMode=story");
  const badge = page.getByText("جديد", { exact: true });
  await expect(badge).toBeVisible();
  await expect(badge).toHaveJSProperty("tagName", "SPAN");
  await expect(badge).toHaveJSProperty("tabIndex", -1);
  await expect(page.getByRole("button")).toHaveCount(0);
});
