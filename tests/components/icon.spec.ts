import { expect, test } from "@playwright/test";

test("decorative icons are hidden, while meaningful icons have a name", async ({
  page,
}) => {
  await page.goto("/iframe.html?id=ui-icon--default&viewMode=story");
  await expect(page.getByTestId("decoration")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  await expect(page.getByRole("img", { name: "السابق" })).toBeVisible();
});

for (const direction of ["rtl", "ltr"] as const) {
  test(`mirrors only the directional glyph in ${direction}`, async ({
    page,
  }) => {
    const story = direction === "rtl" ? "default" : "isolated-ltr";
    await page.goto(`/iframe.html?id=ui-icon--${story}&viewMode=story`);
    await expect(page.getByRole("img", { name: "السابق" })).toHaveCSS(
      "scale",
      direction === "rtl" ? "-1 1" : "none",
    );
    await expect(page.getByTestId("decoration")).toHaveCSS("scale", "none");
  });
}

test("an LTR wrapper takes precedence over the Arabic RTL document", async ({
  page,
}) => {
  await page.goto("/iframe.html?id=ui-icon--nested-ltr&viewMode=story");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  const icon = page.getByRole("img", { name: "السابق" });
  await expect(icon).toHaveCSS("direction", "ltr");
  await expect(icon).toHaveCSS("scale", "none");
});
