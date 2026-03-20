import type { Meta, StoryObj } from "@storybook/react";

import {
  Button,
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  Input,
  Label,
} from "@origen-kit/ui";

const meta: Meta<typeof Drawer> = {
  title: "ui/Drawer",
  component: Drawer,
};

export default meta;
type Story = StoryObj<typeof Drawer>;

export const Basic: Story = {
  parameters: {
    playgroundCode: `import * as React from "react"
import { Button, Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@origen-kit/ui"

export function Pattern() {
  const [open, setOpen] = React.useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open drawer</Button>
      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Transfer details</DrawerTitle>
            <DrawerDescription>Review and confirm before submitting.</DrawerDescription>
          </DrawerHeader>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button variant="outline">Cancel</Button>
            </DrawerClose>
            <Button>Confirm</Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </>
  )
}`,
  },
  render: () => (
    <div className="p-6">
      <Drawer>
        <DrawerTrigger asChild>
          <Button>Open drawer</Button>
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Transfer details</DrawerTitle>
            <DrawerDescription>
              Review and confirm before submitting.
            </DrawerDescription>
          </DrawerHeader>
          <div className="grid gap-4 p-4 pt-0">
            <div className="grid gap-2">
              <Label htmlFor="amount">Amount</Label>
              <Input id="amount" placeholder="$0.00" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="memo">Memo</Label>
              <Input id="memo" placeholder="Optional note" />
            </div>
          </div>
          <DrawerFooter>
            <DrawerClose asChild>
              <Button variant="outline">Cancel</Button>
            </DrawerClose>
            <DrawerClose asChild>
              <Button>Confirm</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  ),
};
