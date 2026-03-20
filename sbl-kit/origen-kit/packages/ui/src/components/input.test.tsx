import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { Input } from "./input";

describe("Input", () => {
  it("renders an input element", () => {
    render(<Input aria-label="test-input" />);
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  it("applies the type prop", () => {
    render(<Input type="email" aria-label="email" />);
    expect(screen.getByRole("textbox")).toHaveAttribute("type", "email");
  });

  it("renders with type password", () => {
    render(<Input type="password" data-testid="pw" />);
    expect(screen.getByTestId("pw")).toHaveAttribute("type", "password");
  });

  it("merges custom className", () => {
    render(<Input className="my-input" aria-label="styled" />);
    expect(screen.getByRole("textbox")).toHaveClass("my-input");
  });

  it("forwards ref to the input element", () => {
    const ref = createRef<HTMLInputElement>();
    render(<Input ref={ref} aria-label="ref-input" />);
    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });

  it("supports the disabled prop", () => {
    render(<Input disabled aria-label="disabled-input" />);
    expect(screen.getByRole("textbox")).toBeDisabled();
  });

  it("displays placeholder text", () => {
    render(<Input placeholder="Enter text..." />);
    expect(screen.getByPlaceholderText("Enter text...")).toBeInTheDocument();
  });

  it("handles value and onChange", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<Input aria-label="controlled" onChange={handleChange} />);
    await user.type(screen.getByRole("textbox"), "hello");
    expect(handleChange).toHaveBeenCalledTimes(5);
  });

  it("renders as an input tag", () => {
    render(<Input data-testid="tag-check" />);
    expect(screen.getByTestId("tag-check").tagName).toBe("INPUT");
  });
});
