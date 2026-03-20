import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "./card";

describe("Card", () => {
  it("renders a div element", () => {
    render(<Card data-testid="card">Content</Card>);
    const card = screen.getByTestId("card");
    expect(card).toBeInTheDocument();
    expect(card.tagName).toBe("DIV");
  });

  it("renders children", () => {
    render(<Card>Card body</Card>);
    expect(screen.getByText("Card body")).toBeInTheDocument();
  });

  it("merges custom className", () => {
    render(
      <Card className="my-card" data-testid="card">
        C
      </Card>,
    );
    expect(screen.getByTestId("card")).toHaveClass("my-card");
  });

  it("forwards ref", () => {
    const ref = createRef<HTMLDivElement>();
    render(<Card ref={ref}>Ref</Card>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});

describe("CardHeader", () => {
  it("renders children", () => {
    render(<CardHeader>Header content</CardHeader>);
    expect(screen.getByText("Header content")).toBeInTheDocument();
  });

  it("merges custom className", () => {
    render(
      <CardHeader className="hdr" data-testid="hdr">
        H
      </CardHeader>,
    );
    expect(screen.getByTestId("hdr")).toHaveClass("hdr");
  });
});

describe("CardTitle", () => {
  it("renders children", () => {
    render(<CardTitle>My Title</CardTitle>);
    expect(screen.getByText("My Title")).toBeInTheDocument();
  });

  it("renders as a div element", () => {
    render(<CardTitle data-testid="title">T</CardTitle>);
    expect(screen.getByTestId("title").tagName).toBe("DIV");
  });

  it("merges custom className", () => {
    render(
      <CardTitle className="title-class" data-testid="title">
        T
      </CardTitle>,
    );
    expect(screen.getByTestId("title")).toHaveClass("title-class");
  });
});

describe("CardDescription", () => {
  it("renders children", () => {
    render(<CardDescription>Description text</CardDescription>);
    expect(screen.getByText("Description text")).toBeInTheDocument();
  });

  it("merges custom className", () => {
    render(
      <CardDescription className="desc" data-testid="desc">
        D
      </CardDescription>,
    );
    expect(screen.getByTestId("desc")).toHaveClass("desc");
  });
});

describe("CardContent", () => {
  it("renders children", () => {
    render(<CardContent>Main content</CardContent>);
    expect(screen.getByText("Main content")).toBeInTheDocument();
  });

  it("merges custom className", () => {
    render(
      <CardContent className="content" data-testid="content">
        C
      </CardContent>,
    );
    expect(screen.getByTestId("content")).toHaveClass("content");
  });
});

describe("CardFooter", () => {
  it("renders children", () => {
    render(<CardFooter>Footer content</CardFooter>);
    expect(screen.getByText("Footer content")).toBeInTheDocument();
  });

  it("merges custom className", () => {
    render(
      <CardFooter className="ftr" data-testid="ftr">
        F
      </CardFooter>,
    );
    expect(screen.getByTestId("ftr")).toHaveClass("ftr");
  });

  it("renders as a div element", () => {
    render(<CardFooter data-testid="ftr">F</CardFooter>);
    expect(screen.getByTestId("ftr").tagName).toBe("DIV");
  });
});
