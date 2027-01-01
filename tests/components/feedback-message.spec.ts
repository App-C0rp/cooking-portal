import { expect, test } from "@playwright/test";

test("success and error have distinct text and announcement semantics", async ({
  page,
}) => {
  await page.goto("/iframe.html?id=ui-feedback-message--states&viewMode=story");
  await expect(page.getByRole("status")).toContainText("تم الحفظ");
  await expect(page.getByRole("alert")).toContainText("تعذر الحفظ");
});
