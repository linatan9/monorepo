import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToggleGroup, ToggleGroupItem } from "./toggle-group";

describe("ToggleGroup", () => {
  it("renders group with items", () => {
    render(
      <ToggleGroup type="single">
        <ToggleGroupItem value="a">A</ToggleGroupItem>
        <ToggleGroupItem value="b">B</ToggleGroupItem>
        <ToggleGroupItem value="c">C</ToggleGroupItem>
      </ToggleGroup>,
    );
    expect(screen.getByText("A")).toBeInTheDocument();
    expect(screen.getByText("B")).toBeInTheDocument();
    expect(screen.getByText("C")).toBeInTheDocument();
  });

  it("items render as buttons", () => {
    render(
      <ToggleGroup type="single">
        <ToggleGroupItem value="a">A</ToggleGroupItem>
        <ToggleGroupItem value="b">B</ToggleGroupItem>
      </ToggleGroup>,
    );
    const buttons = screen.getAllByRole("radio");
    expect(buttons).toHaveLength(2);
  });

  it("single type allows selecting one item", async () => {
    const user = userEvent.setup();
    render(
      <ToggleGroup type="single">
        <ToggleGroupItem value="a">A</ToggleGroupItem>
        <ToggleGroupItem value="b">B</ToggleGroupItem>
      </ToggleGroup>,
    );
    await user.click(screen.getByText("A"));
    expect(screen.getByText("A").closest("[data-state]")).toHaveAttribute(
      "data-state",
      "on",
    );
    await user.click(screen.getByText("B"));
    expect(screen.getByText("A").closest("[data-state]")).toHaveAttribute(
      "data-state",
      "off",
    );
    expect(screen.getByText("B").closest("[data-state]")).toHaveAttribute(
      "data-state",
      "on",
    );
  });

  it("multiple type allows selecting multiple items", async () => {
    const user = userEvent.setup();
    render(
      <ToggleGroup type="multiple">
        <ToggleGroupItem value="a">A</ToggleGroupItem>
        <ToggleGroupItem value="b">B</ToggleGroupItem>
      </ToggleGroup>,
    );
    await user.click(screen.getByText("A"));
    await user.click(screen.getByText("B"));
    expect(screen.getByText("A").closest("[data-state]")).toHaveAttribute(
      "data-state",
      "on",
    );
    expect(screen.getByText("B").closest("[data-state]")).toHaveAttribute(
      "data-state",
      "on",
    );
  });

  it("merges className on ToggleGroup", () => {
    render(
      <ToggleGroup type="single" className="custom-group">
        <ToggleGroupItem value="a">A</ToggleGroupItem>
      </ToggleGroup>,
    );
    const group = screen.getByRole("group");
    expect(group).toHaveClass("custom-group");
  });

  it("merges className on ToggleGroupItem", () => {
    render(
      <ToggleGroup type="multiple">
        <ToggleGroupItem value="a" className="custom-item">
          A
        </ToggleGroupItem>
      </ToggleGroup>,
    );
    const item = screen.getByRole("button");
    expect(item).toHaveClass("custom-item");
  });
});
