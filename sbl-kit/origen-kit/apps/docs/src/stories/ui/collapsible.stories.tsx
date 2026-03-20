import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Separator,
} from "@origen-kit/ui";
import { ChevronDown } from "lucide-react";

const meta: Meta<typeof Collapsible> = {
  title: "UI Components/Collapsible",
  component: Collapsible,
  parameters: {
    docs: {
      description: {
        component:
          "A primitive show/hide container built on Radix UI Collapsible. Use when you need a simple expand/collapse without the full Accordion pattern.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Collapsible>;

export const Controlled: Story = {
  parameters: {
    playgroundCode: `import * as React from "react"
import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger } from "@origen-kit/ui"

export function Pattern() {
  const [open, setOpen] = React.useState(false)

  return (
    <Collapsible open={open} onOpenChange={setOpen} className="max-w-sm space-y-2">
      <CollapsibleTrigger asChild>
        <Button variant="outline">{open ? "Hide" : "Show"} details</Button>
      </CollapsibleTrigger>
      <CollapsibleContent className="rounded-md border p-3 text-sm text-muted-foreground">
        Additional details are shown here when expanded.
      </CollapsibleContent>
    </Collapsible>
  )
}`,
  },
  render: () => {
    const [open, setOpen] = React.useState(false);
    return (
      <Collapsible
        open={open}
        onOpenChange={setOpen}
        className="max-w-sm space-y-2"
      >
        <CollapsibleTrigger asChild>
          <Button variant="outline">{open ? "Hide" : "Show"} details</Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="text-muted-foreground rounded-md border p-3 text-sm">
          Additional details are shown here when expanded.
        </CollapsibleContent>
      </Collapsible>
    );
  },
};

export const TransactionDetails: Story = {
  name: "Transaction details",
  parameters: {
    playgroundCode: `import * as React from "react"
import { Button, Collapsible, CollapsibleContent, CollapsibleTrigger, Separator } from "@origen-kit/ui"

export function Pattern() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="max-w-sm rounded-lg border">
      <div className="flex items-center justify-between p-4">
        <div>
          <p className="text-sm font-medium">ACH Transfer</p>
          <p className="text-xs text-muted-foreground">Mar 4, 2026</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-medium tabular-nums">-$1,200.00</span>
          <Collapsible open={open} onOpenChange={setOpen}>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" size="sm">Toggle</Button>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="fixed" />
            </CollapsibleContent>
          </Collapsible>
        </div>
      </div>
      {open && (
        <>
          <Separator />
          <div className="p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Reference</span>
              <span className="font-mono text-xs">TXN-00142</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">To</span>
              <span>John Smith</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status</span>
              <span className="text-green-600 font-medium">Completed</span>
            </div>
          </div>
        </>
      )}
    </div>
  )
}`,
  },
  render: () => {
    const [open, setOpen] = React.useState(false);
    return (
      <div className="max-w-sm rounded-lg border">
        <div className="flex items-center justify-between p-4">
          <div>
            <p className="text-sm font-medium">ACH Transfer</p>
            <p className="text-muted-foreground text-xs">Mar 4, 2026</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-medium tabular-nums">-$1,200.00</span>
            <Collapsible open={open} onOpenChange={setOpen}>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                  <ChevronDown
                    className={
                      "h-4 w-4 transition-transform " +
                      (open ? "rotate-180" : "")
                    }
                  />
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <div className="fixed" />
              </CollapsibleContent>
            </Collapsible>
          </div>
        </div>
        {open && (
          <>
            <Separator />
            <div className="space-y-2 p-4 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Reference</span>
                <span className="font-mono text-xs">TXN-00142</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">To</span>
                <span>John Smith</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status</span>
                <span className="font-medium text-green-600">Completed</span>
              </div>
            </div>
          </>
        )}
      </div>
    );
  },
};
