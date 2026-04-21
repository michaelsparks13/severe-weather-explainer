import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SupercellAnatomy } from "./SupercellAnatomy";

describe("SupercellAnatomy", () => {
  it("renders a feature-selection button for each labeled structure", () => {
    render(<SupercellAnatomy />);
    for (const label of ["Updraft", "RFD", "FFD", "Wall cloud", "Mesocyclone", "Anvil"]) {
      expect(screen.getByRole("button", { name: new RegExp(label, "i") })).toBeInTheDocument();
    }
  });

  it("exposes the SVG as an accessible figure", () => {
    render(<SupercellAnatomy />);
    expect(screen.getByRole("img", { name: /supercell/i })).toBeInTheDocument();
  });
});
