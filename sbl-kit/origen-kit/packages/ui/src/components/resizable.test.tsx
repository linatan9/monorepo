import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import React from "react";

// Mock react-resizable-panels to avoid jsdom layout measurement issues
vi.mock("react-resizable-panels", () => ({
  Group: ({ children, className, orientation, ...rest }: any) => (
    <div data-orientation={orientation} className={className} {...rest}>
      {children}
    </div>
  ),
  Panel: ({ children, ...rest }: any) => <div {...rest}>{children}</div>,
  Separator: ({ children, className, ...rest }: any) => (
    <div className={className} {...rest}>
      {children}
    </div>
  ),
}));

import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "./resizable";

describe("Resizable", () => {
  it("renders ResizablePanelGroup", () => {
    render(
      <ResizablePanelGroup direction="horizontal" data-testid="group">
        <ResizablePanel>Panel 1</ResizablePanel>
      </ResizablePanelGroup>,
    );
    expect(screen.getByTestId("group")).toBeInTheDocument();
  });

  it("renders multiple panels with content", () => {
    render(
      <ResizablePanelGroup direction="horizontal">
        <ResizablePanel>Left Panel</ResizablePanel>
        <ResizableHandle />
        <ResizablePanel>Right Panel</ResizablePanel>
      </ResizablePanelGroup>,
    );
    expect(screen.getByText("Left Panel")).toBeInTheDocument();
    expect(screen.getByText("Right Panel")).toBeInTheDocument();
  });

  it("renders the handle with a grip icon when withHandle is true", () => {
    render(
      <ResizablePanelGroup direction="horizontal">
        <ResizablePanel>Left</ResizablePanel>
        <ResizableHandle withHandle data-testid="handle" />
        <ResizablePanel>Right</ResizablePanel>
      </ResizablePanelGroup>,
    );
    const handle = screen.getByTestId("handle");
    expect(handle).toBeInTheDocument();
    // The grip icon wrapper div should be present
    expect(handle.querySelector("div")).toBeInTheDocument();
  });

  it("does not render grip icon when withHandle is false", () => {
    render(
      <ResizablePanelGroup direction="horizontal">
        <ResizablePanel>Left</ResizablePanel>
        <ResizableHandle data-testid="handle" />
        <ResizablePanel>Right</ResizablePanel>
      </ResizablePanelGroup>,
    );
    const handle = screen.getByTestId("handle");
    // No nested div for the grip icon
    expect(handle.querySelector("div")).toBeNull();
  });

  it("merges custom className on ResizablePanelGroup", () => {
    render(
      <ResizablePanelGroup
        direction="horizontal"
        className="my-group"
        data-testid="group"
      >
        <ResizablePanel>Panel</ResizablePanel>
      </ResizablePanelGroup>,
    );
    expect(screen.getByTestId("group")).toHaveClass("my-group");
  });

  it("merges custom className on ResizableHandle", () => {
    render(
      <ResizablePanelGroup direction="horizontal">
        <ResizablePanel>Left</ResizablePanel>
        <ResizableHandle className="my-handle" data-testid="handle" />
        <ResizablePanel>Right</ResizablePanel>
      </ResizablePanelGroup>,
    );
    expect(screen.getByTestId("handle")).toHaveClass("my-handle");
  });
});
