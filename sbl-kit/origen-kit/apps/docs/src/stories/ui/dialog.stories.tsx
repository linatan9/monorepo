import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  Input,
  Label,
} from "@origen-kit/ui";

const meta: Meta<typeof Dialog> = {
  title: "UI Components/Dialog",
  component: Dialog,
  parameters: {
    docs: {
      description: {
        component:
          "A modal dialog built on Radix UI Dialog. Traps focus within the overlay, closes on `Escape`, and blocks interaction with the page behind it. Use `open`/`onOpenChange` for controlled mode, or omit both for uncontrolled.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Dialog>;

export const Basic: Story = {
  parameters: {
    playgroundCode: `import * as React from "react"
import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@origen-kit/ui"

export function Pattern() {
  const [open, setOpen] = React.useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open dialog</Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Dialog title</DialogTitle>
            <DialogDescription>Short supporting text for the dialog.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button>Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}`,
  },
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Dialog title</DialogTitle>
          <DialogDescription>
            Short supporting text for the dialog.
          </DialogDescription>
        </DialogHeader>
        <div className="text-muted-foreground text-sm">
          Put your content here—forms, confirmations, and more.
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button>Confirm</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

export const ConfirmDelete: Story = {
  name: "Confirm Delete",
  parameters: {
    docs: {
      description: {
        story:
          'Use `variant="destructive"` on the confirm button for irreversible actions. Always include an explicit cancel path.',
      },
    },
    playgroundCode: `import * as React from "react"
import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@origen-kit/ui"

export function Pattern() {
  const [open, setOpen] = React.useState(false)

  return (
    <>
      <Button variant="destructive" onClick={() => setOpen(true)}>Delete account</Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete account</DialogTitle>
            <DialogDescription>
              This action cannot be undone. The account and all associated transaction data will be permanently removed.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button variant="destructive">Delete permanently</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}`,
  },
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="destructive">Delete account</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete account</DialogTitle>
          <DialogDescription>
            This action cannot be undone. The account and all associated
            transaction data will be permanently removed.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button variant="destructive">Delete permanently</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

export const WithForm: Story = {
  name: "With Form Fields",
  parameters: {
    playgroundCode: `import * as React from "react"
import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, Input, Label } from "@origen-kit/ui"

export function Pattern() {
  const [open, setOpen] = React.useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Edit beneficiary</Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Edit beneficiary</DialogTitle>
            <DialogDescription>
              Update the beneficiary details. Changes apply to future transfers only.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-2">
            <div className="grid gap-1.5">
              <Label htmlFor="bene-name">Full name</Label>
              <Input id="bene-name" defaultValue="Jane Doe" />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="bene-account">Account number</Label>
              <Input id="bene-account" defaultValue="••••4321" type="password" />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button>Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}`,
  },
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Edit beneficiary</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit beneficiary</DialogTitle>
          <DialogDescription>
            Update the beneficiary details. Changes apply to future transfers
            only.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-2">
          <div className="grid gap-1.5">
            <Label htmlFor="bene-name">Full name</Label>
            <Input id="bene-name" defaultValue="Jane Doe" />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="bene-account">Account number</Label>
            <Input id="bene-account" defaultValue="••••4321" type="password" />
          </div>
        </div>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button>Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
};

export const Controlled: Story = {
  name: "Controlled (open / onOpenChange)",
  parameters: {
    docs: {
      description: {
        story:
          "Pass `open` and `onOpenChange` to control the dialog from outside—useful for async flows where you open the dialog after a network request completes.",
      },
    },
    playgroundCode: `import * as React from "react"
import { Button, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@origen-kit/ui"

export function Pattern() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="flex items-center gap-4">
      <Button onClick={() => setOpen(true)}>Open externally</Button>
      <p className="text-sm text-muted-foreground">
        State: <code>{open ? "open" : "closed"}</code>
      </p>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Controlled dialog</DialogTitle>
            <DialogDescription>
              Opened and closed via external state—useful for async confirmation flows.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button onClick={() => setOpen(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}`,
  },
  render: () => {
    const [open, setOpen] = React.useState(false);
    return (
      <div className="flex items-center gap-4">
        <Button onClick={() => setOpen(true)}>Open externally</Button>
        <p className="text-muted-foreground text-sm">
          State: <code>{open ? "open" : "closed"}</code>
        </p>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Controlled dialog</DialogTitle>
              <DialogDescription>
                Opened and closed via external state—useful for async
                confirmation flows.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button onClick={() => setOpen(false)}>Close</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    );
  },
};
