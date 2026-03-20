import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import {
  Label,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "@origen-kit/ui";

const meta: Meta<typeof Select> = {
  title: "UI Components/Select",
  component: Select,
  parameters: {
    docs: {
      description: {
        component:
          "A dropdown selector built on Radix UI Select. Supports grouping, disabled items, and both controlled (`value`/`onValueChange`) and uncontrolled (`defaultValue`) usage. Keyboard navigable with full ARIA support.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Select>;

export const Basic: Story = {
  parameters: {
    playgroundCode: `import * as React from "react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@origen-kit/ui"

export function Pattern() {
  const [value, setValue] = React.useState("")

  return (
    <div className="w-52">
      <Select value={value} onValueChange={setValue}>
        <SelectTrigger>
          <SelectValue placeholder="Select a currency" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="usd">USD – US Dollar</SelectItem>
          <SelectItem value="eur">EUR – Euro</SelectItem>
          <SelectItem value="gbp">GBP – British Pound</SelectItem>
          <SelectItem value="cad">CAD – Canadian Dollar</SelectItem>
        </SelectContent>
      </Select>
      <p className="text-sm text-muted-foreground mt-2">
        Selected: {value || "(none)"}
      </p>
    </div>
  )
}`,
  },
  render: () => (
    <div className="w-52">
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="Select a currency" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="usd">USD – US Dollar</SelectItem>
          <SelectItem value="eur">EUR – Euro</SelectItem>
          <SelectItem value="gbp">GBP – British Pound</SelectItem>
          <SelectItem value="cad">CAD – Canadian Dollar</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};

export const WithGroups: Story = {
  name: "With Groups",
  parameters: {
    playgroundCode: `import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="w-56">
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="Select account type" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Personal</SelectLabel>
            <SelectItem value="checking">Checking</SelectItem>
            <SelectItem value="savings">Savings</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Business</SelectLabel>
            <SelectItem value="business-checking">Business Checking</SelectItem>
            <SelectItem value="money-market">Money Market</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}`,
  },
  render: () => (
    <div className="w-56">
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="Select account type" />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectLabel>Personal</SelectLabel>
            <SelectItem value="checking">Checking</SelectItem>
            <SelectItem value="savings">Savings</SelectItem>
          </SelectGroup>
          <SelectSeparator />
          <SelectGroup>
            <SelectLabel>Business</SelectLabel>
            <SelectItem value="business-checking">Business Checking</SelectItem>
            <SelectItem value="money-market">Money Market</SelectItem>
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  ),
};

export const DisabledSelect: Story = {
  name: "Disabled",
  parameters: {
    playgroundCode: `import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="w-48">
      <Select disabled>
        <SelectTrigger>
          <SelectValue placeholder="Not available" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="opt">Option</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}`,
  },
  render: () => (
    <div className="w-48">
      <Select disabled>
        <SelectTrigger>
          <SelectValue placeholder="Not available" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="opt">Option</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};

export const DisabledItem: Story = {
  name: "Disabled Items",
  parameters: {
    playgroundCode: `import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="w-48">
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="Select status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="active">Active</SelectItem>
          <SelectItem value="pending">Pending</SelectItem>
          <SelectItem value="suspended" disabled>
            Suspended (restricted)
          </SelectItem>
          <SelectItem value="closed" disabled>
            Closed
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}`,
  },
  render: () => (
    <div className="w-48">
      <Select>
        <SelectTrigger>
          <SelectValue placeholder="Select status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="active">Active</SelectItem>
          <SelectItem value="pending">Pending</SelectItem>
          <SelectItem value="suspended" disabled>
            Suspended (restricted)
          </SelectItem>
          <SelectItem value="closed" disabled>
            Closed
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};

export const Controlled: Story = {
  name: "Controlled",
  parameters: {
    docs: {
      description: {
        story:
          "Use `value` + `onValueChange` for controlled mode. Use `defaultValue` for uncontrolled (form-native) mode.",
      },
    },
    playgroundCode: `import * as React from "react"
import { Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@origen-kit/ui"

export function Pattern() {
  const [value, setValue] = React.useState("")

  return (
    <div className="grid gap-3">
      <div className="flex items-center gap-3">
        <Label htmlFor="risk-select">Risk level</Label>
        <Select value={value} onValueChange={setValue}>
          <SelectTrigger id="risk-select" className="w-40">
            <SelectValue placeholder="Select level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="low">Low</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="high">High</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <p className="text-sm text-muted-foreground">
        Selected: <code className="font-mono">{value || "(none)"}</code>
      </p>
    </div>
  )
}`,
  },
  render: () => {
    const [value, setValue] = React.useState("");
    return (
      <div className="grid gap-3">
        <div className="flex items-center gap-3">
          <Label htmlFor="risk-select">Risk level</Label>
          <Select value={value} onValueChange={setValue}>
            <SelectTrigger id="risk-select" className="w-40">
              <SelectValue placeholder="Select level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <p className="text-muted-foreground text-sm">
          Selected: <code className="font-mono">{value || "(none)"}</code>
        </p>
      </div>
    );
  },
};

export const WithLabel: Story = {
  name: "With Label",
  parameters: {
    playgroundCode: `import { Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="grid max-w-xs gap-1.5">
      <Label htmlFor="report-period">Report period</Label>
      <Select defaultValue="30d">
        <SelectTrigger id="report-period">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="7d">Last 7 days</SelectItem>
          <SelectItem value="30d">Last 30 days</SelectItem>
          <SelectItem value="90d">Last 90 days</SelectItem>
          <SelectItem value="ytd">Year to date</SelectItem>
          <SelectItem value="custom">Custom range</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}`,
  },
  render: () => (
    <div className="grid max-w-xs gap-1.5">
      <Label htmlFor="report-period">Report period</Label>
      <Select defaultValue="30d">
        <SelectTrigger id="report-period">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="7d">Last 7 days</SelectItem>
          <SelectItem value="30d">Last 30 days</SelectItem>
          <SelectItem value="90d">Last 90 days</SelectItem>
          <SelectItem value="ytd">Year to date</SelectItem>
          <SelectItem value="custom">Custom range</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};
