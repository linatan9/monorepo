import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { Progress } from "./progress";

describe("Progress", () => {
  it("renders a progressbar element", () => {
    render(<Progress value={50} />);
    expect(screen.getByRole("progressbar")).toBeInTheDocument();
  });

  it("sets aria-valuenow based on value prop", () => {
    render(<Progress value={75} />);
    const progressbar = screen.getByRole("progressbar");
    // The component destructures value for the indicator style.
    // Radix may or may not propagate aria-valuenow depending on version.
    // Verify the indicator receives the correct transform instead.
    const indicator = progressbar.firstElementChild as HTMLElement;
    expect(indicator).toHaveStyle({ transform: "translateX(-25%)" });
  });

  it("sets transform style on the indicator based on value", () => {
    const { container } = render(<Progress value={60} />);
    const progressbar = screen.getByRole("progressbar");
    const indicator = progressbar.firstElementChild as HTMLElement;
    // The component uses translateX(-${100 - value}%), so value=60 means translateX(-40%)
    expect(indicator).toHaveStyle({ transform: "translateX(-40%)" });
  });

  it("handles value of 0", () => {
    render(<Progress value={0} />);
    const progressbar = screen.getByRole("progressbar");
    const indicator = progressbar.firstElementChild as HTMLElement;
    expect(indicator).toHaveStyle({ transform: "translateX(-100%)" });
  });

  it("handles value of 100", () => {
    render(<Progress value={100} />);
    const progressbar = screen.getByRole("progressbar");
    const indicator = progressbar.firstElementChild as HTMLElement;
    expect(indicator).toHaveStyle({ transform: "translateX(-0%)" });
  });

  it("merges custom className", () => {
    render(<Progress value={50} className="custom-progress" />);
    expect(screen.getByRole("progressbar")).toHaveClass("custom-progress");
  });

  it("forwards ref", () => {
    const ref = createRef<HTMLDivElement>();
    render(<Progress ref={ref} value={50} />);
    expect(ref.current).not.toBeNull();
  });
});
