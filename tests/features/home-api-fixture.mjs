import { createServer } from "node:http";

let scenario = "full";
let requests = [];

function recipe(id, title, extra = {}) {
  return {
    id,
    title,
    description: null,
    cook_minutes: 20,
    difficulty: { value: "easy", label: "سهلة" },
    cost_per_person: "0",
    is_featured: "0",
    is_free: true,
    is_locked: false,
    is_favorite: "0",
    has_video: false,
    published_at: null,
    image: null,
    ...extra,
  };
}

const soup = { id: 21, name: "شوربة", image: null };
const mainDish = { id: 3, name: "أطباق رئيسية", image: null };
const iftar = { id: 1, slug: "iftar", name: "الإفطار" };
const suhoor = { id: 2, slug: "suhoor", name: "السحور" };

const lentilRecipe = recipe(7, "عدس بالكمون", {
  description: "شوربة عدس سهلة بالكمون.",
  cost_per_person: "15.50",
  image: {
    id: 1,
    name: "test",
    mime_type: "image/svg+xml",
    url: "https://media.example/lentils.svg",
    order: null,
  },
  dish_type: soup,
  meals: [iftar],
  tags: [],
  ingredients: [
    {
      id: 1,
      text: "عدس",
      quantity: "1/2",
      unit: { value: "cup", label: "كوب" },
    },
    { id: 2, text: "كمون", quantity: null, unit: null },
    { id: 3, text: null, quantity: null, unit: null },
  ],
  steps: [{ text: "اغسل العدس جيدًا.", timer_seconds: {} }],
});

const mainDishDetails = {
  dish_type: mainDish,
  meals: [suhoor],
  tags: [],
  ingredients: [],
};
const exploreRecipes = [
  recipe(11, "أرز بالخضار", mainDishDetails),
  recipe(12, `وصفة مطوّلة ${"لذيذة".repeat(24)}`, mainDishDetails),
  lentilRecipe,
];

function send(response, status, body) {
  response.writeHead(status, { "Content-Type": "application/json" });
  response.end(JSON.stringify(body));
}

