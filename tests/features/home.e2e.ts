import { expect, test } from "@playwright/test";

const fixtureUrl = "http://127.0.0.1:3016";

test.beforeEach(async ({ request }) => {
  await request.post(`${fixtureUrl}/_scenario/full`);
});

test("mobile Home is Arabic, has a current tab, and returns focus after dismissing the planner dialog", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  await expect(page.locator("html")).toHaveAttribute("lang", "ar-EG");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
  await expect(page).toHaveTitle(/مطبخنا/);
  await expect(page.getByRole("main")).toHaveCount(1);
  const home = page.getByRole("link", { name: "الرئيسية" });
  await expect(home).toHaveCount(1);
  await expect(home).toHaveAttribute("aria-current", "page");

  const planner = page.getByRole("button", { name: "خطط الفطار" });
  await planner.focus();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("dialog", { name: "السفرة فيها إيه؟" }),
  ).toBeVisible();
  expect(new URL(page.url()).pathname).toBe("/");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(planner).toBeFocused();
});

for (const width of [320, 768, 1023, 1024, 1440]) {
  test(`Home keeps one visible navigation and fits at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");

    const navigation = page.getByRole("navigation", { name: "التنقل الرئيسي" });
    await expect(navigation).toHaveCount(1);
    await expect(
      navigation.getByRole("link", { name: "الرئيسية" }),
    ).toHaveAttribute("aria-current", "page");
    const card = page.getByRole("region", { name: "رمضان كريم" });
    const hero = page.getByRole("region", { name: "فيديوهات مميزة" });
    await expect(hero).toBeVisible();
    const [navBox, cardBox, heroBox] = await Promise.all([
      navigation.boundingBox(),
      card.boundingBox(),
      hero.boundingBox(),
    ]);
    expect(navBox).not.toBeNull();
    expect(cardBox).not.toBeNull();
    expect(heroBox).not.toBeNull();
    if (width >= 1024) {
      expect(navBox!.x).toBeGreaterThan(width - 224);
      expect(cardBox!.x).toBeGreaterThan(heroBox!.x + heroBox!.width);
    } else {
      expect(navBox!.y).toBeGreaterThan(780);
      expect(heroBox!.y).toBeGreaterThan(cardBox!.y);
    }
    expect(
      await page.locator("html").evaluate((html) => html.scrollWidth),
    ).toBe(width);
    await expect(
      page.getByRole("heading", { name: /^وصفة مطوّلة/ }),
    ).toBeVisible();
    expect(
      await page.getByRole("main").evaluate((main) => {
        const viewport = main.parentElement;
        return (
          main.scrollWidth === main.clientWidth &&
          viewport?.scrollWidth === viewport?.clientWidth
        );
      }),
    ).toBe(true);
  });
}

test("real page requests the documented Arabic feeds and exposes recipe content in HTML", async ({
  page,
  request,
}) => {
  const response = await request.get("/");
  const html = await response.text();
  expect(html).toMatch(/<a[^>]+href="\/recipes\/7"[^>]*>عدس بالكمون<\/a>/);
  expect(html).toContain("وصفات رمضان وأفكار للفطار");
  const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
  expect(canonical && new URL(canonical).href).toBe("https://cooking.example/");
  expect(html).not.toMatch(/<meta name="robots" content="[^"]*noindex/);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("<loc>https://cooking.example/</loc>");
  expect(sitemap).not.toContain("/account");
  expect(sitemap).not.toContain("/favorites");

  await page.goto("/");
  const carousel = page.getByRole("region", { name: "وصفات مميزة" });
  await expect(
    carousel.getByRole("heading", { name: "عدس بالكمون" }),
  ).toBeVisible();
  await carousel.getByRole("button", { name: "الوصفة التالية" }).click();
  await expect(
    carousel.getByRole("heading", { name: "طاجن خضار" }),
  ).toBeVisible();
  await carousel.getByRole("button", { name: "الوصفة السابقة" }).focus();
  await page.keyboard.press("Enter");
  await expect(
    carousel.getByRole("heading", { name: "عدس بالكمون" }),
  ).toBeVisible();
  await expect(page.getByText("فيديو تجريبي متاح")).toBeVisible();
  await expect(page.getByText("أرز بالخضار")).toBeVisible();
  const account = page.getByRole("link", { name: "حسابي" });
  await expect(account).toBeDisabled();
  await expect(account).not.toHaveAttribute("href");

  const requests = await (await request.get(`${fixtureUrl}/_requests`)).json();
  for (const path of [
    "/api/v1/ramadan",
    "/api/v1/carousel",
    "/api/v1/recipes",
    "/api/v1/recipes?featured=1&has_video=1&per_page=2",
  ]) {
    expect(requests).toContainEqual({
      path,
      language: "ar",
      authorized: false,
    });
  }
});

test("a failed featured query and empty carousel do not block the newest recipes", async ({
  page,
  request,
}) => {
  await request.post(`${fixtureUrl}/_scenario/partial`);
  await page.goto("/");
  await expect(page.getByText("لا توجد وصفات مميزة الآن.")).toBeVisible();
  await expect(
    page.getByText("تعذّر تحميل الفيديوهات المميزة الآن."),
  ).toBeVisible();
  await expect(page.getByText("أرز بالخضار")).toBeVisible();
  await expect(page.getByText("مواعيد الفطار غير متاحة الآن.")).toBeVisible();
  await expect(page.locator("video")).toHaveCount(0);
});

test("null artwork and locked or missing media never expose video playback", async ({
  page,
  request,
}) => {
  await request.post(`${fixtureUrl}/_scenario/locked`);
  await page.goto("/");
  await expect(
    page
      .getByRole("region", { name: "وصفات مميزة" })
      .getByRole("heading", { name: "عدس بالكمون" }),
  ).toBeVisible();
  await expect(page.getByText("لا توجد فيديوهات متاحة الآن.")).toBeVisible();
  await expect(page.locator("video")).toHaveCount(0);
});

test("malformed upstream responses do not hide valid recipe data", async ({
  page,
  request,
}) => {
  await request.post(`${fixtureUrl}/_scenario/malformed`);
  await page.goto("/");

  await expect(
    page.getByText("تعذّر تحميل الوصفات المميزة الآن."),
  ).toBeVisible();
  await expect(
    page.getByText("تعذّر تحميل الفيديوهات المميزة الآن."),
  ).toBeVisible();
  await expect(page.getByText("أرز بالخضار")).toBeVisible();
});

test("a complete upstream outage leaves the Home heading and planner action usable", async ({
  page,
  request,
}) => {
  await request.post(`${fixtureUrl}/_scenario/unavailable`);
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(
    page.getByText("تعذّر تحميل الوصفات المميزة الآن."),
  ).toBeVisible();
  await expect(page.getByText("تعذّر تحميل أحدث الوصفات الآن.")).toBeVisible();
  await page.getByRole("button", { name: "خطط الفطار" }).click();
  await expect(
    page.getByRole("dialog", { name: "السفرة فيها إيه؟" }),
  ).toBeVisible();
});
