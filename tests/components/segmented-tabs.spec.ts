import { expect, test } from "@playwright/test";

for (const direction of ["rtl", "ltr"] as const) {
  test(`navigates visually in ${direction} with a correctly associated tab panel`, async ({
    page,
  }) => {
    const story = direction === "rtl" ? "default" : "isolated-ltr";
    await page.goto(
      `/iframe.html?id=ui-segmented-tabs--${story}&viewMode=story`,
    );
    await expect(
      page.getByRole("tablist", { name: "نوع العرض" }),
    ).toBeVisible();
    const first = page.getByRole("tab", { name: "ملخص العرض" });
    const second = page.getByRole("tab", { name: "تفاصيل العرض" });
    await page.keyboard.press("Tab");
    await expect(first).toBeFocused();
    await page.keyboard.press(direction === "rtl" ? "ArrowLeft" : "ArrowRight");
    await expect(second).toBeFocused();
    await expect(second).toHaveCSS("outline-style", "solid");
    await expect(first).toHaveAttribute("aria-selected", "true");
    await page.keyboard.press("Enter");
    await expect(second).toHaveAttribute("aria-selected", "true");
    const panel = page.getByRole("tabpanel", { name: "تفاصيل العرض" });
    await expect(panel).toBeVisible();
    await expect(panel).toHaveAttribute(
      "id",
      (await second.getAttribute("aria-controls"))!,
    );
    await expect(
      page.getByRole("tabpanel", { name: "ملخص العرض" }),
    ).toHaveCount(0);
  });
}
