import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "./accordion";

describe("Accordion", () => {
  const renderAccordion = (props?: { type?: "single" | "multiple" }) => {
    return render(
      <Accordion type={props?.type ?? "single"} collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger>Section 1</AccordionTrigger>
          <AccordionContent>Content 1</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Section 2</AccordionTrigger>
          <AccordionContent>Content 2</AccordionContent>
        </AccordionItem>
      </Accordion>,
    );
  };

  it("renders accordion items with triggers", () => {
    renderAccordion();
    expect(screen.getByText("Section 1")).toBeInTheDocument();
    expect(screen.getByText("Section 2")).toBeInTheDocument();
  });

  it("content is hidden by default", () => {
    renderAccordion();
    const triggers = screen.getAllByRole("button");
    expect(triggers[0]).toHaveAttribute("data-state", "closed");
    expect(triggers[1]).toHaveAttribute("data-state", "closed");
  });

  it("clicking trigger shows content", async () => {
    const user = userEvent.setup();
    renderAccordion();
    const trigger = screen.getByText("Section 1");
    await user.click(trigger);
    expect(screen.getByText("Content 1")).toBeVisible();
  });

  it("clicking an open trigger collapses content", async () => {
    const user = userEvent.setup();
    renderAccordion();
    const trigger = screen.getByText("Section 1");
    await user.click(trigger);
    expect(screen.getByText("Content 1")).toBeVisible();
    await user.click(trigger);
    const button = trigger.closest("button");
    expect(button).toHaveAttribute("data-state", "closed");
  });

  it("single type allows only one item open at a time", async () => {
    const user = userEvent.setup();
    renderAccordion({ type: "single" });
    await user.click(screen.getByText("Section 1"));
    await user.click(screen.getByText("Section 2"));
    const triggers = screen.getAllByRole("button");
    expect(triggers[0]).toHaveAttribute("data-state", "closed");
    expect(triggers[1]).toHaveAttribute("data-state", "open");
  });

  it("merges className on AccordionItem", () => {
    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1" className="custom-item">
          <AccordionTrigger>Trigger</AccordionTrigger>
          <AccordionContent>Content</AccordionContent>
        </AccordionItem>
      </Accordion>,
    );
    // The Trigger button has data-state, and its parent is the Header (h3).
    // The AccordionItem (div with data-state and custom-item) is the grandparent of the button.
    const trigger = screen.getByText("Trigger").closest("button")!;
    const header = trigger.parentElement!; // h3 AccordionHeader
    const item = header.parentElement!; // div AccordionItem
    expect(item).toHaveClass("custom-item");
  });

  it("merges className on AccordionTrigger", () => {
    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger className="custom-trigger">
            Trigger
          </AccordionTrigger>
          <AccordionContent>Content</AccordionContent>
        </AccordionItem>
      </Accordion>,
    );
    const trigger = screen.getByRole("button");
    expect(trigger).toHaveClass("custom-trigger");
  });

  it("merges className on AccordionContent inner div", async () => {
    const user = userEvent.setup();
    render(
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger>Trigger</AccordionTrigger>
          <AccordionContent className="custom-content">
            Content
          </AccordionContent>
        </AccordionItem>
      </Accordion>,
    );
    await user.click(screen.getByText("Trigger"));
    // AccordionContent renders: <Content><div className="pb-4 pt-0 custom-content">Content</div></Content>
    // getByText("Content") returns the inner div (the element containing the text directly).
    // The custom-content class is on that inner div itself.
    const contentText = screen.getByText("Content");
    expect(contentText).toHaveClass("custom-content");
  });
});
