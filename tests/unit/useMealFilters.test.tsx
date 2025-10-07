import { renderHook, act } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useMealFilters } from "@/hooks/useMealFilters";

describe("useMealFilters", () => {
  it("toggles filters on and off", () => {
    const { result } = renderHook(() => useMealFilters());

    act(() => {
      result.current.toggleFilter("main");
    });

    expect(result.current.isActive("main")).toBe(true);

    act(() => {
      result.current.toggleFilter("main");
    });

    expect(result.current.isActive("main")).toBe(false);
  });

  it("resets filters", () => {
    const { result } = renderHook(() => useMealFilters());

    act(() => {
      result.current.toggleFilter("dessert");
      result.current.resetFilters();
    });

    expect(result.current.activeFilters).toEqual([]);
  });
});
