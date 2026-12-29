import { fetchPokemonDetail } from "@api/pokemon";
import type { PokemonDetail } from "@models/pokemon";
import { useEffect, useState } from "react";

interface UsePokemonDetailResult {
  detail: PokemonDetail | null;
  loading: boolean;
  error: string | null;
}

export const usePokemonDetail = (id: number | null): UsePokemonDetailResult => {
  const [cache, setCache] = useState<Partial<Record<number, PokemonDetail>>>({});
  const [error, setError] = useState<string | null>(null);
  const [prevId, setPrevId] = useState(id);

  if (id !== prevId) {
    setPrevId(id);
    setError(null);
  }

  const detail = id === null ? null : (cache[id] ?? null);
  const isCached = detail !== null;

  useEffect(() => {
    if (id === null || isCached) return undefined;

    let cancelled = false;

    const load = async () => {
      try {
        const data = await fetchPokemonDetail(id);
        if (!cancelled) {
          setCache((prev) => ({ ...prev, [id]: data }));
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to fetch Pokemon detail");
        }
      }
    };

    void load();

    return () => {
      cancelled = true;
    };
  }, [id, isCached]);

  return {
    detail,
    loading: id !== null && !isCached && error === null,
    error,
  };
};
