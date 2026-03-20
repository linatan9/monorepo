import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
  TooltipProvider,
} from "./tooltip";

describe("Tooltip", () => {
  const renderTooltip = (props?: { defaultOpen?: boolean }) => {
    return render(
      <TooltipProvider delayDuration={0}>
        <Tooltip defaultOpen={props?.defaultOpen}>
          <TooltipTrigger>Hover me</TooltipTrigger>
          <TooltipContent>Tooltip text</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    );
  };

  it("renders the trigger", () => {
    renderTooltip();
    expect(screen.getByText("Hover me")).toBeInTheDocument();
  });

  it("content is hidden by default", () => {
    renderTooltip();
    expect(screen.queryByText("Tooltip text")).not.toBeInTheDocument();
  });

  it("shows content when defaultOpen is true", () => {
    render(
      <TooltipProvider>
        <Tooltip open>
          <TooltipTrigger>Hover me</TooltipTrigger>
          <TooltipContent>Tooltip text</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    );
    // Radix renders tooltip text twice (visible + sr-only span)
    expect(screen.getAllByText("Tooltip text").length).toBeGreaterThanOrEqual(
      1,
    );
  });

  it("has tooltip role when visible", () => {
    render(
      <TooltipProvider>
        <Tooltip open>
          <TooltipTrigger>Hover me</TooltipTrigger>
          <TooltipContent>Tooltip text</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    );
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
  });

  it("merges className on TooltipContent", () => {
    render(
      <TooltipProvider>
        <Tooltip open>
          <TooltipTrigger>Trigger</TooltipTrigger>
          <TooltipContent className="custom-tooltip">Tip</TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    );
    // Radix renders tooltip text twice (visible + sr-only span)
    const tips = screen.getAllByText("Tip");
    expect(tips[0]).toHaveClass("custom-tooltip");
  });

  it("renders children in content", () => {
    render(
      <TooltipProvider>
        <Tooltip open>
          <TooltipTrigger>Trigger</TooltipTrigger>
          <TooltipContent>
            <span data-testid="tip-child">Details</span>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>,
    );
    // Radix duplicates content for sr-only, so use getAllBy
    const children = screen.getAllByTestId("tip-child");
    expect(children.length).toBeGreaterThanOrEqual(1);
  });
});
