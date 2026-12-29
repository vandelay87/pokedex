import { renderHook, act } from "@testing-library/react";

import { useMediaQuery } from "./useMediaQuery";

type ChangeListener = (e: Pick<MediaQueryListEvent, "matches">) => void;

describe("useMediaQuery", () => {
  let listeners: ChangeListener[] = [];
  let mockMatches = false;

  beforeEach(() => {
    listeners = [];
    mockMatches = false;

    vi.stubGlobal(
      "matchMedia",
      vi.fn((query: string) => ({
        matches: mockMatches,
        media: query,
        addEventListener: (_: string, handler: ChangeListener) => {
          listeners.push(handler);
        },
        removeEventListener: (_: string, handler: ChangeListener) => {
          listeners = listeners.filter((l) => l !== handler);
        },
      })),
    );
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("returns initial match state", () => {
    mockMatches = true;
    const { result } = renderHook(() => useMediaQuery("(min-width: 768px)"));
    expect(result.current).toBe(true);
  });

  it("returns false when query does not match", () => {
    mockMatches = false;
    const { result } = renderHook(() => useMediaQuery("(min-width: 768px)"));
    expect(result.current).toBe(false);
  });

  it("updates when media query changes", () => {
    mockMatches = false;
    const { result } = renderHook(() => useMediaQuery("(min-width: 768px)"));
    expect(result.current).toBe(false);

    act(() => {
      for (const listener of listeners) {
        listener({ matches: true });
      }
    });

    expect(result.current).toBe(true);
  });

  it("removes listener on unmount", () => {
    const { unmount } = renderHook(() => useMediaQuery("(min-width: 768px)"));
    expect(listeners).toHaveLength(1);
    unmount();
    expect(listeners).toHaveLength(0);
  });
});
