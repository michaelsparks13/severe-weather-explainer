import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { StormAct } from "./StormAct";
import { DataReadout } from "./DataReadout";
import { HeroMedia } from "./HeroMedia";

describe("StormAct", () => {
  it("renders kicker, heading, and children", () => {
    render(
      <StormAct id="act-1" numeral="I" title="The Setup" kicker="Days before">
        <p>Content body</p>
      </StormAct>,
    );
    expect(screen.getByText(/The Setup/)).toBeInTheDocument();
    expect(screen.getByText(/Days before/)).toBeInTheDocument();
    expect(screen.getByText(/Content body/)).toBeInTheDocument();
  });

  it("sets an id for deep linking", () => {
    const { container } = render(
      <StormAct id="act-3" numeral="III" title="Storm Initiation" kicker="Afternoon">
        <p>x</p>
      </StormAct>,
    );
    expect(container.querySelector("#act-3")).not.toBeNull();
  });
});

describe("DataReadout", () => {
  it("renders labeled rows", () => {
    render(
      <DataReadout
        rows={[
          { label: "Temperature", value: "108 °F" },
          { label: "Dewpoint", value: "58 °F" },
        ]}
      />,
    );
    expect(screen.getByText(/108 °F/)).toBeInTheDocument();
    expect(screen.getByText(/Dewpoint/)).toBeInTheDocument();
  });
});

describe("HeroMedia", () => {
  it("renders an image with alt text", () => {
    render(
      <HeroMedia
        src="/media/test.jpg"
        alt="Example satellite image"
        caption="NASA Worldview · MODIS"
      />,
    );
    expect(screen.getByAltText(/satellite image/i)).toBeInTheDocument();
    expect(screen.getByText(/MODIS/)).toBeInTheDocument();
  });
});
