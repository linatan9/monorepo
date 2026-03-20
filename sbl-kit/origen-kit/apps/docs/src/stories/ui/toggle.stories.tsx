import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Toggle } from "@origen-kit/ui";
import { Bell, BellOff, Star } from "lucide-react";

const meta: Meta<typeof Toggle> = {
  title: "UI Components/Toggle",
  component: Toggle,
  parameters: {
    docs: {
      description: {
        component:
          "A single pressed/unpressed button built on Radix UI Toggle. Use for binary feature toggles within a toolbar or inline setting.",
      },
    },
  },
  argTypes: {
    variant: { control: "select", options: ["default", "outline"] },
    size: { control: "select", options: ["default", "sm", "lg"] },
    pressed: { control: "boolean" },
    disabled: { control: "boolean" },
  },
};

export default meta;
type Story = StoryObj<typeof Toggle>;

export const Basic: Story = {
  parameters: {
    playgroundCode: `import { Toggle } from "@origen-kit/ui"
import { Star } from "lucide-react"

export function Pattern() {
  return (
    <Toggle aria-label="Toggle star">
      <Star className="h-4 w-4" />
    </Toggle>
  )
}`,
  },
  render: () => (
    <div className="flex gap-2">
      <Toggle aria-label="Default toggle">
        <Star className="h-4 w-4" />
      </Toggle>
      <Toggle variant="outline" aria-label="Outline toggle">
        <Star className="h-4 w-4" />
      </Toggle>
    </div>
  ),
};

export const WithText: Story = {
  name: "With text",
  parameters: {
    playgroundCode: `import { Toggle } from "@origen-kit/ui"
import { Star } from "lucide-react"

export function Pattern() {
  return (
    <div className="flex gap-2">
      <Toggle aria-label="Star transaction">
        <Star className="mr-1.5 h-4 w-4" /> Starred
      </Toggle>
      <Toggle variant="outline" aria-label="Star transaction">
        <Star className="mr-1.5 h-4 w-4" /> Starred
      </Toggle>
    </div>
  )
}`,
  },
  render: () => (
    <div className="flex gap-2">
      <Toggle aria-label="Star transaction">
        <Star className="mr-1.5 h-4 w-4" /> Starred
      </Toggle>
      <Toggle variant="outline" aria-label="Star transaction">
        <Star className="mr-1.5 h-4 w-4" /> Starred
      </Toggle>
    </div>
  ),
};

export const Controlled: Story = {
  parameters: {
    playgroundCode: `import * as React from "react"
import { Toggle } from "@origen-kit/ui"
import { Bell, BellOff } from "lucide-react"

export function Pattern() {
  const [muted, setMuted] = React.useState(false)

  return (
    <div className="flex items-center gap-3">
      <Toggle
        pressed={muted}
        onPressedChange={setMuted}
        aria-label="Toggle notifications"
        variant="outline"
      >
        {muted ? <BellOff className="h-4 w-4" /> : <Bell className="h-4 w-4" />}
      </Toggle>
      <span className="text-sm text-muted-foreground">
        Notifications {muted ? "muted" : "enabled"}
      </span>
    </div>
  )
}`,
  },
  render: () => {
    const [muted, setMuted] = React.useState(false);
    return (
      <div className="flex items-center gap-3">
        <Toggle
          pressed={muted}
          onPressedChange={setMuted}
          aria-label="Toggle notifications"
          variant="outline"
        >
          {muted ? (
            <BellOff className="h-4 w-4" />
          ) : (
            <Bell className="h-4 w-4" />
          )}
        </Toggle>
        <span className="text-muted-foreground text-sm">
          Notifications {muted ? "muted" : "enabled"}
        </span>
      </div>
    );
  },
};

export const Sizes: Story = {
  parameters: {
    playgroundCode: `import { Toggle } from "@origen-kit/ui"
import { Star } from "lucide-react"

export function Pattern() {
  return (
    <div className="flex items-center gap-2">
      <Toggle size="sm" aria-label="Small"><Star className="h-3 w-3" /></Toggle>
      <Toggle size="default" aria-label="Default"><Star className="h-4 w-4" /></Toggle>
      <Toggle size="lg" aria-label="Large"><Star className="h-5 w-5" /></Toggle>
    </div>
  )
}`,
  },
  render: () => (
    <div className="flex items-center gap-2">
      <Toggle size="sm" aria-label="Small">
        <Star className="h-3 w-3" />
      </Toggle>
      <Toggle size="default" aria-label="Default">
        <Star className="h-4 w-4" />
      </Toggle>
      <Toggle size="lg" aria-label="Large">
        <Star className="h-5 w-5" />
      </Toggle>
    </div>
  ),
};

export const Disabled: Story = {
  parameters: {
    playgroundCode: `import { Toggle } from "@origen-kit/ui"
import { Star } from "lucide-react"

export function Pattern() {
  return (
    <Toggle disabled aria-label="Disabled toggle">
      <Star className="h-4 w-4" />
    </Toggle>
  )
}`,
  },
  render: () => (
    <Toggle disabled aria-label="Disabled toggle">
      <Star className="h-4 w-4" />
    </Toggle>
  ),
};
