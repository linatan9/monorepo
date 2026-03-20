import type { Meta, StoryObj } from "@storybook/react";
import {
  Avatar,
  AvatarFallback,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Separator,
} from "@origen-kit/ui";
import { CalendarDays } from "lucide-react";

const meta: Meta<typeof HoverCard> = {
  title: "UI Components/HoverCard",
  component: HoverCard,
  parameters: {
    docs: {
      description: {
        component:
          "A hover/focus popup that shows supplementary information, built on Radix UI HoverCard. Not shown on touch devices.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof HoverCard>;

export const Basic: Story = {
  parameters: {
    playgroundCode: `import { HoverCard, HoverCardContent, HoverCardTrigger } from "@origen-kit/ui"

export function Pattern() {
  return (
    <HoverCard openDelay={150}>
      <HoverCardTrigger asChild>
        <a className="text-sm font-medium underline underline-offset-4 cursor-pointer" href="#">
          Hover for details
        </a>
      </HoverCardTrigger>
      <HoverCardContent className="w-72">
        <div className="space-y-1">
          <p className="text-sm font-medium">Preview card</p>
          <p className="text-sm text-muted-foreground">
            Use hover cards for supplementary information that aids context.
          </p>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}`,
  },
  render: () => (
    <HoverCard openDelay={150}>
      <HoverCardTrigger asChild>
        <a
          className="cursor-pointer text-sm font-medium underline underline-offset-4"
          href="#"
        >
          Hover for details
        </a>
      </HoverCardTrigger>
      <HoverCardContent className="w-72">
        <div className="space-y-1">
          <p className="text-sm font-medium">Preview card</p>
          <p className="text-muted-foreground text-sm">
            Use hover cards for supplementary information that aids context.
          </p>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
};

export const PayeeCard: Story = {
  name: "Payee preview",
  parameters: {
    playgroundCode: `import { Avatar, AvatarFallback, HoverCard, HoverCardContent, HoverCardTrigger, Separator } from "@origen-kit/ui"

export function Pattern() {
  return (
    <HoverCard openDelay={100}>
      <HoverCardTrigger asChild>
        <a className="text-sm font-medium underline underline-offset-4 cursor-pointer" href="#">
          Jane Doe
        </a>
      </HoverCardTrigger>
      <HoverCardContent className="w-72">
        <div className="flex gap-3">
          <Avatar>
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="space-y-1 flex-1">
            <p className="text-sm font-medium">Jane Doe</p>
            <p className="text-xs text-muted-foreground">jane.doe@example.com</p>
            <Separator className="my-2" />
            <p className="text-xs text-muted-foreground">Added Mar 2025 · 14 transfers</p>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}`,
  },
  render: () => (
    <HoverCard openDelay={100}>
      <HoverCardTrigger asChild>
        <a
          className="cursor-pointer text-sm font-medium underline underline-offset-4"
          href="#"
        >
          Jane Doe
        </a>
      </HoverCardTrigger>
      <HoverCardContent className="w-72">
        <div className="flex gap-3">
          <Avatar>
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <div className="flex-1 space-y-1">
            <p className="text-sm font-medium">Jane Doe</p>
            <p className="text-muted-foreground text-xs">
              jane.doe@example.com
            </p>
            <Separator className="my-2" />
            <div className="text-muted-foreground flex items-center gap-1 text-xs">
              <CalendarDays className="h-3 w-3" />
              <span>Added Mar 2025 · 14 transfers</span>
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
};

export const AccountPreview: Story = {
  name: "Account preview",
  parameters: {
    playgroundCode: `import { HoverCard, HoverCardContent, HoverCardTrigger } from "@origen-kit/ui"

export function Pattern() {
  return (
    <HoverCard openDelay={100}>
      <HoverCardTrigger asChild>
        <span className="text-sm font-mono underline underline-offset-4 cursor-pointer text-muted-foreground">
          ••••4821
        </span>
      </HoverCardTrigger>
      <HoverCardContent className="w-64">
        <div className="space-y-2 text-sm">
          <p className="font-medium">Checking account</p>
          <div className="space-y-1 text-muted-foreground">
            <div className="flex justify-between">
              <span>Routing</span><span className="font-mono">021000021</span>
            </div>
            <div className="flex justify-between">
              <span>Account</span><span className="font-mono">••••4821</span>
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}`,
  },
  render: () => (
    <HoverCard openDelay={100}>
      <HoverCardTrigger asChild>
        <span className="text-muted-foreground cursor-pointer font-mono text-sm underline underline-offset-4">
          ••••4821
        </span>
      </HoverCardTrigger>
      <HoverCardContent className="w-64">
        <div className="space-y-2 text-sm">
          <p className="font-medium">Checking account</p>
          <div className="text-muted-foreground space-y-1">
            <div className="flex justify-between">
              <span>Routing</span>
              <span className="font-mono">021000021</span>
            </div>
            <div className="flex justify-between">
              <span>Account</span>
              <span className="font-mono">••••4821</span>
            </div>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  ),
};
