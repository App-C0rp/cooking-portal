import "server-only";

import { cache } from "react";
import { z } from "zod";

// Validate only the documented fields Home consumes. Unused fields remain on the API.
const recipeSchema = z.object({
  id: z.int(),
  title: z.string().nullable(),
  description: z.string().nullable(),
  cook_minutes: z.int(),
  is_free: z.boolean(),
  is_locked: z.boolean(),
  has_video: z.boolean(),
  image: z.object({ url: z.string() }).nullish(),
  video: z.object({ url: z.string().nullable() }).nullish(),
});

const ramadanSchema = z.object({
  is_ramadan: z.boolean(),
  day: z.int().nullable(),
  upcoming_meal: z.object({ value: z.string(), label: z.string() }),
  upcoming_meal_at: z.string(),
});

export type HomeRecipe = z.infer<typeof recipeSchema>;
const recipeListSchema = z.array(recipeSchema);

const feedPaths = {
  ramadan: "ramadan",
  carousel: "carousel",
  latest: "recipes",
  featured: "recipes?featured=1&has_video=1&per_page=2",
} as const;

type Feed = keyof typeof feedPaths;
type FeedFailure =
  | "http-status"
  | "timeout"
  | "network"
  | "body-read"
  | "invalid-json"
  | "invalid-schema";

function warnFeedFailure(feed: Feed, reason: FeedFailure, status?: number) {
  console.warn("[home-api]", { feed, reason, status });
  return null;
}

function readApiBase(configuredBase: string | undefined) {
  if (!configuredBase) {
    console.warn("[home-api] COOKING_API_BASE_URL is missing");
    return null;
  }

  const base = URL.parse(configuredBase);
  if (
    !base ||
    !["https:", "http:"].includes(base.protocol) ||
    base.username ||
    base.password ||
    base.search ||
    base.hash
  ) {
    console.warn("[home-api] COOKING_API_BASE_URL is invalid");
    return null;
  }

  base.pathname = base.pathname.replace(/\/*$/, "/");
  return base;
}

async function readData<T>(
  base: URL | null,
  feed: Feed,
  schema: z.ZodType<T>,
): Promise<T | null> {
  if (!base) return null;

  const signal = AbortSignal.timeout(5000);
  let response: Response;
  try {
    response = await fetch(new URL(feedPaths[feed], base), {
      headers: { "Accept-Language": "ar" },
      cache: "no-store",
      signal,
    });
  } catch {
    return warnFeedFailure(feed, signal.aborted ? "timeout" : "network");
  }

  if (!response.ok) {
    return warnFeedFailure(feed, "http-status", response.status);
  }

  let payload: unknown;
  try {
    payload = await response.json();
  } catch (error) {
    const reason = signal.aborted
      ? "timeout"
      : error instanceof SyntaxError
        ? "invalid-json"
        : "body-read";
    return warnFeedFailure(feed, reason, response.status);
  }

  const result = z.object({ data: schema }).safeParse(payload);
  return result.success
    ? result.data.data
    : warnFeedFailure(feed, "invalid-schema", response.status);
}

export const getHomeData = cache((configuredBase: string | undefined) => {
  const base = readApiBase(configuredBase);
  return {
    ramadan: readData(base, "ramadan", ramadanSchema),
    carousel: readData(base, "carousel", recipeListSchema),
    latest: readData(base, "latest", recipeListSchema),
    featured: readData(base, "featured", recipeListSchema),
  };
});
