import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "./collapsible";

describe("Collapsible", () => {
  const renderCollapsible = (props?: { defaultOpen?: boolean }) => {
    return render(
      <Collapsible defaultOpen={props?.defaultOpen}>
        <CollapsibleTrigger>Toggle</CollapsibleTrigger>
        <CollapsibleContent>Hidden content</CollapsibleContent>
      </Collapsible>,
    );
  };

  it("renders the trigger", () => {
    renderCollapsible();
    expect(screen.getByText("Toggle")).toBeInTheDocument();
  });

  it("content is hidden by default", () => {
    renderCollapsible();
    expect(screen.queryByText("Hidden content")).not.toBeInTheDocument();
  });

  it("shows content when defaultOpen is true", () => {
    renderCollapsible({ defaultOpen: true });
    expect(screen.getByText("Hidden content")).toBeInTheDocument();
  });

  it("clicking trigger shows content", async () => {
    const user = userEvent.setup();
    renderCollapsible();
    await user.click(screen.getByText("Toggle"));
    expect(screen.getByText("Hidden content")).toBeInTheDocument();
  });

  it("clicking trigger again hides content", async () => {
    const user = userEvent.setup();
    renderCollapsible();
    const trigger = screen.getByText("Toggle");
    await user.click(trigger);
    expect(screen.getByText("Hidden content")).toBeInTheDocument();
    await user.click(trigger);
    expect(screen.queryByText("Hidden content")).not.toBeInTheDocument();
  });

  it("trigger has correct data-state attribute", async () => {
    const user = userEvent.setup();
    renderCollapsible();
    const trigger = screen.getByRole("button");
    expect(trigger).toHaveAttribute("data-state", "closed");
    await user.click(trigger);
    expect(trigger).toHaveAttribute("data-state", "open");
  });
});
