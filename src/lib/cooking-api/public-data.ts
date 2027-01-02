import "server-only";

import { z } from "zod";

interface RequestSource {
  feature: string;
  resource: string;
}

// Used only for anonymous endpoints that return a documented { data } envelope.
export async function readPublicCookingData<T>(
  base: URL | null,
  path: string,
  schema: z.ZodType<T>,
  { feature, resource }: RequestSource,
): Promise<T | null> {
  function unavailable(reason: string, status?: number) {
    console.warn(`[${feature}-api]`, { resource, reason, status });
    return null;
  }

  if (!base) return null;

  const signal = AbortSignal.timeout(5000);
  let response: Response;
  try {
    response = await fetch(new URL(path, base), {
      headers: { "Accept-Language": "ar" },
      cache: "no-store",
      signal,
    });
  } catch {
    return unavailable(signal.aborted ? "timeout" : "network");
  }

  if (!response.ok) return unavailable("http-status", response.status);

  let payload: unknown;
  try {
    payload = await response.json();
  } catch (error) {
    if (signal.aborted) return unavailable("timeout", response.status);

    const reason = error instanceof SyntaxError ? "invalid-json" : "body-read";
    return unavailable(reason, response.status);
  }

  const result = z.object({ data: schema }).safeParse(payload);
  return result.success
    ? result.data.data
    : unavailable("invalid-schema", response.status);
}
