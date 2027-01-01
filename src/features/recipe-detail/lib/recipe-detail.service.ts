import "server-only";

import { cache } from "react";
import { z } from "zod";

import { getCookingApiBase } from "@/config/cooking-api";

const visibilitySchema = z.object({
  id: z.int(),
  is_locked: z.boolean(),
  is_free: z.boolean(),
});

const enumSchema = z.object({ value: z.string(), label: z.string() });

// Validate only the documented fields this screen displays.
const recipeSchema = visibilitySchema.extend({
  title: z.string().nullable(),
  description: z.string().nullable(),
  cook_minutes: z.int(),
  difficulty: enumSchema,
  cost_per_person: z.string(),
  has_video: z.boolean(),
  image: z.object({ url: z.string() }).nullable(),
  ingredients: z.array(
    z.object({
      id: z.int(),
      text: z.string().nullable(),
      quantity: z.string().nullable(),
      unit: enumSchema.nullable(),
    }),
  ),
  steps: z.array(z.object({ text: z.string().nullable() })).nullish(),
});

export type RecipeDetail = z.infer<typeof recipeSchema>;

type RecipeResult =
  | { kind: "public"; recipe: RecipeDetail }
  | { kind: "locked" }
  | { kind: "not-found" }
  | { kind: "unavailable" };

const envelopeSchema = z.object({ data: z.unknown() });

function unavailable(reason: string, status?: number): RecipeResult {
  console.warn("[recipe-detail-api]", { reason, status });
  return { kind: "unavailable" };
}

export const getRecipeDetail = cache(
  async (id: string): Promise<RecipeResult> => {
    const numericId = Number(id);
    if (!Number.isSafeInteger(numericId) || String(numericId) !== id) {
      return { kind: "not-found" };
    }

    const base = getCookingApiBase(process.env.COOKING_API_BASE_URL);
    if (!base) return unavailable("api-base-not-configured");

    const signal = AbortSignal.timeout(5000);
    let response: Response;
    let payload: unknown;
    try {
      response = await fetch(new URL(`recipes/${id}`, base), {
        headers: { "Accept-Language": "ar" },
        cache: "no-store",
        signal,
      });
      if (response.status === 404) return { kind: "not-found" };
      if (!response.ok) return unavailable("http-status", response.status);
      payload = await response.json();
    } catch {
      return unavailable(
        signal.aborted ? "timeout" : "failed-to-read-response",
      );
    }

    const envelope = envelopeSchema.safeParse(payload);
    if (!envelope.success) return unavailable("invalid-envelope");
    const visibility = visibilitySchema.safeParse(envelope.data.data);
    if (!visibility.success || visibility.data.id !== numericId) {
      return unavailable("invalid-recipe-identity");
    }
    // Anonymous requests only. Never forward a restricted payload to the UI.
    if (visibility.data.is_locked || !visibility.data.is_free) {
      return { kind: "locked" };
    }

    const parsed = recipeSchema.safeParse(envelope.data.data);
    return parsed.success
      ? { kind: "public", recipe: parsed.data }
      : unavailable("invalid-recipe-detail");
  },
);
