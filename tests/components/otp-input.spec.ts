import { expect, test } from "@playwright/test";

test("pastes a complete code and advertises one-time-code autofill in an RTL preview", async ({
  context,
  page,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/iframe.html?id=ui-otp-input--default&viewMode=story");
  const input = page.getByRole("textbox", { name: "رمز التحقق" });
  await expect(input).toHaveCSS("direction", "ltr");
  await expect(page.getByText("رمز التحقق", { exact: true })).toHaveCSS(
    "direction",
    "rtl",
  );
  await expect(input).toHaveAttribute("autocomplete", "one-time-code");
  await page.evaluate(() => navigator.clipboard.writeText("01234567"));
  await input.focus();
  await page.keyboard.press("ControlOrMeta+v");
  await expect(input).toHaveValue("01234567");
});

test("respects an optional caller-supplied length", async ({ page }) => {
  await page.goto(
    "/iframe.html?id=ui-otp-input--fixed-length-example&viewMode=story",
  );
  const input = page.getByRole("textbox", { name: "رمز التحقق" });
  await input.fill("012345");
  await expect(input).toHaveValue("0123");
});
