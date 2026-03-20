import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LoginCard, type LoginCardValues } from "./login-card";
import React from "react";

function renderLoginCard(overrides?: {
  onSubmit?: (values: LoginCardValues) => void;
  title?: React.ReactNode;
}) {
  const defaultValues: LoginCardValues = {
    email: "",
    password: "",
    remember: false,
  };

  function Wrapper() {
    const [values, setValues] = React.useState(defaultValues);
    return (
      <LoginCard
        values={values}
        onValuesChange={setValues}
        onSubmit={overrides?.onSubmit}
        title={overrides?.title}
      />
    );
  }

  return render(<Wrapper />);
}

describe("LoginCard", () => {
  it("renders the default title", () => {
    renderLoginCard();
    // "Sign in" appears both as the card title and on the submit button
    const signInElements = screen.getAllByText("Sign in");
    expect(signInElements.length).toBeGreaterThanOrEqual(2);
    // Verify the title (non-button) element exists
    expect(signInElements.some((el) => el.tagName !== "BUTTON")).toBe(true);
  });

  it("renders a custom title", () => {
    renderLoginCard({ title: "Welcome back" });
    expect(screen.getByText("Welcome back")).toBeInTheDocument();
  });

  it("renders email input", () => {
    renderLoginCard();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
  });

  it("renders password input", () => {
    renderLoginCard();
    expect(screen.getByLabelText("Password")).toBeInTheDocument();
  });

  it("renders the submit button", () => {
    renderLoginCard();
    expect(screen.getByRole("button", { name: "Sign in" })).toBeInTheDocument();
  });

  it("renders the remember me checkbox", () => {
    renderLoginCard();
    expect(screen.getByText("Remember me")).toBeInTheDocument();
  });

  it("calls onSubmit with values when form is submitted", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    renderLoginCard({ onSubmit });

    await user.type(screen.getByLabelText("Email"), "test@example.com");
    await user.type(screen.getByLabelText("Password"), "secret123");
    await user.click(screen.getByRole("button", { name: "Sign in" }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        email: "test@example.com",
        password: "secret123",
      }),
    );
  });

  it("updates email field when typed into", async () => {
    const user = userEvent.setup();
    renderLoginCard();
    const emailInput = screen.getByLabelText("Email");
    await user.type(emailInput, "user@test.com");
    expect(emailInput).toHaveValue("user@test.com");
  });

  it("updates password field when typed into", async () => {
    const user = userEvent.setup();
    renderLoginCard();
    const passwordInput = screen.getByLabelText("Password");
    await user.type(passwordInput, "s3cr3t!");
    expect(passwordInput).toHaveValue("s3cr3t!");
  });

  it("email field has type email", () => {
    renderLoginCard();
    expect(screen.getByLabelText("Email")).toHaveAttribute("type", "email");
  });

  it("password field has type password", () => {
    renderLoginCard();
    expect(screen.getByLabelText("Password")).toHaveAttribute(
      "type",
      "password",
    );
  });

  it("toggles remember me when checkbox is clicked", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    renderLoginCard({ onSubmit });

    const checkbox = screen.getByRole("checkbox");
    expect(checkbox).not.toBeChecked();
    await user.click(checkbox);
    expect(checkbox).toBeChecked();
  });

  it("submits with remember=true when checkbox is checked before submit", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    renderLoginCard({ onSubmit });

    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: "Sign in" }));

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ remember: true }),
    );
  });

  it("does not throw when onSubmit is not provided", async () => {
    const user = userEvent.setup();
    renderLoginCard();
    await expect(
      user.click(screen.getByRole("button", { name: "Sign in" })),
    ).resolves.not.toThrow();
  });

  it("calls onSubmit with both email and password values", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    renderLoginCard({ onSubmit });

    await user.type(screen.getByLabelText("Email"), "a@b.com");
    await user.type(screen.getByLabelText("Password"), "pass");
    await user.click(screen.getByRole("button", { name: "Sign in" }));

    expect(onSubmit).toHaveBeenCalledWith({
      email: "a@b.com",
      password: "pass",
      remember: false,
    });
  });
});
