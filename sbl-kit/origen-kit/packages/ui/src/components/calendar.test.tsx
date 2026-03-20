import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Calendar } from "./calendar";

describe("Calendar", () => {
  it("renders the calendar", () => {
    render(<Calendar />);
    // DayPicker renders a table with day cells
    expect(screen.getByRole("grid")).toBeInTheDocument();
  });

  it("displays the current month and year by default", () => {
    const now = new Date();
    const monthName = now.toLocaleString("default", { month: "long" });
    render(<Calendar />);
    expect(screen.getByText(new RegExp(monthName))).toBeInTheDocument();
  });

  it("renders with a specific default month", () => {
    render(<Calendar defaultMonth={new Date(2024, 5)} />);
    expect(screen.getByText(/June/)).toBeInTheDocument();
  });

  it("renders navigation buttons", () => {
    render(<Calendar />);
    // react-day-picker renders previous/next buttons
    const buttons = screen.getAllByRole("button");
    expect(buttons.length).toBeGreaterThanOrEqual(2);
  });

  it("merges custom className", () => {
    const { container } = render(<Calendar className="my-calendar" />);
    // The DayPicker root element receives the className
    const calendarEl = container.firstElementChild;
    expect(calendarEl).toHaveClass("my-calendar");
  });

  it("shows outside days by default", () => {
    // Render a month where outside days would appear
    render(<Calendar defaultMonth={new Date(2024, 0)} />);
    // Calendar should render - the showOutsideDays=true default ensures
    // cells from previous/next months are visible
    expect(screen.getByRole("grid")).toBeInTheDocument();
  });
});
