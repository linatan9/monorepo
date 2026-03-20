import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { Label } from "./label";

describe("Label", () => {
  it("renders with text content", () => {
    render(<Label>Username</Label>);
    expect(screen.getByText("Username")).toBeInTheDocument();
  });

  it("renders as a label element", () => {
    render(<Label data-testid="label-el">Name</Label>);
    expect(screen.getByTestId("label-el").tagName).toBe("LABEL");
  });

  it("links to an input via htmlFor", () => {
    render(
      <>
        <Label htmlFor="my-input">Email</Label>
        <input id="my-input" aria-label="email-input" />
      </>,
    );
    const label = screen.getByText("Email");
    expect(label).toHaveAttribute("for", "my-input");
  });

  it("merges custom className", () => {
    render(<Label className="custom-label">Styled</Label>);
    expect(screen.getByText("Styled")).toHaveClass("custom-label");
  });

  it("forwards ref to the label element", () => {
    const ref = createRef<HTMLLabelElement>();
    render(<Label ref={ref}>Ref Label</Label>);
    expect(ref.current).toBeInstanceOf(HTMLLabelElement);
  });

  it("spreads additional props", () => {
    render(
      <Label data-testid="test-label" id="label-id">
        Props
      </Label>,
    );
    expect(screen.getByTestId("test-label")).toHaveAttribute("id", "label-id");
  });
});
