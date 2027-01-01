import { expect, test } from "@playwright/test";

test("announces what is loading without exposing a redundant spinner", async ({
  page,
}) => {
  await page.goto("/iframe.html?id=ui-loading-state--default&viewMode=story");
  const status = page.getByRole("status");
  await expect(status).toHaveText("جاري تحميل المحتوى");
  await expect(status.getByRole("img")).toHaveCount(0);
});
