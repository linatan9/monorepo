import type { Meta, StoryObj } from "@storybook/react";
import {
  Checkbox,
  Input,
  Label,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@origen-kit/ui";

const meta: Meta<typeof Label> = {
  title: "UI Components/Label",
  component: Label,
  parameters: {
    docs: {
      description: {
        component:
          "An accessible form label built on Radix UI Label. Automatically wires to the associated input when linked via htmlFor/id.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Label>;

export const Basic: Story = {
  parameters: {
    playgroundCode: `import { Input, Label } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="space-y-1.5 max-w-xs">
      <Label htmlFor="amount">Transfer amount</Label>
      <Input id="amount" placeholder="$0.00" />
    </div>
  )
}`,
  },
  render: () => (
    <div className="max-w-xs space-y-1.5">
      <Label htmlFor="amount">Transfer amount</Label>
      <Input id="amount" placeholder="$0.00" />
    </div>
  ),
};

export const Required: Story = {
  name: "Required field",
  parameters: {
    playgroundCode: `import { Input, Label } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="space-y-1.5 max-w-xs">
      <Label htmlFor="routing">
        Routing number <span className="text-destructive">*</span>
      </Label>
      <Input id="routing" placeholder="9-digit routing number" required />
    </div>
  )
}`,
  },
  render: () => (
    <div className="max-w-xs space-y-1.5">
      <Label htmlFor="routing">
        Routing number <span className="text-destructive">*</span>
      </Label>
      <Input id="routing" placeholder="9-digit routing number" required />
    </div>
  ),
};

export const WithSelect: Story = {
  name: "With Select",
  parameters: {
    playgroundCode: `import { Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="space-y-1.5 max-w-xs">
      <Label htmlFor="account-type">Account type</Label>
      <Select>
        <SelectTrigger id="account-type">
          <SelectValue placeholder="Select type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="checking">Checking</SelectItem>
          <SelectItem value="savings">Savings</SelectItem>
        </SelectContent>
      </Select>
    </div>
  )
}`,
  },
  render: () => (
    <div className="max-w-xs space-y-1.5">
      <Label htmlFor="account-type">Account type</Label>
      <Select>
        <SelectTrigger id="account-type">
          <SelectValue placeholder="Select type" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="checking">Checking</SelectItem>
          <SelectItem value="savings">Savings</SelectItem>
        </SelectContent>
      </Select>
    </div>
  ),
};

export const WithCheckbox: Story = {
  name: "With Checkbox",
  parameters: {
    playgroundCode: `import { Checkbox, Label } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" />
      <Label htmlFor="terms">I agree to the terms and conditions</Label>
    </div>
  )
}`,
  },
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" />
      <Label htmlFor="terms">I agree to the terms and conditions</Label>
    </div>
  ),
};

export const Disabled: Story = {
  parameters: {
    playgroundCode: `import { Input, Label } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="space-y-1.5 max-w-xs">
      <Label htmlFor="disabled-field" className="opacity-50">Disabled field</Label>
      <Input id="disabled-field" placeholder="Not editable" disabled />
    </div>
  )
}`,
  },
  render: () => (
    <div className="max-w-xs space-y-1.5">
      <Label htmlFor="disabled-field" className="opacity-50">
        Disabled field
      </Label>
      <Input id="disabled-field" placeholder="Not editable" disabled />
    </div>
  ),
};
