import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Popover, PopoverTrigger, PopoverContent } from "./popover";

describe("Popover", () => {
  const renderPopover = (props?: { defaultOpen?: boolean }) => {
    return render(
      <Popover defaultOpen={props?.defaultOpen}>
        <PopoverTrigger>Open Popover</PopoverTrigger>
        <PopoverContent>Popover body content</PopoverContent>
      </Popover>,
    );
  };

  it("renders the trigger", () => {
    renderPopover();
    expect(screen.getByText("Open Popover")).toBeInTheDocument();
  });

  it("content is hidden by default", () => {
    renderPopover();
    expect(screen.queryByText("Popover body content")).not.toBeInTheDocument();
  });

  it("shows content on trigger click", async () => {
    const user = userEvent.setup();
    renderPopover();
    await user.click(screen.getByText("Open Popover"));
    expect(screen.getByText("Popover body content")).toBeInTheDocument();
  });

  it("shows content when defaultOpen is true", () => {
    renderPopover({ defaultOpen: true });
    expect(screen.getByText("Popover body content")).toBeInTheDocument();
  });

  it("merges className on PopoverContent", () => {
    render(
      <Popover defaultOpen>
        <PopoverTrigger>Trigger</PopoverTrigger>
        <PopoverContent className="custom-popover">Content</PopoverContent>
      </Popover>,
    );
    expect(screen.getByText("Content")).toHaveClass("custom-popover");
  });

  it("renders children inside content", () => {
    render(
      <Popover defaultOpen>
        <PopoverTrigger>Trigger</PopoverTrigger>
        <PopoverContent>
          <span data-testid="child">Hello</span>
        </PopoverContent>
      </Popover>,
    );
    expect(screen.getByTestId("child")).toBeInTheDocument();
  });
});
