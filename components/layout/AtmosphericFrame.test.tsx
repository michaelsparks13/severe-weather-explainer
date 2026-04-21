import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { AtmosphericFrame } from "./AtmosphericFrame";

describe("AtmosphericFrame", () => {
  it("renders background and grain layers", () => {
    render(<AtmosphericFrame gradient="#fff1e0" />);
    const bg = document.querySelector(".atmospheric-bg") as HTMLElement;
    const grain = document.querySelector(".atmospheric-grain");
    expect(bg).not.toBeNull();
    expect(grain).not.toBeNull();
    // jsdom normalizes hex → rgb; check the raw attribute to preserve the original value
    expect(bg.getAttribute("style")).toContain("#fff1e0");
  });

  it("accepts a gradient string", () => {
    render(
      <AtmosphericFrame gradient="linear-gradient(180deg, #f2d4b8 0%, #3c1c2a 100%)" />,
    );
    const bg = document.querySelector(".atmospheric-bg") as HTMLElement;
    expect(bg.getAttribute("style")).toContain("linear-gradient");
  });

  it("renders optional glow", () => {
    render(<AtmosphericFrame gradient="#000" glow={{ x: "50%", y: "30%", size: 300, color: "#ffb48a" }} />);
    const glow = document.querySelector(".atmospheric-glow") as HTMLElement;
    expect(glow).not.toBeNull();
    // jsdom normalizes hex → rgb; check the raw attribute
    expect(glow.getAttribute("style")).toContain("#ffb48a");
  });
});
