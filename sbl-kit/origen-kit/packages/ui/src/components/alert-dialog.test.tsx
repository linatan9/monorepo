import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
} from "./alert-dialog";

describe("AlertDialog", () => {
  const renderAlertDialog = (props?: { defaultOpen?: boolean }) => {
    return render(
      <AlertDialog defaultOpen={props?.defaultOpen}>
        <AlertDialogTrigger>Delete Item</AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Continue</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>,
    );
  };

  it("is hidden by default", () => {
    renderAlertDialog();
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
  });

  it("opens on trigger click", async () => {
    const user = userEvent.setup();
    renderAlertDialog();
    await user.click(screen.getByText("Delete Item"));
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
  });

  it("has alertdialog role when open", () => {
    renderAlertDialog({ defaultOpen: true });
    expect(screen.getByRole("alertdialog")).toBeInTheDocument();
  });

  it("renders title and description", () => {
    renderAlertDialog({ defaultOpen: true });
    expect(screen.getByText("Are you sure?")).toBeInTheDocument();
    expect(
      screen.getByText("This action cannot be undone."),
    ).toBeInTheDocument();
  });

  it("renders action and cancel buttons", () => {
    renderAlertDialog({ defaultOpen: true });
    expect(screen.getByText("Continue")).toBeInTheDocument();
    expect(screen.getByText("Cancel")).toBeInTheDocument();
  });

  it("cancel button closes the dialog", async () => {
    const user = userEvent.setup();
    renderAlertDialog({ defaultOpen: true });
    await user.click(screen.getByText("Cancel"));
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
  });

  it("action button closes the dialog", async () => {
    const user = userEvent.setup();
    renderAlertDialog({ defaultOpen: true });
    await user.click(screen.getByText("Continue"));
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
  });

  it("merges className on AlertDialogContent", () => {
    render(
      <AlertDialog defaultOpen>
        <AlertDialogContent className="custom-content">
          <AlertDialogTitle>Title</AlertDialogTitle>
          <AlertDialogDescription>Desc</AlertDialogDescription>
          <AlertDialogAction>OK</AlertDialogAction>
        </AlertDialogContent>
      </AlertDialog>,
    );
    expect(screen.getByRole("alertdialog")).toHaveClass("custom-content");
  });
});
