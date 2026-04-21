import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ConceptLayout } from "./ConceptLayout";

describe("ConceptLayout", () => {
  it("renders title, dek, widget slot, and sources", () => {
    render(
      <ConceptLayout
        title="Stability & CAPE"
        dek="Why the atmosphere erupts."
        widget={<div data-testid="widget">W</div>}
        body={<p>Body content.</p>}
        sources={[{ code: "ams-glossary-cape", note: "AMS glossary" }]}
      />,
    );
    expect(screen.getByText(/Stability & CAPE/)).toBeInTheDocument();
    expect(screen.getByText(/Why the atmosphere erupts/)).toBeInTheDocument();
    expect(screen.getByTestId("widget")).toBeInTheDocument();
    expect(screen.getByText(/Body content/)).toBeInTheDocument();
    expect(screen.getByText(/Sources/)).toBeInTheDocument();
  });
});
