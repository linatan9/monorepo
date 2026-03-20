import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { RadioGroup, RadioGroupItem } from "./radio-group";

describe("RadioGroup", () => {
  it("renders a group with role='radiogroup'", () => {
    render(
      <RadioGroup>
        <RadioGroupItem value="a" />
      </RadioGroup>,
    );
    expect(screen.getByRole("radiogroup")).toBeInTheDocument();
  });

  it("renders items with role='radio'", () => {
    render(
      <RadioGroup>
        <RadioGroupItem value="a" />
        <RadioGroupItem value="b" />
      </RadioGroup>,
    );
    const radios = screen.getAllByRole("radio");
    expect(radios).toHaveLength(2);
  });

  it("selects a radio item on click", async () => {
    const user = userEvent.setup();
    render(
      <RadioGroup>
        <RadioGroupItem value="a" />
        <RadioGroupItem value="b" />
      </RadioGroup>,
    );
    const radios = screen.getAllByRole("radio");
    await user.click(radios[0]);
    expect(radios[0]).toHaveAttribute("data-state", "checked");
    expect(radios[1]).toHaveAttribute("data-state", "unchecked");
  });

  it("switches selection when another item is clicked", async () => {
    const user = userEvent.setup();
    render(
      <RadioGroup>
        <RadioGroupItem value="a" />
        <RadioGroupItem value="b" />
      </RadioGroup>,
    );
    const radios = screen.getAllByRole("radio");
    await user.click(radios[0]);
    await user.click(radios[1]);
    expect(radios[0]).toHaveAttribute("data-state", "unchecked");
    expect(radios[1]).toHaveAttribute("data-state", "checked");
  });

  it("merges custom className on RadioGroup", () => {
    render(
      <RadioGroup className="custom-group">
        <RadioGroupItem value="a" />
      </RadioGroup>,
    );
    expect(screen.getByRole("radiogroup")).toHaveClass("custom-group");
  });

  it("merges custom className on RadioGroupItem", () => {
    render(
      <RadioGroup>
        <RadioGroupItem value="a" className="custom-item" />
      </RadioGroup>,
    );
    expect(screen.getByRole("radio")).toHaveClass("custom-item");
  });

  it("respects defaultValue", () => {
    render(
      <RadioGroup defaultValue="b">
        <RadioGroupItem value="a" />
        <RadioGroupItem value="b" />
      </RadioGroup>,
    );
    const radios = screen.getAllByRole("radio");
    expect(radios[0]).toHaveAttribute("data-state", "unchecked");
    expect(radios[1]).toHaveAttribute("data-state", "checked");
  });
});
