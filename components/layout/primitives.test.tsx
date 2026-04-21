import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Kicker } from "./Kicker";
import { PullQuote } from "./PullQuote";

describe("Kicker", () => {
  it("renders chapter numeral and label", () => {
    render(<Kicker numeral="VII" label="An atmospheric biography" />);
    expect(screen.getByText(/VII/)).toBeInTheDocument();
    expect(screen.getByText(/An atmospheric biography/)).toBeInTheDocument();
  });

  it("uses kicker font class", () => {
    const { container } = render(<Kicker numeral="I" label="Genesis" />);
    expect(container.firstChild).toHaveClass("font-kicker");
  });
});

describe("PullQuote", () => {
  it("renders children and attribution", () => {
    render(
      <PullQuote attribution="Philip et al., 2022">
        Virtually impossible without human-caused climate change.
      </PullQuote>,
    );
    expect(screen.getByText(/Virtually impossible/)).toBeInTheDocument();
    expect(screen.getByText(/Philip et al/)).toBeInTheDocument();
  });
});
