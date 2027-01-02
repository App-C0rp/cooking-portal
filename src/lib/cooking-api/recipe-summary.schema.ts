import { z } from "zod";

// Validate only the documented fields the public card and Home video consume. Unused fields remain on the API.
const recipeSummarySchema = z.object({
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

export type RecipeSummary = z.infer<typeof recipeSummarySchema>;
export const recipeSummaryListSchema = z.array(recipeSummarySchema);
