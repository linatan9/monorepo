import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createRef } from "react";
import { Textarea } from "./textarea";

describe("Textarea", () => {
  it("renders a textarea element", () => {
    render(<Textarea aria-label="notes" />);
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  it("renders as a textarea tag", () => {
    render(<Textarea data-testid="ta" />);
    expect(screen.getByTestId("ta").tagName).toBe("TEXTAREA");
  });

  it("merges custom className", () => {
    render(<Textarea className="my-textarea" aria-label="styled" />);
    expect(screen.getByRole("textbox")).toHaveClass("my-textarea");
  });

  it("forwards ref to the textarea element", () => {
    const ref = createRef<HTMLTextAreaElement>();
    render(<Textarea ref={ref} aria-label="ref" />);
    expect(ref.current).toBeInstanceOf(HTMLTextAreaElement);
  });

  it("supports the disabled prop", () => {
    render(<Textarea disabled aria-label="disabled" />);
    expect(screen.getByRole("textbox")).toBeDisabled();
  });

  it("displays placeholder text", () => {
    render(<Textarea placeholder="Write here..." />);
    expect(screen.getByPlaceholderText("Write here...")).toBeInTheDocument();
  });

  it("handles value and onChange", async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<Textarea aria-label="controlled" onChange={handleChange} />);
    await user.type(screen.getByRole("textbox"), "abc");
    expect(handleChange).toHaveBeenCalledTimes(3);
  });

  it("accepts a defaultValue", () => {
    render(<Textarea defaultValue="initial text" aria-label="default" />);
    expect(screen.getByRole("textbox")).toHaveValue("initial text");
  });
});
