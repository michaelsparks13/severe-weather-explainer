import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ParcelLifter } from "./ParcelLifter";

describe("ParcelLifter", () => {
  it("renders initial state with surface temp and RH inputs", () => {
    render(<ParcelLifter />);
    expect(screen.getByLabelText(/surface temperature/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/relative humidity/i)).toBeInTheDocument();
  });

  it("updates parcel readout when the parcel slider changes", () => {
    render(<ParcelLifter />);
    const slider = screen.getByLabelText(/parcel altitude/i) as HTMLInputElement;
    fireEvent.change(slider, { target: { value: "2000" } });
    expect(screen.getByTestId("parcel-altitude-readout").textContent).toMatch(/2,?000/);
  });
});
