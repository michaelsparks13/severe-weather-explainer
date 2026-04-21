import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ClausiusClapeyronChart } from "./ClausiusClapeyronChart";

describe("ClausiusClapeyronChart", () => {
  it("renders chart SVG and marker readout", () => {
    render(<ClausiusClapeyronChart />);
    expect(screen.getByRole("img", { name: /saturation vapor pressure/i })).toBeInTheDocument();
  });

  it("updates readout when temperature slider changes", () => {
    render(<ClausiusClapeyronChart />);
    const slider = screen.getByLabelText(/temperature/i);
    fireEvent.change(slider, { target: { value: "30" } });
    const readout = screen.getByTestId("es-readout").textContent ?? "";
    const m = readout.match(/([\d.]+)/);
    expect(m).not.toBeNull();
    expect(parseFloat(m![1])).toBeGreaterThan(40);
  });
});
