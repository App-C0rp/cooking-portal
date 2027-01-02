import { expect, test } from "@playwright/test";

const fixtureUrl = "http://127.0.0.1:3016";

test.beforeEach(async ({ request }) => {
  await request.post(`${fixtureUrl}/_scenario/full`);
});

test("Explore renders public Arabic data, canonical metadata and all documented feeds", async ({
  request,
}) => {
  const response = await request.get("/explore");
  const html = await response.text();
  expect(html).toMatch(/<a[^>]+href="\/recipes\/11"[^>]*>أرز بالخضار<\/a>/);
  expect(html).toContain("اكتشف وصفات الشيف");
  expect(html).not.toContain("وسوم الوصفات");
  expect(html).toContain(
    'rel="canonical" href="https://cooking.example/explore"',
  );
  expect(html).not.toMatch(/<meta name="robots" content="[^"]*noindex/);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain("<loc>https://cooking.example/explore</loc>");

  const calls = await (await request.get(`${fixtureUrl}/_requests`)).json();
  expect(calls).not.toContainEqual(
    expect.objectContaining({ path: "/api/v1/tags" }),
  );
  expect(calls).toEqual(
    expect.arrayContaining(
      ["dish-types", "meals", "recipes"].map((endpoint) => ({
        path: `/api/v1/${endpoint}`,
        language: "ar",
        authorized: false,
      })),
    ),
  );
});

for (const [scenario, text] of [
  ["unavailable", "تعذّر تحميل الوصفات"],
  ["explore-empty", "لا توجد وصفات"],
]) {
  test(`unfiltered Explore is not indexable when the recipe feed is ${scenario}`, async ({
    request,
  }) => {
    await request.post(`${fixtureUrl}/_scenario/${scenario}`);
    const response = await request.get("/explore", {
      headers: { "User-Agent": "Googlebot" },
    });
    const html = await response.text();
    expect(html).toContain(text);
    expect(/<meta name="robots" content="[^"]*noindex/.test(html)).toBe(true);
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).toContain("<loc>https://cooking.example/</loc>");
    expect(sitemap).not.toContain("<loc>https://cooking.example/explore</loc>");
  });
}

