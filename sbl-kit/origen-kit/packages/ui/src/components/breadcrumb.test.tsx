import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
} from "./breadcrumb";

describe("Breadcrumb", () => {
  const renderBreadcrumb = () => {
    return render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/products">Products</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Current Page</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>,
    );
  };

  it("renders a nav element with aria-label breadcrumb", () => {
    renderBreadcrumb();
    const nav = screen.getByRole("navigation");
    expect(nav).toHaveAttribute("aria-label", "breadcrumb");
  });

  it("renders breadcrumb items", () => {
    renderBreadcrumb();
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Products")).toBeInTheDocument();
    expect(screen.getByText("Current Page")).toBeInTheDocument();
  });

  it("renders links with correct href", () => {
    renderBreadcrumb();
    const homeLink = screen.getByText("Home");
    expect(homeLink.tagName).toBe("A");
    expect(homeLink).toHaveAttribute("href", "/");
    const productsLink = screen.getByText("Products");
    expect(productsLink).toHaveAttribute("href", "/products");
  });

  it("renders separators", () => {
    renderBreadcrumb();
    const separators = screen.getAllByRole("presentation", { hidden: true });
    expect(separators.length).toBeGreaterThanOrEqual(2);
  });

  it("renders current page with aria-current", () => {
    renderBreadcrumb();
    const page = screen.getByText("Current Page");
    expect(page).toHaveAttribute("aria-current", "page");
  });

  it("renders BreadcrumbEllipsis", () => {
    render(
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbEllipsis />
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Page</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>,
    );
    expect(screen.getByText("More")).toBeInTheDocument();
  });

  it("merges className on BreadcrumbList", () => {
    render(
      <Breadcrumb>
        <BreadcrumbList className="custom-list">
          <BreadcrumbItem>
            <BreadcrumbPage>Page</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>,
    );
    const list = screen.getByRole("list");
    expect(list).toHaveClass("custom-list");
  });

  it("BreadcrumbPage has aria-disabled true", () => {
    renderBreadcrumb();
    const page = screen.getByText("Current Page");
    expect(page).toHaveAttribute("aria-disabled", "true");
  });
});
