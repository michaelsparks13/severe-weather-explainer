import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SkewTDiagram } from "./SkewTDiagram";
import sounding from "@/content/soundings/ksgf-2011-05-22-12z.json";

describe("SkewTDiagram", () => {
  it("renders station name, time, and CAPE readout", () => {
    render(<SkewTDiagram sounding={sounding as any} />);
    expect(screen.getByText(/KSGF/)).toBeInTheDocument();
    expect(screen.getByText(/J\/kg/)).toBeInTheDocument();
  });
});
