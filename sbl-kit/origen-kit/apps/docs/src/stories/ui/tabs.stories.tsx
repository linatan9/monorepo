import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@origen-kit/ui";

const meta: Meta<typeof Tabs> = {
  title: "UI Components/Tabs",
  component: Tabs,
  parameters: {
    docs: {
      description: {
        component:
          "Tabbed navigation built on Radix UI Tabs. Keyboard navigable with Arrow keys. Use `defaultValue` for uncontrolled usage, or `value`/`onValueChange` for controlled usage. Only the active panel is visible; inactive panels remain mounted.",
      },
    },
  },
  argTypes: {
    defaultValue: {
      control: "text",
      description:
        "The value of the tab that should be active by default (uncontrolled).",
    },
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
      description: "The orientation of the tab list.",
      table: { defaultValue: { summary: "horizontal" } },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Tabs>;

export const Basic: Story = {
  parameters: {
    playgroundCode: `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Tabs defaultValue="overview" className="max-w-lg">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="transactions">Transactions</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="mt-4 text-sm text-muted-foreground">
        Account overview and balance summary.
      </TabsContent>
      <TabsContent value="transactions" className="mt-4 text-sm text-muted-foreground">
        Recent transaction history.
      </TabsContent>
      <TabsContent value="settings" className="mt-4 text-sm text-muted-foreground">
        Account preferences and notifications.
      </TabsContent>
    </Tabs>
  )
}`,
  },
  render: () => (
    <Tabs defaultValue="overview" className="max-w-lg">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="transactions">Transactions</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent
        value="overview"
        className="text-muted-foreground mt-4 text-sm"
      >
        Account overview and balance summary.
      </TabsContent>
      <TabsContent
        value="transactions"
        className="text-muted-foreground mt-4 text-sm"
      >
        Recent transaction history.
      </TabsContent>
      <TabsContent
        value="settings"
        className="text-muted-foreground mt-4 text-sm"
      >
        Account preferences and notifications.
      </TabsContent>
    </Tabs>
  ),
};

export const Controlled: Story = {
  name: "Controlled",
  parameters: {
    docs: {
      description: {
        story:
          "Use `value` + `onValueChange` to drive the active tab from external state—useful for URL-sync, wizard flows, or programmatic navigation.",
      },
    },
    playgroundCode: `import * as React from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@origen-kit/ui"

export function Pattern() {
  const [tab, setTab] = React.useState("overview")

  return (
    <div className="grid max-w-lg gap-3">
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="transactions">Transactions</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="mt-4 text-sm text-muted-foreground">
          Overview content.
        </TabsContent>
        <TabsContent value="transactions" className="mt-4 text-sm text-muted-foreground">
          Transactions content.
        </TabsContent>
        <TabsContent value="settings" className="mt-4 text-sm text-muted-foreground">
          Settings content.
        </TabsContent>
      </Tabs>
      <p className="text-xs text-muted-foreground">
        Active tab: <code>{tab}</code>
      </p>
    </div>
  )
}`,
  },
  render: () => {
    const [tab, setTab] = React.useState("overview");
    return (
      <div className="grid max-w-lg gap-3">
        <div className="flex gap-2">
          <button
            className="text-primary text-xs underline underline-offset-2"
            onClick={() => setTab("transactions")}
          >
            Jump to Transactions
          </button>
          <button
            className="text-primary text-xs underline underline-offset-2"
            onClick={() => setTab("settings")}
          >
            Jump to Settings
          </button>
        </div>
        <Tabs value={tab} onValueChange={setTab}>
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="transactions">Transactions</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
          <TabsContent
            value="overview"
            className="text-muted-foreground mt-4 text-sm"
          >
            Overview content.
          </TabsContent>
          <TabsContent
            value="transactions"
            className="text-muted-foreground mt-4 text-sm"
          >
            Transactions content.
          </TabsContent>
          <TabsContent
            value="settings"
            className="text-muted-foreground mt-4 text-sm"
          >
            Settings content.
          </TabsContent>
        </Tabs>
        <p className="text-muted-foreground text-xs">
          Active tab: <code>{tab}</code>
        </p>
      </div>
    );
  },
};

export const DisabledTab: Story = {
  name: "Disabled Tab",
  parameters: {
    docs: {
      description: {
        story:
          "Add `disabled` to a `TabsTrigger` to prevent activation. Consider adding a `Tooltip` to explain why the tab is unavailable.",
      },
    },
    playgroundCode: `import { Tabs, TabsContent, TabsList, TabsTrigger } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Tabs defaultValue="active" className="max-w-md">
      <TabsList>
        <TabsTrigger value="active">Active</TabsTrigger>
        <TabsTrigger value="pending">Pending</TabsTrigger>
        <TabsTrigger value="archived" disabled>
          Archived
        </TabsTrigger>
      </TabsList>
      <TabsContent value="active" className="mt-4 text-sm text-muted-foreground">
        Active accounts list.
      </TabsContent>
      <TabsContent value="pending" className="mt-4 text-sm text-muted-foreground">
        Pending approvals.
      </TabsContent>
      <TabsContent value="archived" className="mt-4 text-sm text-muted-foreground">
        Archived accounts (tab is disabled above).
      </TabsContent>
    </Tabs>
  )
}`,
  },
  render: () => (
    <Tabs defaultValue="active" className="max-w-md">
      <TabsList>
        <TabsTrigger value="active">Active</TabsTrigger>
        <TabsTrigger value="pending">Pending</TabsTrigger>
        <TabsTrigger value="archived" disabled>
          Archived
        </TabsTrigger>
      </TabsList>
      <TabsContent
        value="active"
        className="text-muted-foreground mt-4 text-sm"
      >
        Active accounts list.
      </TabsContent>
      <TabsContent
        value="pending"
        className="text-muted-foreground mt-4 text-sm"
      >
        Pending approvals.
      </TabsContent>
      <TabsContent
        value="archived"
        className="text-muted-foreground mt-4 text-sm"
      >
        Archived accounts (tab is disabled above).
      </TabsContent>
    </Tabs>
  ),
};