test("keyboard opens a dish category and Back restores it from a recipe", async ({
  page,
  request,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  // This focus behavior belongs to hydrated client-side navigation.
  await page.goto("/explore", { waitUntil: "networkidle" });
  const dishTypes = page.getByRole("group", { name: "أنواع الأطباق" });
  const soup = dishTypes.getByRole("link", { name: "شوربة" });
  await soup.focus();
  await expect(soup).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");

  await expect(page).toHaveURL(/dish_type=21$/);
  await expect(
    page.getByRole("heading", { name: "شوربة", exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await expect(dishTypes).toHaveCount(0);
  const calls = await (await request.get(`${fixtureUrl}/_requests`)).json();
  expect(calls).toContainEqual({
    path: "/api/v1/recipes?dish_type=21",
    language: "ar",
    authorized: false,
  });
  const filtered = await page.request.get(page.url());
  expect(await filtered.text()).toMatch(
    /<meta name="robots" content="[^"]*noindex/,
  );

  await page.getByRole("link", { name: "عدس بالكمون" }).click();
  await expect(page).toHaveURL(/\/recipes\/7$/);
  await page.goBack();
  await expect(
    page.getByRole("heading", { name: "شوربة", exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "عدس بالكمون" })).toBeVisible();

  await page
    .getByRole("link", { name: "العودة إلى استكشف", exact: true })
    .press("Enter");
  await expect(page).toHaveURL(/\/explore$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused();
  await expect(dishTypes).toBeVisible();
});

test("keyboard category navigation brings the focused heading into view", async ({
  page,
  request,
}) => {
  await request.post(`${fixtureUrl}/_scenario/explore-scrolled`);
  await page.setViewportSize({ width: 390, height: 375 });
  await page.goto("/explore", { waitUntil: "networkidle" });
  const heading = page.getByRole("heading", { level: 1 });
  const soup = page.getByRole("link", { name: "شوربة", exact: true });
  await soup.focus();
  await expect(heading).not.toBeInViewport();
  await page.keyboard.press("Enter");

  await expect(page).toHaveURL(/dish_type=21$/);
  await expect(page.getByRole("article")).toHaveCount(15);
  await expect(heading).toBeFocused();
  await expect(heading).toBeInViewport({ ratio: 1 });
});

test("a direct URL with two categories uses only the displayed dish type", async ({
  page,
  request,
}) => {
  await page.goto("/explore?dish_type=21&meal=suhoor");
  await expect(
    page.getByRole("heading", { name: "شوربة", exact: true }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "عدس بالكمون" })).toBeVisible();
  const calls = await (await request.get(`${fixtureUrl}/_requests`)).json();
  expect(calls).toContainEqual({
    path: "/api/v1/recipes?dish_type=21",
    language: "ar",
    authorized: false,
  });
  expect(calls).not.toContainEqual(
    expect.objectContaining({ path: expect.stringContaining("meal=suhoor") }),
  );

  const search = page.getByRole("searchbox");
  await search.fill("عدس");
  await search.press("Enter");
  await expect(page).toHaveURL(/\?dish_type=21&search=/);
  await expect(page.getByRole("link", { name: "عدس بالكمون" })).toHaveCount(1);
});

for (const name of ["نوع الطبق ٢١", "iftar"]) {
  test(`the fallback label ${name} survives opening its category`, async ({
    page,
    request,
  }) => {
    await request.post(`${fixtureUrl}/_scenario/explore-unnamed`);
    await page.goto("/explore");
    await page.getByRole("link", { name, exact: true }).click();
    await expect(
      page.getByRole("heading", { name, exact: true }),
    ).toBeVisible();
  });
}

test("Explore search preserves category constraints and returns each recipe once", async ({
  page,
}) => {
  const lentils = page.getByRole("link", { name: "عدس بالكمون", exact: true });
  const search = encodeURIComponent("عدس");
  await page.goto(`/explore?dish_type=21&search=${search}`);
  await expect(lentils).toHaveCount(1);

  for (const category of ["dish_type=999", "meal=suhoor"]) {
    await page.goto(`/explore?${category}&search=${search}`);
    await expect(
      page.getByRole("heading", { name: "لا توجد وصفات" }),
    ).toBeVisible();
    await expect(lentils).toHaveCount(0);
  }
});

test("empty results and malformed responses have distinct recovery actions", async ({
  page,
  request,
}) => {
  await page.goto("/explore?dish_type=999&page=2&quick=1");
  await expect(
    page.getByRole("heading", { name: "لا توجد وصفات" }),
  ).toBeVisible();
  const calls = await (await request.get(`${fixtureUrl}/_requests`)).json();
  expect(
    calls.filter((call: { path: string }) => call.path.includes("/recipes")),
  ).toEqual([
    {
      path: "/api/v1/recipes?dish_type=999",
      language: "ar",
      authorized: false,
    },
  ]);

  await page
    .getByRole("link", { name: "العودة إلى استكشف", exact: true })
    .first()
    .click();
  await expect(page.getByRole("link", { name: "أرز بالخضار" })).toBeVisible();

  await request.post(`${fixtureUrl}/_scenario/explore-error`);
  await page.goto("/explore?dish_type=21");
  await expect(
    page.getByRole("alert").filter({ hasText: "تعذّر تحميل الوصفات" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "شوربة", exact: true }),
  ).toBeVisible();
  await request.post(`${fixtureUrl}/_scenario/full`);
  const results = page.getByRole("region", { name: "الوصفات" });
  await expect(results.getByRole("status")).toBeEmpty();
  await results.getByRole("button", { name: "إعادة المحاولة" }).press("Enter");
  await expect(page.getByRole("link", { name: "عدس بالكمون" })).toBeVisible();
  await expect(page).toHaveURL(/dish_type=21$/);
  await expect(results.getByRole("heading", { name: "الوصفات" })).toBeFocused();
  await expect(results.getByRole("status")).toContainText("١");
});

test("a default Explore result opens its Recipe Detail page", async ({
  page,
}) => {
  await page.goto("/explore");
  await page.getByRole("link", { name: "أرز بالخضار", exact: true }).click();
  await expect(page).toHaveURL(/\/recipes\/11$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "أرز بالخضار" }),
  ).toBeVisible();
});

test("slow requests announce loading and an unavailable filter does not hide results", async ({
  page,
  request,
}) => {
  await request.post(`${fixtureUrl}/_scenario/explore-slow`);
  await page.goto("/explore", { waitUntil: "commit" });
  await expect(
    page.getByRole("status").filter({ hasText: "جارٍ تحميل الوصفات" }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "أرز بالخضار" })).toBeVisible();
  await expect(
    page.getByRole("alert").filter({ hasText: "تعذّر تحميل تصنيفات الأطباق" }),
  ).toBeVisible();
  await request.post(`${fixtureUrl}/_scenario/full`);
  const filters = page.getByRole("group", { name: "فلاتر الوصفات" });
  await filters.getByRole("button", { name: "إعادة المحاولة" }).press("Enter");
  await expect(
    filters.getByRole("link", { name: "شوربة", exact: true }),
  ).toBeVisible();
  await expect(filters).toBeFocused();
});

