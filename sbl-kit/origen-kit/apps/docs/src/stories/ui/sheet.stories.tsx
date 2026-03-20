import type { Meta, StoryObj } from "@storybook/react";
import {
  Button,
  Input,
  Label,
  Separator,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@origen-kit/ui";

const meta: Meta<typeof Sheet> = {
  title: "UI Components/Sheet",
  component: Sheet,
  parameters: {
    docs: {
      description: {
        component:
          "A side panel overlay built on Radix UI Dialog. Use for secondary workflows that complement the current view without navigating away.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Sheet>;

export const Right: Story = {
  name: "Right (default)",
  parameters: {
    playgroundCode: `import { Button, Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open sheet</Button>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Transfer details</SheetTitle>
          <SheetDescription>Review your transfer before submitting.</SheetDescription>
        </SheetHeader>
        <div className="py-4 text-sm text-muted-foreground">
          Sheet content goes here.
        </div>
        <SheetFooter>
          <Button variant="outline">Cancel</Button>
          <Button>Confirm</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}`,
  },
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open sheet</Button>
      </SheetTrigger>
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>Transfer details</SheetTitle>
          <SheetDescription>
            Review your transfer before submitting.
          </SheetDescription>
        </SheetHeader>
        <div className="space-y-3 py-4 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">From</span>
            <span className="font-medium">Checking ••4821</span>
          </div>
          <Separator />
          <div className="flex justify-between">
            <span className="text-muted-foreground">To</span>
            <span className="font-medium">Jane Doe</span>
          </div>
          <Separator />
          <div className="flex justify-between">
            <span className="text-muted-foreground">Amount</span>
            <span className="text-base font-bold">$2,500.00</span>
          </div>
        </div>
        <SheetFooter>
          <Button variant="outline">Cancel</Button>
          <Button>Confirm transfer</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
};

export const Left: Story = {
  parameters: {
    playgroundCode: `import { Button, Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open left</Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Navigation</SheetTitle>
        </SheetHeader>
        <nav className="mt-4 space-y-1">
          {["Dashboard", "Transfers", "Accounts", "Reports", "Settings"].map((item) => (
            <button key={item} className="w-full text-left px-3 py-2 rounded-md text-sm hover:bg-accent">{item}</button>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}`,
  },
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open left</Button>
      </SheetTrigger>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Navigation</SheetTitle>
        </SheetHeader>
        <nav className="mt-4 space-y-1">
          {["Dashboard", "Transfers", "Accounts", "Reports", "Settings"].map(
            (item) => (
              <button
                key={item}
                className="hover:bg-accent w-full rounded-md px-3 py-2 text-left text-sm"
              >
                {item}
              </button>
            ),
          )}
        </nav>
      </SheetContent>
    </Sheet>
  ),
};

export const FilterSheet: Story = {
  name: "Filter sheet",
  parameters: {
    playgroundCode: `import { Button, Input, Label, Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm">Filters</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Filter transactions</SheetTitle>
          <SheetDescription>Narrow down results by date range and amount.</SheetDescription>
        </SheetHeader>
        <div className="py-4 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="from-date">From date</Label>
            <Input id="from-date" type="date" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="to-date">To date</Label>
            <Input id="to-date" type="date" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="min-amt">Minimum amount</Label>
            <Input id="min-amt" placeholder="$0.00" />
          </div>
        </div>
        <SheetFooter>
          <Button variant="outline">Reset</Button>
          <Button>Apply filters</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}`,
  },
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm">
          Filters
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Filter transactions</SheetTitle>
          <SheetDescription>
            Narrow down results by date range and amount.
          </SheetDescription>
        </SheetHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-1.5">
            <Label htmlFor="from-date">From date</Label>
            <Input id="from-date" type="date" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="to-date">To date</Label>
            <Input id="to-date" type="date" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="min-amt">Minimum amount</Label>
            <Input id="min-amt" placeholder="$0.00" />
          </div>
        </div>
        <SheetFooter>
          <Button variant="outline">Reset</Button>
          <Button>Apply filters</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
};
