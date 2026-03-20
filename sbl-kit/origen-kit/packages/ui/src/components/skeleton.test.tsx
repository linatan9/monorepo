import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { Skeleton } from "./skeleton";

describe("Skeleton", () => {
  it("renders a div element", () => {
    render(<Skeleton data-testid="skeleton" />);
    const el = screen.getByTestId("skeleton");
    expect(el).toBeInTheDocument();
    expect(el.tagName).toBe("DIV");
  });

  it("merges custom className", () => {
    render(<Skeleton className="h-20 w-20" data-testid="skeleton" />);
    const el = screen.getByTestId("skeleton");
    expect(el).toHaveClass("w-20");
    expect(el).toHaveClass("h-20");
  });

  it("forwards ref to the div element", () => {
    const ref = createRef<HTMLDivElement>();
    render(<Skeleton ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });

  it("spreads additional HTML attributes", () => {
    render(<Skeleton data-testid="skeleton" id="sk-1" aria-hidden="true" />);
    const el = screen.getByTestId("skeleton");
    expect(el).toHaveAttribute("id", "sk-1");
    expect(el).toHaveAttribute("aria-hidden", "true");
  });

  it("has the animate-pulse class by default", () => {
    render(<Skeleton data-testid="skeleton" />);
    expect(screen.getByTestId("skeleton")).toHaveClass("animate-pulse");
  });

  it("renders children when provided", () => {
    render(
      <Skeleton data-testid="skeleton">
        <span>Loading</span>
      </Skeleton>,
    );
    expect(screen.getByText("Loading")).toBeInTheDocument();
  });
});
