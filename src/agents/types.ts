import { z } from "zod";

export const recipeSuggestionSchema = z.object({
  id: z.string(),
  title: z.string(),
  cuisine: z.string(),
  countryIso: z
    .string()
    .length(2, "country iso code must align with ISO-3166 alpha-2")
    .transform((value) => value.toUpperCase()),
  summary: z.string().max(220),
  history: z.string().max(600).optional(),
  recipeUrl: z.string().url().optional(),
  sources: z.array(z.string().url()).optional(),
  signals: z.array(z.string()).optional()
});

export type RecipeSuggestion = z.infer<typeof recipeSuggestionSchema>;

export interface Agent<TInput, TOutput> {
  readonly name: string;
  readonly description: string;
  run(input: TInput): TOutput;
}
