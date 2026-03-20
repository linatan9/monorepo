import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { Alert, AlertTitle, AlertDescription } from "./alert";

describe("Alert", () => {
  it("renders with role='alert'", () => {
    render(<Alert>Alert content</Alert>);
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  it("renders the default variant", () => {
    render(<Alert>Default alert</Alert>);
    expect(screen.getByRole("alert")).toHaveTextContent("Default alert");
  });

  it("renders the destructive variant", () => {
    render(<Alert variant="destructive">Error alert</Alert>);
    expect(screen.getByRole("alert")).toHaveTextContent("Error alert");
  });

  it("merges custom className on Alert", () => {
    render(<Alert className="my-alert">Styled</Alert>);
    expect(screen.getByRole("alert")).toHaveClass("my-alert");
  });

  it("forwards ref on Alert", () => {
    const ref = createRef<HTMLDivElement>();
    render(<Alert ref={ref}>Ref</Alert>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});

describe("AlertTitle", () => {
  it("renders the title text", () => {
    render(<AlertTitle>Warning</AlertTitle>);
    expect(screen.getByText("Warning")).toBeInTheDocument();
  });

  it("renders as an h5 element", () => {
    render(<AlertTitle data-testid="title">Title</AlertTitle>);
    expect(screen.getByTestId("title").tagName).toBe("H5");
  });

  it("merges custom className", () => {
    render(<AlertTitle className="title-class">Title</AlertTitle>);
    expect(screen.getByText("Title")).toHaveClass("title-class");
  });

  it("forwards ref on AlertTitle", () => {
    const ref = createRef<HTMLHeadingElement>();
    render(<AlertTitle ref={ref}>Title</AlertTitle>);
    expect(ref.current).toBeInstanceOf(HTMLHeadingElement);
  });
});

describe("AlertDescription", () => {
  it("renders the description text", () => {
    render(<AlertDescription>Something happened</AlertDescription>);
    expect(screen.getByText("Something happened")).toBeInTheDocument();
  });

  it("renders as a div element", () => {
    render(<AlertDescription data-testid="desc">Desc</AlertDescription>);
    expect(screen.getByTestId("desc").tagName).toBe("DIV");
  });

  it("merges custom className", () => {
    render(<AlertDescription className="desc-class">Desc</AlertDescription>);
    expect(screen.getByText("Desc")).toHaveClass("desc-class");
  });

  it("forwards ref on AlertDescription", () => {
    const ref = createRef<HTMLDivElement>();
    render(<AlertDescription ref={ref}>Desc</AlertDescription>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
