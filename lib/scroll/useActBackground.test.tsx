import { describe, it, expect } from "vitest";
import { renderHook } from "@testing-library/react";
import { useActBackground } from "./useActBackground";

const KEYFRAMES = [
  { id: "act1", gradient: "linear-gradient(180deg, #c8cb8a 0%, #a7b06e 100%)" },
  { id: "act2", gradient: "linear-gradient(180deg, #4a3f6b 0%, #2d2340 100%)" },
  { id: "act3", gradient: "linear-gradient(180deg, #0b0e14 0%, #050608 100%)" },
];

describe("useActBackground", () => {
  it("returns the first keyframe initially", () => {
    const { result } = renderHook(() => useActBackground(KEYFRAMES));
    expect(result.current.gradient).toBe(KEYFRAMES[0].gradient);
    expect(result.current.activeIndex).toBe(0);
  });

  it("returns an identity gradient for a single keyframe", () => {
    const { result } = renderHook(() => useActBackground([KEYFRAMES[0]]));
    expect(result.current.gradient).toBe(KEYFRAMES[0].gradient);
  });
});
