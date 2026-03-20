import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./tabs";

describe("Tabs", () => {
  const renderTabs = (defaultValue = "tab1") => {
    return render(
      <Tabs defaultValue={defaultValue}>
        <TabsList>
          <TabsTrigger value="tab1">Tab 1</TabsTrigger>
          <TabsTrigger value="tab2">Tab 2</TabsTrigger>
          <TabsTrigger value="tab3">Tab 3</TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">Content 1</TabsContent>
        <TabsContent value="tab2">Content 2</TabsContent>
        <TabsContent value="tab3">Content 3</TabsContent>
      </Tabs>,
    );
  };

  it("renders all tab triggers", () => {
    renderTabs();
    expect(screen.getByText("Tab 1")).toBeInTheDocument();
    expect(screen.getByText("Tab 2")).toBeInTheDocument();
    expect(screen.getByText("Tab 3")).toBeInTheDocument();
  });

  it("shows the default tab content", () => {
    renderTabs("tab1");
    expect(screen.getByText("Content 1")).toBeInTheDocument();
  });

  it("selects the default tab trigger", () => {
    renderTabs("tab1");
    const tab1 = screen.getByRole("tab", { name: "Tab 1" });
    expect(tab1).toHaveAttribute("data-state", "active");
  });

  it("clicking a tab shows its content", async () => {
    const user = userEvent.setup();
    renderTabs("tab1");
    await user.click(screen.getByRole("tab", { name: "Tab 2" }));
    expect(screen.getByText("Content 2")).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: "Tab 2" })).toHaveAttribute(
      "data-state",
      "active",
    );
  });

  it("hides previous tab content when switching", async () => {
    const user = userEvent.setup();
    renderTabs("tab1");
    await user.click(screen.getByRole("tab", { name: "Tab 2" }));
    expect(screen.queryByText("Content 1")).not.toBeInTheDocument();
  });

  it("renders tab triggers with tab role", () => {
    renderTabs();
    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(3);
  });

  it("merges className on TabsList", () => {
    render(
      <Tabs defaultValue="t1">
        <TabsList className="custom-list">
          <TabsTrigger value="t1">T1</TabsTrigger>
        </TabsList>
        <TabsContent value="t1">C1</TabsContent>
      </Tabs>,
    );
    const list = screen.getByRole("tablist");
    expect(list).toHaveClass("custom-list");
  });

  it("merges className on TabsTrigger", () => {
    render(
      <Tabs defaultValue="t1">
        <TabsList>
          <TabsTrigger value="t1" className="custom-trigger">
            T1
          </TabsTrigger>
        </TabsList>
        <TabsContent value="t1">C1</TabsContent>
      </Tabs>,
    );
    const trigger = screen.getByRole("tab");
    expect(trigger).toHaveClass("custom-trigger");
  });
});
