import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { SourceCite } from "./SourceCite";

describe("SourceCite", () => {
  it("renders a superscript reference", () => {
    render(<SourceCite code="philip2022" />);
    expect(screen.getByRole("link")).toBeInTheDocument();
  });

  it("links to the citation URL", () => {
    render(<SourceCite code="philip2022" />);
    const link = screen.getByRole("link") as HTMLAnchorElement;
    expect(link.href).toContain("esd-13-1689-2022");
  });

  it("shows citation title in aria-label", () => {
    render(<SourceCite code="philip2022" />);
    const link = screen.getByRole("link");
    expect(link.getAttribute("aria-label")).toContain("Philip");
  });
});
