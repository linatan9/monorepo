import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  ToastProvider,
  ToastViewport,
  Toast,
  ToastTitle,
  ToastDescription,
  ToastClose,
  ToastAction,
} from "./toast";

function renderToast(ui: React.ReactNode) {
  return render(
    <ToastProvider>
      {ui}
      <ToastViewport />
    </ToastProvider>,
  );
}

describe("Toast", () => {
  it("renders a toast with title", () => {
    renderToast(
      <Toast open>
        <ToastTitle>Success</ToastTitle>
      </Toast>,
    );
    expect(screen.getByText("Success")).toBeInTheDocument();
  });

  it("renders a toast with title and description", () => {
    renderToast(
      <Toast open>
        <ToastTitle>File saved</ToastTitle>
        <ToastDescription>Your file has been saved.</ToastDescription>
      </Toast>,
    );
    expect(screen.getByText("File saved")).toBeInTheDocument();
    expect(screen.getByText("Your file has been saved.")).toBeInTheDocument();
  });

  it("renders the close button with dismiss text", () => {
    renderToast(
      <Toast open>
        <ToastTitle>Notice</ToastTitle>
        <ToastClose />
      </Toast>,
    );
    expect(screen.getByText("Dismiss notification")).toBeInTheDocument();
  });

  it("renders a custom srLabel on ToastClose", () => {
    renderToast(
      <Toast open>
        <ToastTitle>Notice</ToastTitle>
        <ToastClose srLabel="Close alert" />
      </Toast>,
    );
    expect(screen.getByText("Close alert")).toBeInTheDocument();
  });

  it("renders ToastAction", () => {
    renderToast(
      <Toast open>
        <ToastTitle>Error</ToastTitle>
        <ToastAction altText="Try again">Retry</ToastAction>
      </Toast>,
    );
    expect(screen.getByText("Retry")).toBeInTheDocument();
  });

  it("merges custom className on Toast", () => {
    renderToast(
      <Toast open className="my-toast" data-testid="toast">
        <ToastTitle>Test</ToastTitle>
      </Toast>,
    );
    expect(screen.getByTestId("toast")).toHaveClass("my-toast");
  });

  it("merges custom className on ToastTitle", () => {
    renderToast(
      <Toast open>
        <ToastTitle className="my-title" data-testid="title">
          Title
        </ToastTitle>
      </Toast>,
    );
    expect(screen.getByTestId("title")).toHaveClass("my-title");
  });

  it("merges custom className on ToastDescription", () => {
    renderToast(
      <Toast open>
        <ToastDescription className="my-desc" data-testid="desc">
          Description text
        </ToastDescription>
      </Toast>,
    );
    expect(screen.getByTestId("desc")).toHaveClass("my-desc");
  });
});
