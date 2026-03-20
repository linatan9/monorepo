import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "./dropdown-menu";

describe("DropdownMenu", () => {
  const renderDropdownMenu = (props?: { defaultOpen?: boolean }) => {
    return render(
      <DropdownMenu defaultOpen={props?.defaultOpen}>
        <DropdownMenuTrigger>Actions</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>My Account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>Profile</DropdownMenuItem>
          <DropdownMenuItem>Settings</DropdownMenuItem>
          <DropdownMenuItem>Logout</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );
  };

  it("renders the trigger", () => {
    renderDropdownMenu();
    expect(screen.getByText("Actions")).toBeInTheDocument();
  });

  it("content is hidden by default", () => {
    renderDropdownMenu();
    expect(screen.queryByText("Profile")).not.toBeInTheDocument();
  });

  it("opens on trigger click", async () => {
    const user = userEvent.setup();
    renderDropdownMenu();
    await user.click(screen.getByText("Actions"));
    expect(screen.getByText("Profile")).toBeInTheDocument();
    expect(screen.getByText("Settings")).toBeInTheDocument();
    expect(screen.getByText("Logout")).toBeInTheDocument();
  });

  it("renders label inside menu", async () => {
    const user = userEvent.setup();
    renderDropdownMenu();
    await user.click(screen.getByText("Actions"));
    expect(screen.getByText("My Account")).toBeInTheDocument();
  });

  it("renders menu items with menuitem role", async () => {
    const user = userEvent.setup();
    renderDropdownMenu();
    await user.click(screen.getByText("Actions"));
    const items = screen.getAllByRole("menuitem");
    expect(items.length).toBeGreaterThanOrEqual(3);
  });

  it("merges className on DropdownMenuContent", () => {
    render(
      <DropdownMenu defaultOpen>
        <DropdownMenuTrigger>Trigger</DropdownMenuTrigger>
        <DropdownMenuContent className="custom-dropdown">
          <DropdownMenuItem>Item</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );
    const content = screen.getByRole("menu");
    expect(content).toHaveClass("custom-dropdown");
  });

  it("merges className on DropdownMenuItem", () => {
    render(
      <DropdownMenu defaultOpen>
        <DropdownMenuTrigger>Trigger</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem className="custom-item">Item</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>,
    );
    expect(screen.getByRole("menuitem")).toHaveClass("custom-item");
  });
});
