import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerFooter,
  DrawerTitle,
  DrawerDescription,
  DrawerClose,
} from "./drawer";

describe("Drawer", () => {
  const renderDrawer = (props?: { open?: boolean }) => {
    return render(
      <Drawer open={props?.open}>
        <DrawerTrigger>Open Drawer</DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Drawer Title</DrawerTitle>
            <DrawerDescription>Drawer Description</DrawerDescription>
          </DrawerHeader>
          <p>Drawer body</p>
          <DrawerFooter>
            <DrawerClose>Close</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>,
    );
  };

  it("is hidden by default", () => {
    renderDrawer();
    expect(screen.queryByText("Drawer Title")).not.toBeInTheDocument();
  });

  it("renders content when open", () => {
    renderDrawer({ open: true });
    expect(screen.getByText("Drawer Title")).toBeInTheDocument();
    expect(screen.getByText("Drawer Description")).toBeInTheDocument();
  });

  it("renders title and description", () => {
    renderDrawer({ open: true });
    expect(screen.getByText("Drawer Title")).toBeInTheDocument();
    expect(screen.getByText("Drawer Description")).toBeInTheDocument();
  });

  it("renders body content", () => {
    renderDrawer({ open: true });
    expect(screen.getByText("Drawer body")).toBeInTheDocument();
  });

  it("renders the trigger button", () => {
    renderDrawer();
    expect(screen.getByText("Open Drawer")).toBeInTheDocument();
  });

  it("merges className on DrawerHeader", () => {
    render(
      <Drawer open>
        <DrawerContent>
          <DrawerHeader className="custom-header">
            <DrawerTitle>Title</DrawerTitle>
          </DrawerHeader>
        </DrawerContent>
      </Drawer>,
    );
    const header = screen.getByText("Title").parentElement;
    expect(header).toHaveClass("custom-header");
  });

  it("merges className on DrawerFooter", () => {
    render(
      <Drawer open>
        <DrawerContent>
          <DrawerTitle>Title</DrawerTitle>
          <DrawerDescription>Desc</DrawerDescription>
          <DrawerFooter className="custom-footer">
            <button>Save</button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>,
    );
    const footer = screen.getByText("Save").parentElement;
    expect(footer).toHaveClass("custom-footer");
  });

  it("merges className on DrawerContent", () => {
    render(
      <Drawer open>
        <DrawerContent className="custom-content">
          <DrawerTitle>Title</DrawerTitle>
          <DrawerDescription>Desc</DrawerDescription>
        </DrawerContent>
      </Drawer>,
    );
    const content = screen
      .getByText("Title")
      .closest("[class*='custom-content']");
    expect(content).toHaveClass("custom-content");
  });
});
