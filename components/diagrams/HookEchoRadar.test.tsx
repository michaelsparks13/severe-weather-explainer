import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { HookEchoRadar } from "./HookEchoRadar";

const MANIFEST = {
  frames: [
    { time: "2011-05-22T20:30:00Z", file: "2030Z.png" },
    { time: "2011-05-22T20:45:00Z", file: "2045Z.png" },
    { time: "2011-05-22T21:00:00Z", file: "2100Z.png" },
  ],
};

describe("HookEchoRadar", () => {
  it("renders a play/pause control", () => {
    render(<HookEchoRadar manifest={MANIFEST} basePath="/data/joplin/radar" />);
    expect(screen.getByRole("button", { name: /play/i })).toBeInTheDocument();
  });

  it("renders the initial frame image", () => {
    render(<HookEchoRadar manifest={MANIFEST} basePath="/data/joplin/radar" />);
    const img = screen.getByRole("img", { name: /radar/i }) as HTMLImageElement;
    expect(img.src).toContain("2030Z.png");
  });

  it("shows empty-state when manifest has no frames", () => {
    render(<HookEchoRadar manifest={{ frames: [] }} basePath="/data/joplin/radar" />);
    expect(screen.getByText(/radar archive unavailable/i)).toBeInTheDocument();
  });
});
