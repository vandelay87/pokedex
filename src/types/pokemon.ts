import { z } from "zod/mini";

export const pokemonSummarySchema = z.object({
  id: z.number(),
  name: z.string(),
  types: z.array(z.string()),
  sprite: z.string(),
});

export const pokemonDetailSchema = z.extend(pokemonSummarySchema, {
  height: z.number(),
  weight: z.number(),
  category: z.string(),
  description: z.string(),
  genderRate: z.number(),
  stats: z.object({
    hp: z.number(),
    attack: z.number(),
    defense: z.number(),
    specialAttack: z.number(),
    specialDefense: z.number(),
    speed: z.number(),
  }),
});

export const pokemonListResponseSchema = z.object({
  pokemon: z.array(pokemonSummarySchema),
  count: z.number(),
  nextToken: z.nullable(z.string()),
});

export type PokemonSummary = z.output<typeof pokemonSummarySchema>;
export type PokemonDetail = z.output<typeof pokemonDetailSchema>;
export type PokemonListResponse = z.output<typeof pokemonListResponseSchema>;
