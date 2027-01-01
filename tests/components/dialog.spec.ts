import { expect, test } from "@playwright/test";

for (const direction of ["rtl", "ltr"] as const) {
  test(`the portaled dialog inherits ${direction}, traps focus, and restores it on Escape`, async ({
    page,
  }) => {
    const story = direction === "rtl" ? "default" : "isolated-ltr";
    await page.goto(`/iframe.html?id=ui-dialog--${story}&viewMode=story`);
    const trigger = page.getByRole("button", { name: "عرض التفاصيل" });
    await expect(trigger).toBeVisible();
    await page.keyboard.press("Tab");
    await expect(trigger).toBeFocused();
    await page.keyboard.press("Enter");

    const dialog = page.getByRole("dialog", { name: "التفاصيل" });
    const close = dialog.getByRole("button", { name: "إغلاق" });
    await expect(dialog).toHaveAccessibleDescription(
      "راجع المعلومات قبل المتابعة.",
    );
    await expect(dialog).toHaveCSS("direction", direction);
    await expect(page.locator("html")).toHaveAttribute("lang", "ar-EG");
    await expect(
      page.locator("#storybook-root").getByRole("dialog"),
    ).toHaveCount(0);
    await expect(close).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(close).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
    await expect(trigger).toBeFocused();
  });
}
