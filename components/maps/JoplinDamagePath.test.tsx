import { describe, it, expect, vi } from "vitest";
import { render } from "@testing-library/react";
import { JoplinDamagePath } from "./JoplinDamagePath";

vi.mock("maplibre-gl", () => ({
  default: {
    Map: vi.fn().mockImplementation(function () {
      return {
        on: vi.fn(),
        addSource: vi.fn(),
        addLayer: vi.fn(),
        remove: vi.fn(),
        fitBounds: vi.fn(),
      };
    }),
  },
}));

describe("JoplinDamagePath", () => {
  it("renders a map container", () => {
    const { container } = render(<JoplinDamagePath />);
    expect(container.querySelector("[data-joplin-damage-map]")).not.toBeNull();
  });
});
