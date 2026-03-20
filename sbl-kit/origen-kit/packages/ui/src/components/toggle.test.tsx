import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Toggle } from "./toggle";

describe("Toggle", () => {
  it("renders as a button", () => {
    render(<Toggle>Bold</Toggle>);
    expect(screen.getByRole("button", { name: "Bold" })).toBeInTheDocument();
  });

  it("starts with data-state off", () => {
    render(<Toggle>Bold</Toggle>);
    expect(screen.getByRole("button")).toHaveAttribute("data-state", "off");
  });

  it("toggles data-state on press", async () => {
    const user = userEvent.setup();
    render(<Toggle>Bold</Toggle>);
    const button = screen.getByRole("button");
    await user.click(button);
    expect(button).toHaveAttribute("data-state", "on");
    await user.click(button);
    expect(button).toHaveAttribute("data-state", "off");
  });

  it("renders with outline variant", () => {
    render(<Toggle variant="outline">Italic</Toggle>);
    expect(screen.getByRole("button", { name: "Italic" })).toBeInTheDocument();
  });

  it("renders with sm size", () => {
    render(<Toggle size="sm">S</Toggle>);
    expect(screen.getByRole("button", { name: "S" })).toBeInTheDocument();
  });

  it("renders with lg size", () => {
    render(<Toggle size="lg">L</Toggle>);
    expect(screen.getByRole("button", { name: "L" })).toBeInTheDocument();
  });

  it("supports disabled state", async () => {
    const user = userEvent.setup();
    render(<Toggle disabled>Bold</Toggle>);
    const button = screen.getByRole("button");
    expect(button).toBeDisabled();
    await user.click(button);
    expect(button).toHaveAttribute("data-state", "off");
  });

  it("merges custom className", () => {
    render(<Toggle className="custom-toggle">Bold</Toggle>);
    expect(screen.getByRole("button")).toHaveClass("custom-toggle");
  });
});
