import { describe, it, expect } from "vitest";
import { renderHook } from "@testing-library/react";
import { useScrollStage } from "./useScrollStage";

describe("useScrollStage", () => {
  it("returns initial stage 0 and progress 0 before any scroll", () => {
    const { result } = renderHook(() =>
      useScrollStage({ stages: 4, totalHeight: 0 }),
    );
    expect(result.current.stage).toBe(0);
    expect(result.current.progress).toBe(0);
  });

  it("clamps stage to [0, stages - 1]", () => {
    const { result } = renderHook(() =>
      useScrollStage({ stages: 3, totalHeight: 0 }),
    );
    expect(result.current.stage).toBeGreaterThanOrEqual(0);
    expect(result.current.stage).toBeLessThan(3);
  });
});
