import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { Badge } from "./badge";

describe("Badge", () => {
  it("renders with text content", () => {
    render(<Badge>Status</Badge>);
    expect(screen.getByText("Status")).toBeInTheDocument();
  });

  it("renders the default variant", () => {
    render(<Badge>Default</Badge>);
    expect(screen.getByText("Default")).toBeInTheDocument();
  });

  it("renders the secondary variant", () => {
    render(<Badge variant="secondary">Secondary</Badge>);
    expect(screen.getByText("Secondary")).toBeInTheDocument();
  });

  it("renders the destructive variant", () => {
    render(<Badge variant="destructive">Error</Badge>);
    expect(screen.getByText("Error")).toBeInTheDocument();
  });

  it("renders the outline variant", () => {
    render(<Badge variant="outline">Outline</Badge>);
    expect(screen.getByText("Outline")).toBeInTheDocument();
  });

  it("merges custom className", () => {
    render(<Badge className="my-class">Styled</Badge>);
    expect(screen.getByText("Styled")).toHaveClass("my-class");
  });

  it("forwards ref to the div element", () => {
    const ref = createRef<HTMLDivElement>();
    render(<Badge ref={ref}>Ref</Badge>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  it("spreads additional HTML attributes", () => {
    render(
      <Badge data-testid="badge-test" id="my-badge">
        Attrs
      </Badge>,
    );
    const badge = screen.getByTestId("badge-test");
    expect(badge).toHaveAttribute("id", "my-badge");
  });

  it("renders as a div element", () => {
    render(<Badge data-testid="badge-el">Tag</Badge>);
    expect(screen.getByTestId("badge-el").tagName).toBe("DIV");
  });
});
