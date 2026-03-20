import { describe, it, expect, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { PageHeader } from "./page-header";

describe("PageHeader", () => {
  it("renders the title", () => {
    render(<PageHeader title="Dashboard" />);
    expect(
      screen.getByRole("heading", { name: "Dashboard" }),
    ).toBeInTheDocument();
  });

  it("renders the description when provided", () => {
    render(
      <PageHeader title="Dashboard" description="Welcome to the dashboard" />,
    );
    expect(screen.getByText("Welcome to the dashboard")).toBeInTheDocument();
  });

  it("does not render description when not provided", () => {
    render(<PageHeader title="Dashboard" />);
    expect(
      screen.queryByText("Welcome to the dashboard"),
    ).not.toBeInTheDocument();
  });

  it("renders breadcrumbs when provided", () => {
    render(
      <PageHeader
        title="Settings"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Account" },
          { label: "Settings" },
        ]}
      />,
    );
    const nav = screen.getByRole("navigation", { name: "breadcrumb" });
    expect(within(nav).getByText("Home")).toBeInTheDocument();
    expect(within(nav).getByText("Account")).toBeInTheDocument();
    expect(within(nav).getByText("Settings")).toBeInTheDocument();
  });

  it("renders a badge when provided", () => {
    render(<PageHeader title="Users" badge="Beta" />);
    expect(screen.getByText("Beta")).toBeInTheDocument();
  });

  it("renders primary and secondary action buttons", () => {
    render(
      <PageHeader
        title="Projects"
        primaryActionLabel="Create"
        secondaryActionLabel="Export"
      />,
    );
    expect(screen.getByRole("button", { name: "Create" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Export" })).toBeInTheDocument();
  });

  it("fires onPrimaryAction when primary button is clicked", async () => {
    const user = userEvent.setup();
    const onPrimary = vi.fn();
    render(
      <PageHeader
        title="Projects"
        primaryActionLabel="Create"
        onPrimaryAction={onPrimary}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Create" }));
    expect(onPrimary).toHaveBeenCalledTimes(1);
  });

  it("fires onSecondaryAction when secondary button is clicked", async () => {
    const user = userEvent.setup();
    const onSecondary = vi.fn();
    render(
      <PageHeader
        title="Projects"
        secondaryActionLabel="Export"
        onSecondaryAction={onSecondary}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Export" }));
    expect(onSecondary).toHaveBeenCalledTimes(1);
  });

  it("merges custom className on root element", () => {
    const { container } = render(
      <PageHeader title="Test" className="my-header" />,
    );
    expect(container.firstElementChild).toHaveClass("my-header");
  });

  it("does not render a nav when breadcrumbs are not provided", () => {
    render(<PageHeader title="Dashboard" />);
    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
  });

  it("does not render a nav when breadcrumbs array is empty", () => {
    render(<PageHeader title="Dashboard" breadcrumbs={[]} />);
    expect(screen.queryByRole("navigation")).not.toBeInTheDocument();
  });

  it("does not render a badge when not provided", () => {
    render(<PageHeader title="Users" />);
    expect(screen.queryByText("Beta")).not.toBeInTheDocument();
  });

  it("renders no action buttons when neither label is provided", () => {
    render(<PageHeader title="Dashboard" />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("renders only the primary button when only primaryActionLabel is provided", () => {
    render(<PageHeader title="T" primaryActionLabel="Create" />);
    expect(screen.getByRole("button", { name: "Create" })).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Export" }),
    ).not.toBeInTheDocument();
  });

  it("renders only the secondary button when only secondaryActionLabel is provided", () => {
    render(<PageHeader title="T" secondaryActionLabel="Export" />);
    expect(screen.getByRole("button", { name: "Export" })).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Create" }),
    ).not.toBeInTheDocument();
  });

  it("renders breadcrumb items with links for non-last items that have href", () => {
    render(
      <PageHeader
        title="Settings"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Settings" }]}
      />,
    );
    const nav = screen.getByRole("navigation", { name: "breadcrumb" });
    expect(within(nav).getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "/",
    );
  });

  it("renders last breadcrumb as plain text, not a link", () => {
    render(
      <PageHeader
        title="Settings"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Settings", href: "/settings" },
        ]}
      />,
    );
    const nav = screen.getByRole("navigation", { name: "breadcrumb" });
    // Last item should NOT be a link even if href is provided
    const links = within(nav).queryAllByRole("link");
    const linkTexts = links.map((l) => l.textContent);
    expect(linkTexts).not.toContain("Settings");
  });

  it("does not fire onPrimaryAction when not provided", async () => {
    const user = userEvent.setup();
    render(<PageHeader title="T" primaryActionLabel="Go" />);
    await expect(
      user.click(screen.getByRole("button", { name: "Go" })),
    ).resolves.not.toThrow();
  });
});
