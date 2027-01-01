import { expect, test } from "@playwright/test";

test("reads and edits the phone number left-to-right inside the RTL field", async ({
  page,
}) => {
  await page.goto("/iframe.html?id=ui-phone-input--default&viewMode=story");
  const field = page.getByRole("textbox", { name: "رقم الموبايل" });
  await expect(field).toHaveCSS("direction", "ltr");
  await expect(page.getByText("رقم الموبايل", { exact: true })).toHaveCSS(
    "direction",
    "rtl",
  );
  await expect(field).toHaveAttribute("autocomplete", "tel");
  await expect(field).toHaveAttribute("type", "tel");
  await field.fill("+20 100 123 4567");
  await expect(field).toHaveValue("+20 100 123 4567");
});
