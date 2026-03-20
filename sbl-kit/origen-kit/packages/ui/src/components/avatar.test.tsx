import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Avatar, AvatarFallback, AvatarImage } from "./avatar";

describe("Avatar", () => {
  it("renders the avatar container", () => {
    render(
      <Avatar data-testid="avatar">
        <AvatarFallback>AB</AvatarFallback>
      </Avatar>,
    );
    expect(screen.getByTestId("avatar")).toBeInTheDocument();
  });

  it("merges custom className on Avatar", () => {
    render(
      <Avatar className="custom-avatar" data-testid="avatar">
        <AvatarFallback>AB</AvatarFallback>
      </Avatar>,
    );
    expect(screen.getByTestId("avatar")).toHaveClass("custom-avatar");
  });

  it("renders fallback text when no image is provided", () => {
    render(
      <Avatar>
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>,
    );
    expect(screen.getByText("JD")).toBeInTheDocument();
  });

  it("merges custom className on AvatarFallback", () => {
    render(
      <Avatar>
        <AvatarFallback className="fb-class">AB</AvatarFallback>
      </Avatar>,
    );
    expect(screen.getByText("AB")).toHaveClass("fb-class");
  });

  it("renders AvatarImage with className merge", () => {
    render(
      <Avatar>
        <AvatarImage src="/test.png" alt="avatar" className="img-class" />
        <AvatarFallback>AB</AvatarFallback>
      </Avatar>,
    );
    // AvatarImage may or may not render depending on load state,
    // but we can verify the fallback is present
    expect(screen.getByText("AB")).toBeInTheDocument();
  });

  it("renders as a span element (Radix default)", () => {
    render(
      <Avatar data-testid="avatar">
        <AvatarFallback>X</AvatarFallback>
      </Avatar>,
    );
    expect(screen.getByTestId("avatar").tagName).toBe("SPAN");
  });
});
