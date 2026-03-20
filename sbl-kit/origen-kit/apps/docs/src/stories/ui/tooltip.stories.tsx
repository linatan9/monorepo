import type { Meta, StoryObj } from "@storybook/react";
import { Download, HelpCircle, Info } from "lucide-react";
import {
  Button,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@origen-kit/ui";

const meta: Meta<typeof Tooltip> = {
  title: "UI Components/Tooltip",
  component: Tooltip,
  parameters: {
    docs: {
      description: {
        component:
          "A hover/focus tooltip built on Radix UI Tooltip. Requires `TooltipProvider` as an ancestor (typically placed once at app root). Opens on hover and keyboard focus; closes on `Escape` or blur. Use for short supplemental labels—never for critical information.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Tooltip>;

export const Basic: Story = {
  parameters: {
    playgroundCode: `import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@origen-kit/ui"

export function Pattern() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Hover me</Button>
        </TooltipTrigger>
        <TooltipContent>Helpful context</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}`,
  },
  render: () => (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Hover me</Button>
        </TooltipTrigger>
        <TooltipContent>Helpful context</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
};

export const Sides: Story = {
  name: "Placement (side)",
  parameters: {
    docs: {
      description: {
        story:
          "Control where the tooltip appears using the `side` prop on `TooltipContent`. Radix automatically flips the placement if there is insufficient space.",
      },
    },
    playgroundCode: `import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@origen-kit/ui"

export function Pattern() {
  return (
    <TooltipProvider>
      <div className="flex flex-wrap items-center justify-center gap-6 min-h-28">
        {(["top", "right", "bottom", "left"]).map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger asChild>
              <Button variant="outline" size="sm">
                {side}
              </Button>
            </TooltipTrigger>
            <TooltipContent side={side}>Tooltip on {side}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  )
}`,
  },
  render: () => (
    <TooltipProvider>
      <div className="flex min-h-28 flex-wrap items-center justify-center gap-6">
        {(["top", "right", "bottom", "left"] as const).map((side) => (
          <Tooltip key={side}>
            <TooltipTrigger asChild>
              <Button variant="outline" size="sm">
                {side}
              </Button>
            </TooltipTrigger>
            <TooltipContent side={side}>Tooltip on {side}</TooltipContent>
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  ),
};

export const OnIconButton: Story = {
  name: "Icon Button Labels",
  parameters: {
    docs: {
      description: {
        story:
          "Icon-only buttons must have accessible labels. Use `TooltipContent` as the visible label and set `aria-label` on the button for screen readers. Both convey the same intent.",
      },
    },
    playgroundCode: `import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@origen-kit/ui"
import { Download, HelpCircle, Info } from "lucide-react"

export function Pattern() {
  return (
    <TooltipProvider>
      <div className="flex gap-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="View help">
              <HelpCircle className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>View help</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Download statement">
              <Download className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Download statement</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="More information">
              <Info className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>More information</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  )
}`,
  },
  render: () => (
    <TooltipProvider>
      <div className="flex gap-2">
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="View help">
              <HelpCircle className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>View help</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="Download statement">
              <Download className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>Download statement</TooltipContent>
        </Tooltip>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="More information">
              <Info className="h-4 w-4" />
            </Button>
          </TooltipTrigger>
          <TooltipContent>More information</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  ),
};

export const WithDelay: Story = {
  name: "Custom Delay",
  parameters: {
    docs: {
      description: {
        story:
          "Set `delayDuration` on `TooltipProvider` to adjust the hover-to-open delay in milliseconds. Default is 700 ms.",
      },
    },
    playgroundCode: `import { Button, Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@origen-kit/ui"

export function Pattern() {
  return (
    <TooltipProvider delayDuration={800}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Hover (800 ms delay)</Button>
        </TooltipTrigger>
        <TooltipContent>This tooltip has an 800 ms hover delay.</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  )
}`,
  },
  render: () => (
    <TooltipProvider delayDuration={800}>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button variant="outline">Hover (800 ms delay)</Button>
        </TooltipTrigger>
        <TooltipContent>This tooltip has an 800 ms hover delay.</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ),
};
