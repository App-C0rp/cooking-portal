import { expect, test } from "@playwright/test";

test("the informative brand mark announces the product name", async ({
  page,
}) => {
  await page.goto("/iframe.html?id=ui-brand-logo--default&viewMode=story");
  await expect(page.getByRole("img", { name: "مطبخنا" })).toBeVisible();
});

test("the redundant brand mark is hidden from assistive technology", async ({
  page,
}) => {
  await page.goto("/iframe.html?id=ui-brand-logo--decorative&viewMode=story");
  await expect(page.getByText("مطبخنا", { exact: true })).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  await expect(page.getByRole("img")).toHaveCount(0);
});
