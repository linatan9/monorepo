import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";

import {
  Button,
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@origen-kit/ui";

const meta: Meta<typeof Command> = {
  title: "ui/Command",
  component: Command,
};

export default meta;
type Story = StoryObj<typeof Command>;

export const Basic: Story = {
  parameters: {
    playgroundCode: `import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Command className="max-w-md">
      <CommandInput placeholder="Type a command…" />
      <CommandList>
        <CommandEmpty>No results.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem>Calendar</CommandItem>
          <CommandItem>Search Emoji</CommandItem>
          <CommandItem>Calculator</CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Settings">
          <CommandItem>Profile</CommandItem>
          <CommandItem>Billing</CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  )
}`,
  },
  render: () => (
    <div className="mx-auto max-w-md p-6">
      <Command>
        <CommandInput placeholder="Type a command…" />
        <CommandList>
          <CommandEmpty>No results.</CommandEmpty>
          <CommandGroup heading="Suggestions">
            <CommandItem>Calendar</CommandItem>
            <CommandItem>Search Emoji</CommandItem>
            <CommandItem>Calculator</CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Settings">
            <CommandItem>Profile</CommandItem>
            <CommandItem>Billing</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  ),
};

export const Dialog: Story = {
  parameters: {
    playgroundCode: `import * as React from "react"
import { Button, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from "@origen-kit/ui"

export function Pattern() {
  const [open, setOpen] = React.useState(false)

  return (
    <div className="p-6">
      <div className="flex items-center justify-center">
        <Button onClick={() => setOpen(true)}>Open command palette</Button>
      </div>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search…" />
        <CommandList>
          <CommandEmpty>No results.</CommandEmpty>
          <CommandGroup heading="Navigation">
            <CommandItem onSelect={() => setOpen(false)}>Dashboard</CommandItem>
            <CommandItem onSelect={() => setOpen(false)}>Accounts</CommandItem>
            <CommandItem onSelect={() => setOpen(false)}>Transfers</CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Settings">
            <CommandItem onSelect={() => setOpen(false)}>Profile</CommandItem>
            <CommandItem onSelect={() => setOpen(false)}>Security</CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </div>
  )
}`,
  },
  render: () => {
    const [open, setOpen] = React.useState(false);

    return (
      <div className="p-6">
        <div className="flex items-center justify-center">
          <Button onClick={() => setOpen(true)}>Open command palette</Button>
        </div>
        <CommandDialog open={open} onOpenChange={setOpen}>
          <CommandInput placeholder="Search…" />
          <CommandList>
            <CommandEmpty>No results.</CommandEmpty>
            <CommandGroup heading="Navigation">
              <CommandItem onSelect={() => setOpen(false)}>
                Dashboard
              </CommandItem>
              <CommandItem onSelect={() => setOpen(false)}>
                Accounts
              </CommandItem>
              <CommandItem onSelect={() => setOpen(false)}>
                Transfers
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading="Settings">
              <CommandItem onSelect={() => setOpen(false)}>Profile</CommandItem>
              <CommandItem onSelect={() => setOpen(false)}>
                Security
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </CommandDialog>
      </div>
    );
  },
};
