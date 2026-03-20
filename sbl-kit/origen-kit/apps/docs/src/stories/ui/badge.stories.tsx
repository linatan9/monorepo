import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "@origen-kit/ui";

const meta: Meta<typeof Badge> = {
  title: "UI Components/Badge",
  component: Badge,
  parameters: {
    docs: {
      description: {
        component: "A small label for status, category, or count.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "secondary", "destructive", "outline"],
      description: "Visual style of the badge.",
    },
    children: {
      control: "text",
      description: "Badge label text.",
    },
  },
  args: {
    children: "Badge",
    variant: "default",
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Playground: Story = {
  parameters: {
    playgroundCode: `import { Badge } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Badge>Default</Badge>
  )
}`,
  },
  render: (args) => <Badge {...args} />,
};

export const Variants: Story = {
  name: "All variants",
  parameters: {
    playgroundCode: `import { Badge } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  )
}`,
  },
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  ),
};

export const TransactionStatus: Story = {
  name: "Transaction status",
  parameters: {
    playgroundCode: `import { Badge } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge variant="secondary">Completed</Badge>
      <Badge variant="outline">Pending</Badge>
      <Badge variant="destructive">Failed</Badge>
      <Badge variant="outline">Processing</Badge>
    </div>
  )
}`,
  },
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge variant="secondary">Completed</Badge>
      <Badge variant="outline">Pending</Badge>
      <Badge variant="destructive">Failed</Badge>
      <Badge variant="outline">Processing</Badge>
    </div>
  ),
};

export const InContext: Story = {
  name: "In a transaction row",
  parameters: {
    playgroundCode: `import { Badge } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="flex items-center justify-between rounded-lg border p-4 max-w-sm">
      <div>
        <p className="text-sm font-medium">ACH Transfer</p>
        <p className="text-xs text-muted-foreground">Mar 4, 2026</p>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium">$1,200.00</span>
        <Badge variant="secondary">Completed</Badge>
      </div>
    </div>
  )
}`,
  },
  render: () => (
    <div className="flex max-w-sm items-center justify-between rounded-lg border p-4">
      <div>
        <p className="text-sm font-medium">ACH Transfer</p>
        <p className="text-muted-foreground text-xs">Mar 4, 2026</p>
      </div>
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium">$1,200.00</span>
        <Badge variant="secondary">Completed</Badge>
      </div>
    </div>
  ),
};
