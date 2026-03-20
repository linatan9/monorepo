import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LabeledInput } from "./labeled-input";

describe("LabeledInput", () => {
  it("renders the label text", () => {
    render(<LabeledInput label="Email" />);
    expect(screen.getByText("Email")).toBeInTheDocument();
  });

  it("renders an input element linked to the label", () => {
    render(<LabeledInput label="Email" />);
    const input = screen.getByLabelText("Email");
    expect(input).toBeInTheDocument();
    expect(input.tagName).toBe("INPUT");
  });

  it("renders the hint text when provided", () => {
    render(<LabeledInput label="Email" hint="We will not share it" />);
    expect(screen.getByText("We will not share it")).toBeInTheDocument();
  });

  it("does not render hint when not provided", () => {
    render(<LabeledInput label="Email" />);
    expect(screen.queryByText("We will not share it")).not.toBeInTheDocument();
  });

  it("renders the error text and sets aria-invalid", () => {
    render(<LabeledInput label="Email" error="Email is required" />);
    expect(screen.getByText("Email is required")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  it("shows error instead of hint when both are provided", () => {
    render(
      <LabeledInput
        label="Email"
        hint="Enter your email"
        error="Invalid email"
      />,
    );
    expect(screen.getByText("Invalid email")).toBeInTheDocument();
    expect(screen.queryByText("Enter your email")).not.toBeInTheDocument();
  });

  it("accepts user input", async () => {
    const user = userEvent.setup();
    render(<LabeledInput label="Name" />);
    const input = screen.getByLabelText("Name");
    await user.type(input, "Alice");
    expect(input).toHaveValue("Alice");
  });

  it("uses custom id when provided", () => {
    render(<LabeledInput label="Email" id="custom-email" />);
    expect(screen.getByLabelText("Email")).toHaveAttribute(
      "id",
      "custom-email",
    );
  });

  it("derives id from name prop when no id is provided", () => {
    render(<LabeledInput label="Email" name="email-field" />);
    expect(screen.getByLabelText("Email")).toHaveAttribute("id", "email-field");
  });

  it("derives id from label when neither id nor name is provided", () => {
    render(<LabeledInput label="First Name" />);
    expect(screen.getByLabelText("First Name")).toHaveAttribute(
      "id",
      "first-name",
    );
  });

  it("sets aria-describedby to hint element id when hint is provided", () => {
    render(<LabeledInput label="Email" hint="Use your work email" />);
    const input = screen.getByLabelText("Email");
    const hintId = input.getAttribute("aria-describedby");
    expect(hintId).toBeTruthy();
    expect(document.getElementById(hintId!)).toHaveTextContent(
      "Use your work email",
    );
  });

  it("sets aria-describedby to error element id when error is provided", () => {
    render(<LabeledInput label="Email" error="Required" />);
    const input = screen.getByLabelText("Email");
    const errorId = input.getAttribute("aria-describedby");
    expect(errorId).toBeTruthy();
    expect(document.getElementById(errorId!)).toHaveTextContent("Required");
  });

  it("has no aria-describedby when neither hint nor error is provided", () => {
    render(<LabeledInput label="Email" />);
    expect(screen.getByLabelText("Email")).not.toHaveAttribute(
      "aria-describedby",
    );
  });

  it("does not set aria-invalid when there is no error", () => {
    render(<LabeledInput label="Email" />);
    expect(screen.getByLabelText("Email")).toHaveAttribute(
      "aria-invalid",
      "false",
    );
  });

  it("forwards type prop to the input", () => {
    render(<LabeledInput label="Password" type="password" />);
    expect(screen.getByLabelText("Password")).toHaveAttribute(
      "type",
      "password",
    );
  });

  it("forwards placeholder prop to the input", () => {
    render(<LabeledInput label="Email" placeholder="name@example.com" />);
    expect(screen.getByPlaceholderText("name@example.com")).toBeInTheDocument();
  });

  it("forwards disabled prop to the input", () => {
    render(<LabeledInput label="Email" disabled />);
    expect(screen.getByLabelText("Email")).toBeDisabled();
  });
});
