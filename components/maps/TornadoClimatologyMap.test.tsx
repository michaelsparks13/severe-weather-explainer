import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { TornadoClimatologyMap } from "./TornadoClimatologyMap";

vi.mock("maplibre-gl", () => ({
  default: {
    Map: vi.fn().mockImplementation(function () {
      return {
        on: vi.fn(),
        addSource: vi.fn(),
        addLayer: vi.fn(),
        setFilter: vi.fn(),
        remove: vi.fn(),
        isStyleLoaded: vi.fn().mockReturnValue(false),
        getLayer: vi.fn(),
      };
    }),
  },
}));

describe("TornadoClimatologyMap", () => {
  it("renders the map container and month-filter control", () => {
    const { container } = render(<TornadoClimatologyMap />);
    expect(container.querySelector("[data-tornado-climatology-map]")).not.toBeNull();
    expect(screen.getByLabelText(/month/i)).toBeInTheDocument();
  });
});
