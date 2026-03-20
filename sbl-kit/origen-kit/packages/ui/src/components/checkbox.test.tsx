import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { Checkbox } from "./checkbox";

describe("Checkbox", () => {
  it("renders as a checkbox role", () => {
    render(<Checkbox />);
    expect(screen.getByRole("checkbox")).toBeInTheDocument();
  });

  it("is unchecked by default", () => {
    render(<Checkbox />);
    expect(screen.getByRole("checkbox")).toHaveAttribute(
      "data-state",
      "unchecked",
    );
  });

  it("toggles checked on click", async () => {
    const user = userEvent.setup();
    render(<Checkbox />);
    const cb = screen.getByRole("checkbox");
    expect(cb).toHaveAttribute("data-state", "unchecked");
    await user.click(cb);
    expect(cb).toHaveAttribute("data-state", "checked");
  });

  it("toggles back to unchecked on second click", async () => {
    const user = userEvent.setup();
    render(<Checkbox />);
    const cb = screen.getByRole("checkbox");
    await user.click(cb);
    await user.click(cb);
    expect(cb).toHaveAttribute("data-state", "unchecked");
  });

  it("does not toggle when disabled", async () => {
    const user = userEvent.setup();
    render(<Checkbox disabled />);
    const cb = screen.getByRole("checkbox");
    await user.click(cb);
    expect(cb).toHaveAttribute("data-state", "unchecked");
  });

  it("merges custom className", () => {
    render(<Checkbox className="my-checkbox" />);
    expect(screen.getByRole("checkbox")).toHaveClass("my-checkbox");
  });

  it("forwards ref", () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Checkbox ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  it("renders as a button element", () => {
    render(<Checkbox />);
    expect(screen.getByRole("checkbox").tagName).toBe("BUTTON");
  });
});
