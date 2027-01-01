import { expect, test } from "@playwright/test";

const fixtureUrl = "http://127.0.0.1:3016";

test.beforeEach(async ({ request, page }) => {
  await request.post(`${fixtureUrl}/_scenario/full`);
  await page.route("https://media.example/lentils.svg", (route) =>
    route.fulfill({
      contentType: "image/svg+xml",
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="500" height="300"/>',
    }),
  );
});

test("Home links to the localized, server-rendered recipe by ID", async ({
  page,
  request,
}) => {
  const response = await request.get("/recipes/7");
  const html = await response.text();
  expect(html).toContain(">عدس بالكمون</h1>");
  expect(html).toContain("شوربة عدس سهلة بالكمون.");
  expect(html).toContain(">كمون</");
  expect(html).not.toMatch(/<meta name="robots" content="[^"]*noindex/);
  const requests = await (await request.get(`${fixtureUrl}/_requests`)).json();
  expect(requests).toEqual([
    { path: "/api/v1/recipes/7", language: "ar", authorized: false },
  ]);

  await page.goto("/");
  const link = page
    .getByRole("region", { name: "وصفات مميزة" })
    .getByRole("link", { name: "عدس بالكمون" });
  await expect(link).toHaveAttribute("href", "/recipes/7");
  await link.click();
  await expect(page).toHaveTitle(/عدس بالكمون/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    "https://cooking.example/recipes/7",
  );
  const jsonLd = await page
    .locator('script[type="application/ld+json"]')
    .textContent();
  expect(JSON.parse(jsonLd!)).toMatchObject({
    "@type": "Recipe",
    name: "عدس بالكمون",
    image: "https://media.example/lentils.svg",
    cookTime: "PT20M",
    recipeIngredient: ["عدس 1/2 كوب", "كمون"],
    recipeInstructions: [{ "@type": "HowToStep", text: "اغسل العدس جيدًا." }],
  });
  expect(JSON.parse(jsonLd!)).not.toHaveProperty("recipeYield");
});

for (const width of [390, 768, 1023, 1024, 1440]) {
  test(`the recipe fits and its tabs work by keyboard at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/recipes/7");
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByText("15.50")).toBeVisible();
    await expect(page.getByText("1/2")).toBeVisible();

    const ingredients = page.getByRole("tab", { name: "المكونات" });
    const steps = page.getByRole("tab", { name: "الخطوات" });
    await expect(ingredients).toHaveAttribute("aria-selected", "true");
    await ingredients.focus();
    await page.keyboard.press("ArrowLeft");
    await expect(steps).toBeFocused();
    await expect(steps).toHaveCSS("outline-style", "solid");
    await page.keyboard.press("Enter");
    await expect(steps).toHaveAttribute("aria-selected", "true");
    await expect(
      page.getByRole("tabpanel", { name: "الخطوات" }).getByRole("listitem"),
    ).toHaveText("اغسل العدس جيدًا.");
    const media = await page.locator("main article img").boundingBox();
    const tabs = await page.getByRole("tablist").boundingBox();
    expect(media).not.toBeNull();
    expect(tabs).not.toBeNull();
    if (width >= 1024) {
      expect(tabs!.x + tabs!.width).toBeLessThan(media!.x);
    } else {
      expect(tabs!.y).toBeGreaterThan(media!.y + media!.height);
    }
    const fits = await page.evaluate(
      () => document.documentElement.scrollWidth === innerWidth,
    );
    expect(fits).toBe(true);
  });
}

test("missing and invalid IDs stream a non-indexable Arabic not-found page", async ({
  page,
  request,
}) => {
  for (const id of ["999", "not-an-id"]) {
    const response = await page.goto(`/recipes/${id}`);
    // Cache Components can send the loading shell before the lookup finishes.
    expect(response?.status()).toBe(200);
    await expect(
      page.getByRole("heading", { name: "الوصفة غير موجودة" }),
    ).toBeVisible();
    await expect(
      page.locator('head meta[name="robots"]').first(),
    ).toHaveAttribute("content", /noindex/);
  }
  const requests = await (await request.get(`${fixtureUrl}/_requests`)).json();
  expect(
    requests.some(({ path }: { path: string }) => path.endsWith("not-an-id")),
  ).toBe(false);
});

test("a locked recipe does not put protected details or media in HTML", async ({
  request,
}) => {
  await request.post(`${fixtureUrl}/_scenario/locked`);
  const html = await (await request.get("/recipes/7")).text();
  expect(html).toContain("هذه الوصفة مقفلة");
  expect(html).toMatch(/<meta name="robots" content="[^"]*noindex/);
  expect(html).not.toMatch(
    /private\.mp4|lentils\.svg|اغسل العدس|شوربة عدس سهلة/,
  );
});

test("nullable and omitted content has readable empty states", async ({
  request,
  page,
}) => {
  await request.post(`${fixtureUrl}/_scenario/partial`);
  await page.goto("/recipes/7");
  await expect(
    page.getByRole("heading", { name: "وصفة", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("لا توجد مكونات متاحة لهذه الوصفة."),
  ).toBeVisible();
  await page.getByRole("tab", { name: "الخطوات" }).click();
  await expect(
    page.getByText("لا توجد خطوات متاحة لهذه الوصفة."),
  ).toBeVisible();
  await expect(
    page.locator("video, script[type='application/ld+json']"),
  ).toHaveCount(0);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
});

test("a video without verified captions is not exposed and written steps stay available", async ({
  request,
  page,
}) => {
  await request.post(`${fixtureUrl}/_scenario/video`);
  const html = await (await request.get("/recipes/7")).text();
  expect(html).not.toContain("lentils.mp4");
  await page.goto("/recipes/7");
  await expect(page.locator("video")).toHaveCount(0);
  await expect(page.locator("main article img")).toBeVisible();
  await expect(page.getByText("الفيديو غير متاح حاليًا.")).toBeVisible();
  await page.getByRole("tab", { name: "الخطوات" }).click();
  await expect(page.getByText("اغسل العدس جيدًا.")).toBeVisible();
});

test("a slow request shows an accessible loading state", async ({
  request,
  page,
}) => {
  await request.post(`${fixtureUrl}/_scenario/slow`);
  await page.goto("/recipes/7", { waitUntil: "commit" });
  await expect(
    page.getByRole("status").filter({ hasText: "جارٍ تحميل الوصفة" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "عدس بالكمون" }),
  ).toBeVisible();
});

test("unavailable and malformed responses offer a retry rather than a 404", async ({
  page,
  request,
}) => {
  for (const scenario of ["unavailable", "malformed"]) {
    await request.post(`${fixtureUrl}/_scenario/${scenario}`);
    await page.goto("/recipes/7");
    await expect(
      page.getByRole("heading", { name: "تعذّر تحميل الوصفة" }),
    ).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
    await request.post(`${fixtureUrl}/_scenario/full`);
    await page.getByRole("link", { name: "إعادة المحاولة" }).click();
    await expect(
      page.getByRole("heading", { name: "عدس بالكمون" }),
    ).toBeVisible();
  }
});