createServer((request, response) => {
  const path = request.url;
  if (request.method === "POST" && path.startsWith("/_scenario/")) {
    scenario = path.split("/").at(-1);
    requests = [];
    return send(response, 200, {});
  }
  if (path === "/_requests") return send(response, 200, requests);
  if (path === "/_health") return send(response, 200, {});

  requests.push({
    path,
    language: request.headers["accept-language"],
    authorized: Boolean(request.headers.authorization),
  });
  if (scenario === "unavailable") {
    return send(response, 503, {});
  }
  if (path === "/api/v1/ramadan") {
    return send(response, 200, {
      data: {
        is_ramadan: true,
        day: 1,
        upcoming_meal: { value: "iftar", label: "الفطار" },
        upcoming_meal_at: "2027-02-08T18:00:00+02:00",
      },
    });
  }
  if (path === "/api/v1/carousel") {
    if (scenario === "malformed") {
      response.writeHead(200, { "Content-Type": "application/json" });
      return response.end("{ fixture-not-json");
    }
    const data =
      scenario === "partial"
        ? []
        : [recipe(7, "عدس بالكمون"), recipe(3, "طاجن خضار")];
    return send(response, 200, { data });
  }
  if (path === "/api/v1/recipes?featured=1&has_video=1&per_page=2") {
    if (scenario === "partial") return send(response, 500, {});
    if (scenario === "malformed") {
      return send(response, 200, { data: "fixture-invalid-data" });
    }
    const data = [
      recipe(9, "فيديو تجريبي متاح", {
        has_video: true,
        is_locked: scenario === "locked",
        video: { url: "https://media.example/featured.mp4", duration: null },
      }),
    ];
    return send(response, 200, {
      data,
      meta: { current_page: 1, last_page: 1, per_page: 2, total: 1 },
    });
  }
  if (path === "/api/v1/dish-types") {
    if (scenario === "explore-slow") return send(response, 503, {});
    if (scenario === "explore-scrolled") {
      return send(response, 200, {
        data: [
          ...Array.from({ length: 36 }, (_, index) => ({
            id: 100 + index,
            name: `تصنيف الطبق رقم ${index + 1}`,
            image: null,
          })),
          soup,
        ],
      });
    }
    return send(response, 200, {
      data: [
        {
          ...soup,
          name: scenario === "explore-unnamed" ? null : soup.name,
        },
        mainDish,
      ],
    });
  }
  if (path === "/api/v1/meals") {
    return send(response, 200, {
      data: [
        {
          ...iftar,
          name: scenario === "explore-unnamed" ? null : iftar.name,
          image: null,
        },
        {
          ...suhoor,
          image: {
            id: 2,
            name: "Suhoor",
            url: "https://media.example/suhoor.svg",
            mime_type: "image/svg+xml",
            order: null,
          },
        },
      ],
    });
  }
  if (path === "/api/v1/tags") {
    return send(response, 200, {
      data: [
        { id: 1, slug: "quick-meals", name: "وجبات سريعة" },
        { id: 2, slug: "budget", name: "اقتصادية" },
      ],
    });
  }
  const url = new URL(path, "http://localhost");
  if (url.pathname === "/api/v1/recipes") {
    if (scenario === "explore-error") {
      return send(response, 200, { data: "fixture-invalid-data" });
    }
    const dishType = url.searchParams.get("dish_type");
    const meal = url.searchParams.get("meal");
    const search = url.searchParams.get("search")?.trim().toLowerCase() || "";
    let catalog = exploreRecipes;
    if (scenario === "explore-empty") catalog = [];
    if (scenario === "explore-scrolled") {
      catalog = Array.from({ length: 15 }, (_, index) =>
        recipe(200 + index, `وصفة الشوربة رقم ${index + 1}`, {
          dish_type: soup,
          meals: [iftar],
          ingredients: [],
        }),
      );
    }
    const data = catalog.filter(({ dish_type, meals, title, ingredients }) => {
      if (dishType && String(dish_type.id) !== dishType) return false;
      if (meal && !meals.some(({ slug }) => slug === meal)) return false;
      if ([...search].length < 2) return true;

      return (
        title.toLowerCase().includes(search) ||
        ingredients.some(({ text }) => text?.toLowerCase().includes(search))
      );
    });
    const sendRecipes = () =>
      send(response, 200, {
        data,
        meta: {
          current_page: 1,
          last_page: 1,
          per_page: 15,
          total: data.length,
        },
      });
    if (scenario === "explore-slow") return setTimeout(sendRecipes, 1000);
    return sendRecipes();
  }
  if (path === "/api/v1/recipes/7") {
    if (scenario === "malformed") {
      return send(response, 200, { data: { id: 7, title: "بيانات ناقصة" } });
    }
    const data = { ...lentilRecipe };

    if (scenario === "locked") {
      Object.assign(data, {
        is_locked: true,
        is_free: false,
        has_video: true,
        video: { url: "https://media.example/private.mp4", duration: null },
      });
    } else if (scenario === "partial") {
      Object.assign(data, {
        title: null,
        description: null,
        image: null,
        ingredients: [],
        steps: null,
        has_video: true,
        video: { url: null, duration: null },
      });
    } else if (scenario === "video") {
      Object.assign(data, {
        has_video: true,
        video: { url: "https://media.example/lentils.mp4", duration: null },
      });
    }

    if (scenario === "slow") {
      return setTimeout(() => send(response, 200, { data }), 800);
    }
    return send(response, 200, { data });
  }
  const exploreRecipe = exploreRecipes.find(
    ({ id }) => path === `/api/v1/recipes/${id}`,
  );
  if (exploreRecipe) return send(response, 200, { data: exploreRecipe });
  return send(response, 404, {});
}).listen(3016, "127.0.0.1");
