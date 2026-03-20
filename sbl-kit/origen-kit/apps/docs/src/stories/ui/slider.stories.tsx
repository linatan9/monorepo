import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Slider } from "@origen-kit/ui";

const meta: Meta<typeof Slider> = {
  title: "UI Components/Slider",
  component: Slider,
  parameters: {
    docs: {
      description: {
        component:
          "A range input built on Radix UI Slider. Supports single thumb, range (two thumbs), custom steps, and min/max bounds.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Slider>;

export const SingleThumb: Story = {
  name: "Single thumb",
  parameters: {
    playgroundCode: `import * as React from "react"
import { Slider } from "@origen-kit/ui"

export function Pattern() {
  const [value, setValue] = React.useState([40])

  return (
    <div className="max-w-sm space-y-2">
      <Slider value={value} onValueChange={setValue} max={100} step={1} />
      <p className="text-sm text-muted-foreground">Value: {value[0]}</p>
    </div>
  )
}`,
  },
  render: () => {
    const [value, setValue] = React.useState<number[]>([40]);
    return (
      <div className="max-w-sm space-y-2">
        <Slider value={value} onValueChange={setValue} max={100} step={1} />
        <p className="text-muted-foreground text-sm">Value: {value[0]}</p>
      </div>
    );
  },
};

export const TransferAmount: Story = {
  name: "Transfer amount",
  parameters: {
    playgroundCode: `import * as React from "react"
import { Slider } from "@origen-kit/ui"

export function Pattern() {
  const [value, setValue] = React.useState([1000])
  const max = 10000

  return (
    <div className="max-w-sm space-y-3">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Transfer amount</span>
        <span className="font-bold tabular-nums">\${value[0].toLocaleString()}</span>
      </div>
      <Slider value={value} onValueChange={setValue} min={100} max={max} step={100} />
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>$100</span>
        <span>\${max.toLocaleString()}</span>
      </div>
    </div>
  )
}`,
  },
  render: () => {
    const [value, setValue] = React.useState<number[]>([1000]);
    const max = 10000;
    return (
      <div className="max-w-sm space-y-3">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Transfer amount</span>
          <span className="font-bold tabular-nums">
            ${value[0].toLocaleString()}
          </span>
        </div>
        <Slider
          value={value}
          onValueChange={setValue}
          min={100}
          max={max}
          step={100}
        />
        <div className="text-muted-foreground flex justify-between text-xs">
          <span>$100</span>
          <span>${max.toLocaleString()}</span>
        </div>
      </div>
    );
  },
};

export const Range: Story = {
  name: "Range (two thumbs)",
  parameters: {
    playgroundCode: `import * as React from "react"
import { Slider } from "@origen-kit/ui"

export function Pattern() {
  const [value, setValue] = React.useState([200, 2000])

  return (
    <div className="max-w-sm space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-muted-foreground">Amount range</span>
        <span className="font-medium tabular-nums">\${value[0].toLocaleString()} – \${value[1].toLocaleString()}</span>
      </div>
      <Slider value={value} onValueChange={setValue} min={0} max={10000} step={100} />
    </div>
  )
}`,
  },
  render: () => {
    const [value, setValue] = React.useState<number[]>([200, 2000]);
    return (
      <div className="max-w-sm space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Amount range</span>
          <span className="font-medium tabular-nums">
            ${value[0].toLocaleString()} – ${value[1].toLocaleString()}
          </span>
        </div>
        <Slider
          value={value}
          onValueChange={setValue}
          min={0}
          max={10000}
          step={100}
        />
      </div>
    );
  },
};

export const Disabled: Story = {
  parameters: {
    playgroundCode: `import { Slider } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="max-w-sm">
      <Slider defaultValue={[50]} disabled />
    </div>
  )
}`,
  },
  render: () => (
    <div className="max-w-sm">
      <Slider defaultValue={[50]} disabled />
    </div>
  ),
};
