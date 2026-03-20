import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Label, RadioGroup, RadioGroupItem } from "@origen-kit/ui";

const meta: Meta<typeof RadioGroup> = {
  title: "UI Components/RadioGroup",
  component: RadioGroup,
  parameters: {
    docs: {
      description: {
        component:
          "A set of mutually exclusive options built on Radix UI Radio Group. Always pair RadioGroupItem with a Label.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof RadioGroup>;

export const Basic: Story = {
  parameters: {
    playgroundCode: `import { Label, RadioGroup, RadioGroupItem } from "@origen-kit/ui"

export function Pattern() {
  return (
    <RadioGroup defaultValue="ach" className="space-y-2">
      <div className="flex items-center gap-2">
        <RadioGroupItem value="ach" id="transfer-ach" />
        <Label htmlFor="transfer-ach">ACH transfer</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="wire" id="transfer-wire" />
        <Label htmlFor="transfer-wire">Wire transfer</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="instant" id="transfer-instant" />
        <Label htmlFor="transfer-instant">Instant transfer</Label>
      </div>
    </RadioGroup>
  )
}`,
  },
  render: () => (
    <RadioGroup defaultValue="ach" className="space-y-2">
      <div className="flex items-center gap-2">
        <RadioGroupItem value="ach" id="transfer-ach" />
        <Label htmlFor="transfer-ach">ACH transfer (1–3 business days)</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="wire" id="transfer-wire" />
        <Label htmlFor="transfer-wire">Wire transfer (same day)</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="instant" id="transfer-instant" />
        <Label htmlFor="transfer-instant">Instant transfer</Label>
      </div>
    </RadioGroup>
  ),
};

export const WithDescriptions: Story = {
  name: "With descriptions",
  parameters: {
    playgroundCode: `import { Label, RadioGroup, RadioGroupItem } from "@origen-kit/ui"

export function Pattern() {
  return (
    <RadioGroup defaultValue="standard" className="space-y-3">
      <div className="flex items-start gap-2">
        <RadioGroupItem value="standard" id="standard" className="mt-0.5" />
        <div>
          <Label htmlFor="standard" className="text-sm font-medium">Standard</Label>
          <p className="text-xs text-muted-foreground">ACH transfer · 1–3 business days · Free</p>
        </div>
      </div>
      <div className="flex items-start gap-2">
        <RadioGroupItem value="express" id="express" className="mt-0.5" />
        <div>
          <Label htmlFor="express" className="text-sm font-medium">Express</Label>
          <p className="text-xs text-muted-foreground">Same-day wire · Arrives today by 5 PM · $15 fee</p>
        </div>
      </div>
      <div className="flex items-start gap-2">
        <RadioGroupItem value="instant" id="instant" className="mt-0.5" />
        <div>
          <Label htmlFor="instant" className="text-sm font-medium">Instant</Label>
          <p className="text-xs text-muted-foreground">Real-time · Arrives in seconds · $2.50 fee</p>
        </div>
      </div>
    </RadioGroup>
  )
}`,
  },
  render: () => (
    <RadioGroup defaultValue="standard" className="space-y-3">
      {[
        {
          value: "standard",
          label: "Standard",
          description: "ACH transfer · 1–3 business days · Free",
        },
        {
          value: "express",
          label: "Express",
          description: "Same-day wire · Arrives today by 5 PM · $15 fee",
        },
        {
          value: "instant",
          label: "Instant",
          description: "Real-time · Arrives in seconds · $2.50 fee",
        },
      ].map((opt) => (
        <div key={opt.value} className="flex items-start gap-2">
          <RadioGroupItem value={opt.value} id={opt.value} className="mt-0.5" />
          <div>
            <Label htmlFor={opt.value} className="text-sm font-medium">
              {opt.label}
            </Label>
            <p className="text-muted-foreground text-xs">{opt.description}</p>
          </div>
        </div>
      ))}
    </RadioGroup>
  ),
};

export const Disabled: Story = {
  name: "With disabled option",
  parameters: {
    playgroundCode: `import { Label, RadioGroup, RadioGroupItem } from "@origen-kit/ui"

export function Pattern() {
  return (
    <RadioGroup defaultValue="ach" className="space-y-2">
      <div className="flex items-center gap-2">
        <RadioGroupItem value="ach" id="d-ach" />
        <Label htmlFor="d-ach">ACH transfer</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="wire" id="d-wire" disabled />
        <Label htmlFor="d-wire" className="text-muted-foreground">
          Wire transfer (not available for this account)
        </Label>
      </div>
    </RadioGroup>
  )
}`,
  },
  render: () => (
    <RadioGroup defaultValue="ach" className="space-y-2">
      <div className="flex items-center gap-2">
        <RadioGroupItem value="ach" id="d-ach" />
        <Label htmlFor="d-ach">ACH transfer</Label>
      </div>
      <div className="flex items-center gap-2">
        <RadioGroupItem value="wire" id="d-wire" disabled />
        <Label htmlFor="d-wire" className="text-muted-foreground">
          Wire transfer (not available for this account)
        </Label>
      </div>
    </RadioGroup>
  ),
};

export const Controlled: Story = {
  parameters: {
    playgroundCode: `import * as React from "react"
import { Label, RadioGroup, RadioGroupItem } from "@origen-kit/ui"

export function Pattern() {
  const [value, setValue] = React.useState("ach")

  return (
    <div className="space-y-3 max-w-xs">
      <RadioGroup value={value} onValueChange={setValue} className="space-y-2">
        <div className="flex items-center gap-2">
          <RadioGroupItem value="ach" id="c-ach" />
          <Label htmlFor="c-ach">ACH transfer</Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem value="wire" id="c-wire" />
          <Label htmlFor="c-wire">Wire transfer</Label>
        </div>
      </RadioGroup>
      <p className="text-xs text-muted-foreground">Selected: {value}</p>
    </div>
  )
}`,
  },
  render: () => {
    const [value, setValue] = React.useState("ach");
    return (
      <div className="max-w-xs space-y-3">
        <RadioGroup
          value={value}
          onValueChange={setValue}
          className="space-y-2"
        >
          <div className="flex items-center gap-2">
            <RadioGroupItem value="ach" id="c-ach" />
            <Label htmlFor="c-ach">ACH transfer</Label>
          </div>
          <div className="flex items-center gap-2">
            <RadioGroupItem value="wire" id="c-wire" />
            <Label htmlFor="c-wire">Wire transfer</Label>
          </div>
        </RadioGroup>
        <p className="text-muted-foreground text-xs">Selected: {value}</p>
      </div>
    );
  },
};
