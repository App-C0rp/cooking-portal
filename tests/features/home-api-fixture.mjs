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
  if (path === "/api/v1/recipes") {
    return send(response, 200, {
      data: [
        recipe(11, "أرز بالخضار"),
        recipe(12, `وصفة مطوّلة ${"لذيذة".repeat(24)}`),
      ],
      meta: { current_page: 1, last_page: 1, per_page: 15, total: 2 },
    });
  }
  if (path === "/api/v1/recipes/7") {
    if (scenario === "malformed") {
      return send(response, 200, { data: { id: 7, title: "بيانات ناقصة" } });
    }
    const data = recipe(7, "عدس بالكمون", {
      description: "شوربة عدس سهلة بالكمون.",
      cost_per_person: "15.50",
      image: {
        id: 1,
        name: "test",
        mime_type: "image/svg+xml",
        url: "https://media.example/lentils.svg",
        order: null,
      },
      dish_type: { id: 1, name: "شوربة" },
      meals: [],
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
  return send(response, 404, {});
}).listen(3016, "127.0.0.1");
