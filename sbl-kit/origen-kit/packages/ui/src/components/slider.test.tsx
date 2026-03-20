import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { Slider } from "./slider";

describe("Slider", () => {
  it("renders as a slider role", () => {
    render(<Slider defaultValue={[50]} />);
    expect(screen.getByRole("slider")).toBeInTheDocument();
  });

  it("sets aria-valuenow based on defaultValue", () => {
    render(<Slider defaultValue={[25]} />);
    expect(screen.getByRole("slider")).toHaveAttribute("aria-valuenow", "25");
  });

  it("merges custom className", () => {
    const { container } = render(
      <Slider defaultValue={[50]} className="custom-slider" />,
    );
    // The className is applied to the root span element
    const root = container.firstChild as HTMLElement;
    expect(root).toHaveClass("custom-slider");
  });

  it("forwards ref", () => {
    const ref = createRef<HTMLSpanElement>();
    render(<Slider ref={ref} defaultValue={[50]} />);
    expect(ref.current).not.toBeNull();
  });

  it("supports disabled prop", () => {
    render(<Slider defaultValue={[50]} disabled />);
    // Radix Slider sets data-disabled on the thumb, not aria-disabled
    const slider = screen.getByRole("slider");
    expect(slider).toHaveAttribute("data-disabled");
  });

  it("defaults to min=0 and max=100", () => {
    render(<Slider defaultValue={[50]} />);
    const slider = screen.getByRole("slider");
    expect(slider).toHaveAttribute("aria-valuemin", "0");
    expect(slider).toHaveAttribute("aria-valuemax", "100");
  });

  it("accepts custom min and max", () => {
    render(<Slider defaultValue={[5]} min={0} max={10} />);
    const slider = screen.getByRole("slider");
    expect(slider).toHaveAttribute("aria-valuemin", "0");
    expect(slider).toHaveAttribute("aria-valuemax", "10");
    expect(slider).toHaveAttribute("aria-valuenow", "5");
  });
});
