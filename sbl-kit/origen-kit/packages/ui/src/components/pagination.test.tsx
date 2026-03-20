import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationPrevious,
  PaginationNext,
  PaginationEllipsis,
} from "./pagination";

describe("Pagination", () => {
  const renderPagination = () => {
    return render(
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive>
              1
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#">2</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" />
          </PaginationItem>
        </PaginationContent>
      </Pagination>,
    );
  };

  it("renders a nav element with navigation role", () => {
    renderPagination();
    const nav = screen.getByRole("navigation");
    expect(nav).toBeInTheDocument();
  });

  it("has pagination aria-label", () => {
    renderPagination();
    const nav = screen.getByRole("navigation");
    expect(nav).toHaveAttribute("aria-label", "pagination");
  });

  it("renders previous link with aria-label", () => {
    renderPagination();
    const prev = screen.getByLabelText("Go to previous page");
    expect(prev).toBeInTheDocument();
    expect(screen.getByText("Previous")).toBeInTheDocument();
  });

  it("renders next link with aria-label", () => {
    renderPagination();
    const next = screen.getByLabelText("Go to next page");
    expect(next).toBeInTheDocument();
    expect(screen.getByText("Next")).toBeInTheDocument();
  });

  it("renders page links", () => {
    renderPagination();
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();
  });

  it("active page has aria-current page", () => {
    renderPagination();
    const activePage = screen.getByText("1");
    expect(activePage).toHaveAttribute("aria-current", "page");
  });

  it("renders ellipsis", () => {
    renderPagination();
    expect(screen.getByText("More pages")).toBeInTheDocument();
  });

  it("merges className on Pagination", () => {
    render(
      <Pagination className="custom-pagination">
        <PaginationContent>
          <PaginationItem>
            <PaginationLink href="#">1</PaginationLink>
          </PaginationItem>
        </PaginationContent>
      </Pagination>,
    );
    const nav = screen.getByRole("navigation");
    expect(nav).toHaveClass("custom-pagination");
  });
});