for (const width of [320, 390, 768, 1023, 1024, 1440]) {
  test(`Explore fits at ${width}px and renders one active navigation`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/explore");
    await expect(page.getByRole("main")).toHaveCount(1);
    const nav = page.getByRole("navigation", { name: "التنقل الرئيسي" });
    await expect(
      nav.getByRole("link", { name: "استكشف", exact: true }),
    ).toHaveAttribute("aria-current", "page");
    await expect(page.getByRole("link", { name: "أرز بالخضار" })).toBeVisible();
    expect(
      await page.getByRole("main").evaluate((main) => main.scrollWidth),
    ).toBe(await page.getByRole("main").evaluate((main) => main.clientWidth));
  });
}

test("desktop Explore presents inline search and a compact category row above recipes", async ({
  page,
  request,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/explore");

  const search = page.getByRole("searchbox", { name: "ابحث في الوصفات" });
  const meal = page.getByRole("link", { name: "الإفطار", exact: true });
  const dish = page.getByRole("link", { name: "شوربة", exact: true });
  const height = await meal.evaluate((el) => el.getBoundingClientRect().height);
  expect(height).toBe(44);
  const [headingBox, searchBox, mealBox, dishBox] = await Promise.all([
    page.getByRole("heading", { level: 1 }).boundingBox(),
    search.boundingBox(),
    meal.boundingBox(),
    dish.boundingBox(),
  ]);
  expect(headingBox!.x).toBeGreaterThan(searchBox!.x);
  expect(Math.abs(mealBox!.y - dishBox!.y)).toBeLessThan(2);

  await meal.click();
  await expect(page).toHaveURL(/\/explore\?meal=iftar$/);
  await expect(
    page.getByRole("heading", { name: "الإفطار", exact: true }),
  ).toBeVisible();
  await expect(meal).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1 })).not.toBeFocused();
  const card = page.getByRole("article").first();
  await expect(card.locator(":scope > div").first()).toHaveCSS(
    "aspect-ratio",
    "4 / 3",
  );

  await search.fill("عدس");
  await search.press("Enter");
  await expect(page).toHaveURL(/meal=iftar&search=/);
  await expect(page.getByRole("link", { name: "عدس بالكمون" })).toBeVisible();
  await expect(search).toHaveValue("عدس");

  const calls = await (await request.get(`${fixtureUrl}/_requests`)).json();
  expect(calls).toContainEqual({
    path: `/api/v1/recipes?meal=iftar&search=${encodeURIComponent("عدس")}`,
    language: "ar",
    authorized: false,
  });
});

test("a meal banner uses API artwork and returning to Explore preserves search", async ({
  page,
}) => {
  await page.route("https://media.example/suhoor.svg", (route) =>
    route.fulfill({
      contentType: "image/svg+xml",
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="120"><rect width="320" height="120" fill="#f5deb3"/></svg>',
    }),
  );
  await page.goto("/explore?search=عدس");
  await page.getByRole("link", { name: "السحور", exact: true }).click();
  await expect(page).toHaveURL(/meal=suhoor&search=/);
  const banner = page.getByRole("heading", { name: "السحور", exact: true });
  await expect(banner).toBeVisible();
  const image = page.locator('img[src="https://media.example/suhoor.svg"]');
  await expect(image).toHaveAttribute("alt", "");
  await expect
    .poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBe(320);
  await page.getByRole("link", { name: "العودة إلى استكشف" }).click();
  await expect(page.getByRole("searchbox")).toHaveValue("عدس");
  await expect(page.getByRole("group", { name: "الوجبات" })).toBeVisible();
  expect(new URL(page.url()).searchParams.has("meal")).toBe(false);
});
