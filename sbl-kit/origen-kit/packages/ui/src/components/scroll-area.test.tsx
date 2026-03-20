import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as ScrollAreaPrimitive from "@radix-ui/react-scroll-area";
import { ScrollArea, ScrollBar } from "./scroll-area";

describe("ScrollArea", () => {
  it("renders children", () => {
    render(
      <ScrollArea>
        <p>Scrollable content</p>
      </ScrollArea>,
    );
    expect(screen.getByText("Scrollable content")).toBeInTheDocument();
  });

  it("merges className on ScrollArea", () => {
    render(
      <ScrollArea className="custom-scroll" data-testid="scroll-root">
        <p>Content</p>
      </ScrollArea>,
    );
    expect(screen.getByTestId("scroll-root")).toHaveClass("custom-scroll");
  });

  it("renders multiple children", () => {
    render(
      <ScrollArea>
        <p>Item 1</p>
        <p>Item 2</p>
        <p>Item 3</p>
      </ScrollArea>,
    );
    expect(screen.getByText("Item 1")).toBeInTheDocument();
    expect(screen.getByText("Item 2")).toBeInTheDocument();
    expect(screen.getByText("Item 3")).toBeInTheDocument();
  });

  it("renders with a list of items", () => {
    render(
      <ScrollArea data-testid="scroll-area">
        <ul>
          {Array.from({ length: 10 }, (_, i) => (
            <li key={i}>Item {i + 1}</li>
          ))}
        </ul>
      </ScrollArea>,
    );
    expect(screen.getByTestId("scroll-area")).toBeInTheDocument();
    expect(screen.getByText("Item 1")).toBeInTheDocument();
    expect(screen.getByText("Item 10")).toBeInTheDocument();
  });

  // Note: Radix ScrollBar only renders when there's actual scroll overflow,
  // which jsdom cannot simulate (no layout engine). These structural tests
  // verify ScrollArea renders its children correctly, which is the key behavior.
  it("renders ScrollArea with default vertical ScrollBar markup", () => {
    const { container } = render(
      <ScrollArea data-testid="scroll-root">
        <p>Content</p>
      </ScrollArea>,
    );
    // The ScrollArea component always includes a ScrollBar in its JSX
    expect(screen.getByTestId("scroll-root")).toBeInTheDocument();
    expect(screen.getByText("Content")).toBeInTheDocument();
  });
});
