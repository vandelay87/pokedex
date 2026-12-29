import { fetchPokemonList } from "@api/pokemon";
import type { PokemonSummary } from "@models/pokemon";
import { useCallback, useEffect, useState } from "react";

interface UsePokemonListResult {
  pokemon: PokemonSummary[];
  loading: boolean;
  error: string | null;
  retry: () => void;
}

interface ListOutcome {
  attempt: number;
  pokemon: PokemonSummary[];
  error: string | null;
}

export const usePokemonList = (): UsePokemonListResult => {
  const [attempt, setAttempt] = useState(0);
  const [outcome, setOutcome] = useState<ListOutcome | null>(null);
  const settled = outcome?.attempt === attempt ? outcome : null;

  useEffect(() => {
    let cancelled = false;

    const load = async (): Promise<ListOutcome> => {
      try {
        const data = await fetchPokemonList();
        return { attempt, pokemon: [...data.pokemon].sort((a, b) => a.id - b.id), error: null };
      } catch (err) {
        const error = err instanceof Error ? err.message : "Failed to fetch Pokemon list";
        return { attempt, pokemon: [], error };
      }
    };

    void load().then((result) => {
      if (!cancelled) setOutcome(result);
    });

    return () => {
      cancelled = true;
    };
  }, [attempt]);

  const retry = useCallback(() => {
    setAttempt((prev) => prev + 1);
  }, []);

  return {
    pokemon: outcome?.pokemon ?? [],
    loading: settled === null,
    error: settled?.error ?? null,
    retry,
  };
};
