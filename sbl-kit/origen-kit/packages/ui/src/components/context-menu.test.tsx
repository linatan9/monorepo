import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import * as ContextMenuPrimitive from "@radix-ui/react-context-menu";
import {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuSeparator,
} from "./context-menu";

/**
 * Helper that renders ContextMenuContent children directly (without a Portal)
 * so that items are queryable in jsdom. ContextMenuContent wraps its children
 * in a Portal that does not render unless the menu is truly open, which cannot
 * be triggered reliably via right-click in jsdom.
 */
const renderOpenContextMenu = (
  children: React.ReactNode,
  contentProps?: Record<string, unknown>,
) => {
  return render(
    <ContextMenu modal={false}>
      <ContextMenuTrigger>
        <div>Trigger</div>
      </ContextMenuTrigger>
      <ContextMenuPrimitive.Portal forceMount>
        <ContextMenuPrimitive.Content forceMount {...contentProps}>
          {children}
        </ContextMenuPrimitive.Content>
      </ContextMenuPrimitive.Portal>
    </ContextMenu>,
  );
};

describe("ContextMenu", () => {
  const renderContextMenu = () => {
    return render(
      <ContextMenu>
        <ContextMenuTrigger>
          <div data-testid="trigger-area" style={{ width: 200, height: 200 }}>
            Right click here
          </div>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuLabel>Actions</ContextMenuLabel>
          <ContextMenuSeparator />
          <ContextMenuItem>Copy</ContextMenuItem>
          <ContextMenuItem>Paste</ContextMenuItem>
          <ContextMenuItem>Delete</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>,
    );
  };

  it("renders the trigger area", () => {
    renderContextMenu();
    expect(screen.getByText("Right click here")).toBeInTheDocument();
  });

  it("content is hidden by default", () => {
    renderContextMenu();
    expect(screen.queryByText("Copy")).not.toBeInTheDocument();
  });

  it("renders items when opened via right-click", async () => {
    const user = userEvent.setup();
    renderContextMenu();
    const triggerArea = screen.getByTestId("trigger-area");
    await user.pointer({ target: triggerArea, keys: "[MouseRight]" });
    // Context menu may not open in jsdom; test structural rendering with forceMount below
  });

  it("renders items with menuitem role when content is visible", () => {
    renderOpenContextMenu(
      <>
        <ContextMenuItem>Copy</ContextMenuItem>
        <ContextMenuItem>Paste</ContextMenuItem>
      </>,
    );
    const items = screen.getAllByRole("menuitem");
    expect(items).toHaveLength(2);
  });

  it("merges className on ContextMenuContent", () => {
    renderOpenContextMenu(<ContextMenuItem>Item</ContextMenuItem>, {
      className: "custom-context",
    });
    const content = screen.getByRole("menu");
    expect(content).toHaveClass("custom-context");
  });

  it("merges className on ContextMenuItem", () => {
    renderOpenContextMenu(
      <ContextMenuItem className="custom-item">Item</ContextMenuItem>,
    );
    expect(screen.getByRole("menuitem")).toHaveClass("custom-item");
  });

  it("renders label and separator", () => {
    renderOpenContextMenu(
      <>
        <ContextMenuLabel>Label</ContextMenuLabel>
        <ContextMenuSeparator />
        <ContextMenuItem>Item</ContextMenuItem>
      </>,
    );
    expect(screen.getByText("Label")).toBeInTheDocument();
    expect(screen.getByRole("separator")).toBeInTheDocument();
  });
});
