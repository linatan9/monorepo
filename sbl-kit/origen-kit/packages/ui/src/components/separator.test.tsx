import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { Separator } from "./separator";

describe("Separator", () => {
  it("renders a separator element", () => {
    render(<Separator />);
    expect(screen.getByRole("none")).toBeInTheDocument();
  });

  it("renders horizontal by default", () => {
    render(<Separator data-testid="sep" />);
    const sep = screen.getByTestId("sep");
    expect(sep).toHaveAttribute("data-orientation", "horizontal");
  });

  it("renders vertical when orientation is vertical", () => {
    render(<Separator orientation="vertical" data-testid="vsep" />);
    const sep = screen.getByTestId("vsep");
    expect(sep).toHaveAttribute("data-orientation", "vertical");
  });

  it("merges custom className", () => {
    render(<Separator className="custom-sep" data-testid="sep" />);
    expect(screen.getByTestId("sep")).toHaveClass("custom-sep");
  });

  it("is decorative by default (role=none)", () => {
    render(<Separator />);
    expect(screen.getByRole("none")).toBeInTheDocument();
  });

  it("renders with separator role when not decorative", () => {
    render(<Separator decorative={false} />);
    expect(screen.getByRole("separator")).toBeInTheDocument();
  });

  it("forwards ref", () => {
    const ref = createRef<HTMLDivElement>();
    render(<Separator ref={ref} />);
    expect(ref.current).not.toBeNull();
  });
});
