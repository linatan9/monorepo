import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { HoverCard, HoverCardTrigger, HoverCardContent } from "./hover-card";

describe("HoverCard", () => {
  const renderHoverCard = (props?: { defaultOpen?: boolean }) => {
    return render(
      <HoverCard defaultOpen={props?.defaultOpen} openDelay={0} closeDelay={0}>
        <HoverCardTrigger>Hover me</HoverCardTrigger>
        <HoverCardContent>Card content</HoverCardContent>
      </HoverCard>,
    );
  };

  it("renders the trigger", () => {
    renderHoverCard();
    expect(screen.getByText("Hover me")).toBeInTheDocument();
  });

  it("content is hidden by default", () => {
    renderHoverCard();
    expect(screen.queryByText("Card content")).not.toBeInTheDocument();
  });

  it("shows content when defaultOpen is true", () => {
    renderHoverCard({ defaultOpen: true });
    expect(screen.getByText("Card content")).toBeInTheDocument();
  });

  it("merges className on HoverCardContent", () => {
    render(
      <HoverCard defaultOpen>
        <HoverCardTrigger>Trigger</HoverCardTrigger>
        <HoverCardContent className="custom-hovercard">
          Content
        </HoverCardContent>
      </HoverCard>,
    );
    expect(screen.getByText("Content")).toHaveClass("custom-hovercard");
  });

  it("renders children inside content", () => {
    render(
      <HoverCard defaultOpen>
        <HoverCardTrigger>Trigger</HoverCardTrigger>
        <HoverCardContent>
          <span data-testid="inner">Inner content</span>
        </HoverCardContent>
      </HoverCard>,
    );
    expect(screen.getByTestId("inner")).toBeInTheDocument();
  });
});
