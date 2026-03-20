import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from "./dialog";

describe("Dialog", () => {
  const renderDialog = (props?: { defaultOpen?: boolean }) => {
    return render(
      <Dialog defaultOpen={props?.defaultOpen}>
        <DialogTrigger>Open Dialog</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Dialog Title</DialogTitle>
            <DialogDescription>Dialog Description</DialogDescription>
          </DialogHeader>
          <p>Dialog body</p>
          <DialogFooter>
            <button>Save</button>
          </DialogFooter>
        </DialogContent>
      </Dialog>,
    );
  };

  it("is hidden by default", () => {
    renderDialog();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows when defaultOpen is true", () => {
    renderDialog({ defaultOpen: true });
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("opens on trigger click", async () => {
    const user = userEvent.setup();
    renderDialog();
    await user.click(screen.getByText("Open Dialog"));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("renders title and description", async () => {
    renderDialog({ defaultOpen: true });
    expect(screen.getByText("Dialog Title")).toBeInTheDocument();
    expect(screen.getByText("Dialog Description")).toBeInTheDocument();
  });

  it("has dialog role", () => {
    renderDialog({ defaultOpen: true });
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  it("renders a close button with sr-only text", () => {
    renderDialog({ defaultOpen: true });
    expect(screen.getByText("Close")).toBeInTheDocument();
  });

  it("merges className on DialogHeader", () => {
    render(
      <Dialog defaultOpen>
        <DialogContent>
          <DialogHeader className="custom-header">
            <DialogTitle>Title</DialogTitle>
          </DialogHeader>
        </DialogContent>
      </Dialog>,
    );
    const header = screen.getByText("Title").parentElement;
    expect(header).toHaveClass("custom-header");
  });

  it("merges className on DialogFooter", () => {
    render(
      <Dialog defaultOpen>
        <DialogContent>
          <DialogTitle>Title</DialogTitle>
          <DialogFooter className="custom-footer">
            <button>OK</button>
          </DialogFooter>
        </DialogContent>
      </Dialog>,
    );
    const footer = screen.getByText("OK").parentElement;
    expect(footer).toHaveClass("custom-footer");
  });
});
