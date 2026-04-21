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
    // jsdom normalizes hex → rgb; #fff1e0 = rgb(255, 241, 224)
    expect(bg.style.background).toBe("rgb(255, 241, 224)");
  });

  it("accepts a gradient string", () => {
    render(
      <AtmosphericFrame gradient="linear-gradient(180deg, #f2d4b8 0%, #3c1c2a 100%)" />,
    );
    const bg = document.querySelector(".atmospheric-bg") as HTMLElement;
    expect(bg.style.background).toContain("linear-gradient");
  });

  it("renders optional glow", () => {
    render(<AtmosphericFrame gradient="#000" glow={{ x: "50%", y: "30%", size: 300, color: "#ffb48a" }} />);
    const glow = document.querySelector(".atmospheric-glow") as HTMLElement;
    expect(glow).not.toBeNull();
    // #ffb48a = rgb(255, 180, 138)
    expect(glow.style.background).toContain("radial-gradient");
    expect(glow.style.background).toContain("rgb(255, 180, 138)");
    expect(glow.style.width).toBe("300px");
  });

  it("omits glow element when glow prop not provided", () => {
    render(<AtmosphericFrame gradient="#000" />);
    expect(document.querySelector(".atmospheric-glow")).toBeNull();
  });

  it("omits grain when grain={false}", () => {
    render(<AtmosphericFrame gradient="#000" grain={false} />);
    expect(document.querySelector(".atmospheric-grain")).toBeNull();
  });
});
