import { expect, test } from "@playwright/test";

test("renders the Arabic button in an RTL document with keyboard focus styling", async ({
  page,
}) => {
  await page.goto("/iframe.html?id=ui-button--default&viewMode=story");
  const button = page.getByRole("button", { name: "متابعة" });
  await expect(button).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("lang", "ar-EG");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");

  await page.keyboard.press("Tab");
  await expect(button).toBeFocused();
  await expect(button).toHaveCSS("outline-style", "solid");
  await expect(button).toHaveCSS("outline-width", "2px");
  await expect(button).toHaveCSS("outline-offset", "2px");
  const foreground = await page
    .locator("body")
    .evaluate((body) => getComputedStyle(body).color);
  await expect(button).toHaveCSS("outline-color", foreground);
});

test("disabled button skips keyboard focus and does not fire its action", async ({
  page,
}) => {
  await page.goto("/iframe.html?id=ui-button--disabled&viewMode=story");
  const button = page.getByRole("button", { name: "متابعة" });
  await expect(button).toBeDisabled();

  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "رجوع" })).toBeFocused();
  await button.evaluate((node: HTMLButtonElement) => node.focus());
  await expect(button).not.toBeFocused();
  await page.keyboard.press("Enter");
  await button.evaluate((node: HTMLButtonElement) => node.click());
  await expect(page.getByRole("status")).toHaveText("لم يتم التنفيذ");
});

test("applies the application styles to the default and outline variants", async ({
  page,
}) => {
  await page.goto("/iframe.html?id=ui-button--default&viewMode=story");
  const primary = page.getByRole("button", { name: "متابعة" });
  await expect(primary).toHaveCSS("display", "inline-flex");
  const defaultFill = await primary.evaluate(
    (node) => getComputedStyle(node).backgroundColor,
  );

  await page.goto("/iframe.html?id=ui-button--outline&viewMode=story");
  const outline = page.getByRole("button", { name: "رجوع" });
  await expect(outline).not.toHaveCSS("background-color", defaultFill);
  await expect(outline).not.toHaveCSS("border-top-color", "rgba(0, 0, 0, 0)");
});

test("leading icon padding follows inline start in either direction", async ({
  page,
}) => {
  await page.goto("/iframe.html?id=ui-button--with-icon&viewMode=story");
  const button = page.getByRole("button", { name: "متابعة" });
  await expect(button).toHaveCSS("padding-inline-start", "10px");
  await expect(button).toHaveCSS("padding-inline-end", "12px");

  await page.locator("html").evaluate((root) => {
    root.setAttribute("dir", "ltr");
  });
  await expect(button).toHaveCSS("padding-inline-start", "10px");
  await expect(button).toHaveCSS("padding-inline-end", "12px");
});
