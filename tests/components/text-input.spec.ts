import { expect, test } from "@playwright/test";

test("connects a persistent label and help text to the input", async ({
  page,
}) => {
  await page.goto("/iframe.html?id=ui-text-input--default&viewMode=story");
  const input = page.getByLabel("الاسم");
  await expect(input).toHaveAccessibleDescription("اكتب اسمك بالكامل");
  await page.keyboard.press("Tab");
  await expect(input).toBeFocused();
  await expect(input).toHaveCSS("outline-style", "solid");
  await input.fill("نور");
  await expect(input).toHaveValue("نور");
});

test("associates a visible error along with the help text", async ({
  page,
}) => {
  await page.goto("/iframe.html?id=ui-text-input--invalid&viewMode=story");
  const input = page.getByRole("textbox", { name: "الاسم" });
  await expect(input).toHaveAttribute("aria-invalid", "true");
  await expect(input).toHaveAccessibleDescription(
    "اكتب اسمك بالكامل الاسم مطلوب",
  );
  await expect(page.getByText("الاسم مطلوب")).toBeVisible();
});
