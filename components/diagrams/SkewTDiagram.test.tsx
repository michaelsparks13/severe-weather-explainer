import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SkewTDiagram } from "./SkewTDiagram";
import type { SoundingLevel } from "@/lib/skew-t-math";
import sounding from "@/content/soundings/ksgf-2011-05-22-12z.json";

type SoundingShape = { station: string; time: string; levels: SoundingLevel[] };

describe("SkewTDiagram", () => {
  it("renders station name, time, and CAPE readout", () => {
    render(<SkewTDiagram sounding={sounding as unknown as SoundingShape} />);
    expect(screen.getByText(/KSGF/)).toBeInTheDocument();
    expect(screen.getByText(/J\/kg/)).toBeInTheDocument();
  });
});
