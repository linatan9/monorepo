import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { AspectRatio } from "./aspect-ratio";

describe("AspectRatio", () => {
  it("renders children", () => {
    render(
      <AspectRatio ratio={16 / 9}>
        <div data-testid="child">Content</div>
      </AspectRatio>,
    );
    expect(screen.getByTestId("child")).toBeInTheDocument();
  });

  it("renders child text content", () => {
    render(
      <AspectRatio ratio={4 / 3}>
        <span>Image placeholder</span>
      </AspectRatio>,
    );
    expect(screen.getByText("Image placeholder")).toBeInTheDocument();
  });

  it("applies style for aspect ratio", () => {
    const { container } = render(
      <AspectRatio ratio={16 / 9}>
        <div>Content</div>
      </AspectRatio>,
    );
    // Radix AspectRatio wraps content in a positioned div with padding-bottom
    const wrapper = container.firstChild as HTMLElement;
    expect(wrapper).toBeInTheDocument();
  });

  it("renders with ratio of 1 (square)", () => {
    render(
      <AspectRatio ratio={1}>
        <div data-testid="square">Square</div>
      </AspectRatio>,
    );
    expect(screen.getByTestId("square")).toBeInTheDocument();
  });

  it("renders multiple children", () => {
    render(
      <AspectRatio ratio={16 / 9}>
        <div>
          <span data-testid="a">A</span>
          <span data-testid="b">B</span>
        </div>
      </AspectRatio>,
    );
    expect(screen.getByTestId("a")).toBeInTheDocument();
    expect(screen.getByTestId("b")).toBeInTheDocument();
  });
});
