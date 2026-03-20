import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Button,
  Input,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Separator,
} from "@origen-kit/ui";
import { SlidersHorizontal } from "lucide-react";

const meta: Meta<typeof Popover> = {
  title: "UI Components/Popover",
  component: Popover,
  parameters: {
    docs: {
      description: {
        component:
          "A floating content panel triggered by a button, built on Radix UI Popover. Dismissible by clicking outside or pressing Escape.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Popover>;

export const Basic: Story = {
  parameters: {
    playgroundCode: `import { Button, Popover, PopoverContent, PopoverTrigger } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open popover</Button>
      </PopoverTrigger>
      <PopoverContent className="w-72">
        <div className="space-y-1">
          <p className="text-sm font-medium">Popover</p>
          <p className="text-sm text-muted-foreground">
            Use popovers for lightweight contextual UI that does not need a full dialog.
          </p>
        </div>
      </PopoverContent>
    </Popover>
  )
}`,
  },
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open popover</Button>
      </PopoverTrigger>
      <PopoverContent className="w-72">
        <div className="space-y-1">
          <p className="text-sm font-medium">Popover</p>
          <p className="text-muted-foreground text-sm">
            Use popovers for lightweight contextual UI that does not need a full
            dialog.
          </p>
        </div>
      </PopoverContent>
    </Popover>
  ),
};

export const FilterPopover: Story = {
  name: "Transaction filter",
  parameters: {
    playgroundCode: `import * as React from "react"
import { Button, Input, Label, Popover, PopoverContent, PopoverTrigger, Separator } from "@origen-kit/ui"

export function Pattern() {
  const [minAmount, setMinAmount] = React.useState("")
  const [maxAmount, setMaxAmount] = React.useState("")

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm">Filters</Button>
      </PopoverTrigger>
      <PopoverContent className="w-72">
        <div className="space-y-4">
          <p className="text-sm font-medium">Filter transactions</p>
          <Separator />
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="min" className="text-xs">Min amount</Label>
              <Input id="min" placeholder="$0" value={minAmount} onChange={(e) => setMinAmount(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="max" className="text-xs">Max amount</Label>
              <Input id="max" placeholder="Any" value={maxAmount} onChange={(e) => setMaxAmount(e.target.value)} />
            </div>
          </div>
          <div className="flex gap-2 pt-1">
            <Button size="sm" className="flex-1">Apply</Button>
            <Button size="sm" variant="outline" onClick={() => { setMinAmount(""); setMaxAmount(""); }}>Reset</Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}`,
  },
  render: () => {
    const [minAmount, setMinAmount] = React.useState("");
    const [maxAmount, setMaxAmount] = React.useState("");
    return (
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="outline" size="sm">
            <SlidersHorizontal className="mr-2 h-4 w-4" />
            Filters
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-72">
          <div className="space-y-4">
            <p className="text-sm font-medium">Filter transactions</p>
            <Separator />
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="min" className="text-xs">
                  Min amount
                </Label>
                <Input
                  id="min"
                  placeholder="$0"
                  value={minAmount}
                  onChange={(e) => setMinAmount(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="max" className="text-xs">
                  Max amount
                </Label>
                <Input
                  id="max"
                  placeholder="Any"
                  value={maxAmount}
                  onChange={(e) => setMaxAmount(e.target.value)}
                />
              </div>
            </div>
            <div className="flex gap-2 pt-1">
              <Button size="sm" className="flex-1">
                Apply
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  setMinAmount("");
                  setMaxAmount("");
                }}
              >
                Reset
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    );
  },
};

export const Sides: Story = {
  name: "Placement sides",
  parameters: {
    playgroundCode: `import { Button, Popover, PopoverContent, PopoverTrigger } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="flex flex-wrap gap-4 items-center justify-center p-12">
      {(["top", "bottom", "left", "right"]).map((side) => (
        <Popover key={side}>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm">{side}</Button>
          </PopoverTrigger>
          <PopoverContent side={side} className="w-40">
            <p className="text-xs text-muted-foreground">Opens to the {side}</p>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  )
}`,
  },
  render: () => (
    <div className="flex flex-wrap items-center justify-center gap-4 p-12">
      {(["top", "bottom", "left", "right"] as const).map((side) => (
        <Popover key={side}>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm">
              {side}
            </Button>
          </PopoverTrigger>
          <PopoverContent side={side} className="w-40">
            <p className="text-muted-foreground text-xs">Opens to the {side}</p>
          </PopoverContent>
        </Popover>
      ))}
    </div>
  ),
};
