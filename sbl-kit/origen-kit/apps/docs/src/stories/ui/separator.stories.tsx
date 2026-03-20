import type { Meta, StoryObj } from "@storybook/react";
import { Separator } from "@origen-kit/ui";

const meta: Meta<typeof Separator> = {
  title: "UI Components/Separator",
  component: Separator,
  parameters: {
    docs: {
      description: {
        component: "A visual or semantic divider built on Radix UI Separator.",
      },
    },
  },
  argTypes: {
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
      description: "Direction of the separator.",
    },
    decorative: {
      control: "boolean",
      description: "When true, renders as purely visual (no ARIA role).",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Separator>;

export const Horizontal: Story = {
  parameters: {
    playgroundCode: `import { Separator } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="max-w-sm space-y-4">
      <div className="text-sm font-medium">Section A</div>
      <Separator />
      <div className="text-sm font-medium">Section B</div>
    </div>
  )
}`,
  },
  render: () => (
    <div className="max-w-sm space-y-4">
      <div className="text-sm font-medium">Section A</div>
      <Separator />
      <div className="text-sm font-medium">Section B</div>
    </div>
  ),
};

export const Vertical: Story = {
  parameters: {
    playgroundCode: `import { Separator } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="flex h-8 items-center gap-4">
      <span className="text-sm">Dashboard</span>
      <Separator orientation="vertical" />
      <span className="text-sm">Transfers</span>
      <Separator orientation="vertical" />
      <span className="text-sm">Settings</span>
    </div>
  )
}`,
  },
  render: () => (
    <div className="flex h-8 items-center gap-4">
      <span className="text-sm">Dashboard</span>
      <Separator orientation="vertical" />
      <span className="text-sm">Transfers</span>
      <Separator orientation="vertical" />
      <span className="text-sm">Settings</span>
    </div>
  ),
};

export const InCard: Story = {
  name: "In a detail card",
  parameters: {
    playgroundCode: `import { Separator } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="max-w-sm rounded-lg border p-4 space-y-3">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">From</span>
        <span className="font-medium">Checking ••4821</span>
      </div>
      <Separator />
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">To</span>
        <span className="font-medium">John Smith</span>
      </div>
      <Separator />
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Amount</span>
        <span className="font-bold">$1,200.00</span>
      </div>
    </div>
  )
}`,
  },
  render: () => (
    <div className="max-w-sm space-y-3 rounded-lg border p-4">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">From</span>
        <span className="font-medium">Checking ••4821</span>
      </div>
      <Separator />
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">To</span>
        <span className="font-medium">John Smith</span>
      </div>
      <Separator />
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Amount</span>
        <span className="font-bold">$1,200.00</span>
      </div>
    </div>
  ),
};

export const InNavbar: Story = {
  name: "In a toolbar",
  parameters: {
    playgroundCode: `import { Separator } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="flex h-10 items-center gap-3 rounded-md border px-3">
      <span className="text-sm font-medium">Overview</span>
      <Separator orientation="vertical" className="h-4" />
      <span className="text-sm text-muted-foreground">Transactions</span>
      <Separator orientation="vertical" className="h-4" />
      <span className="text-sm text-muted-foreground">Reports</span>
    </div>
  )
}`,
  },
  render: () => (
    <div className="flex h-10 items-center gap-3 rounded-md border px-3">
      <span className="text-sm font-medium">Overview</span>
      <Separator orientation="vertical" className="h-4" />
      <span className="text-muted-foreground text-sm">Transactions</span>
      <Separator orientation="vertical" className="h-4" />
      <span className="text-muted-foreground text-sm">Reports</span>
    </div>
  ),
};
