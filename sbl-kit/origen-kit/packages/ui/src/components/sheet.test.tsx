import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
} from "./sheet";

describe("Sheet", () => {
  const renderSheet = (props?: { defaultOpen?: boolean }) => {
    return render(
      <Sheet defaultOpen={props?.defaultOpen}>
        <SheetTrigger>Open Sheet</SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Sheet Title</SheetTitle>
            <SheetDescription>Sheet Description</SheetDescription>
          </SheetHeader>
          <p>Sheet body</p>
          <SheetFooter>
            <button>Save</button>
          </SheetFooter>
        </SheetContent>
      </Sheet>,
    );
  };

  it("is hidden by default", () => {
    renderSheet();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens on trigger click", async () => {
    const user = userEvent.setup();
    renderSheet();
    await user.click(screen.getByText("Open Sheet"));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("renders title and description", () => {
    renderSheet({ defaultOpen: true });
    expect(screen.getByText("Sheet Title")).toBeInTheDocument();
    expect(screen.getByText("Sheet Description")).toBeInTheDocument();
  });

  it("has dialog role when open", () => {
    renderSheet({ defaultOpen: true });
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("renders a close button", () => {
    renderSheet({ defaultOpen: true });
    expect(screen.getByText("Close")).toBeInTheDocument();
  });

  it("closes on close button click", async () => {
    const user = userEvent.setup();
    renderSheet({ defaultOpen: true });
    const closeButton = screen.getByText("Close").closest("button")!;
    await user.click(closeButton);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("merges className on SheetHeader", () => {
    render(
      <Sheet defaultOpen>
        <SheetContent>
          <SheetHeader className="custom-header">
            <SheetTitle>Title</SheetTitle>
          </SheetHeader>
        </SheetContent>
      </Sheet>,
    );
    const header = screen.getByText("Title").parentElement;
    expect(header).toHaveClass("custom-header");
  });

  it("merges className on SheetContent", () => {
    render(
      <Sheet defaultOpen>
        <SheetContent className="custom-sheet">
          <SheetTitle>Title</SheetTitle>
          <SheetDescription>Desc</SheetDescription>
        </SheetContent>
      </Sheet>,
    );
    expect(screen.getByRole("dialog")).toHaveClass("custom-sheet");
  });
});
