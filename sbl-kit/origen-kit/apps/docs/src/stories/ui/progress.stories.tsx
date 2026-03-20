import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button, Progress } from "@origen-kit/ui";

const meta: Meta<typeof Progress> = {
  title: "UI Components/Progress",
  component: Progress,
  parameters: {
    docs: {
      description: {
        component:
          "A linear progress indicator built on Radix UI Progress. Use for file uploads, multi-step flows, and loading states.",
      },
    },
  },
  argTypes: {
    value: {
      control: { type: "range", min: 0, max: 100, step: 1 },
      description: "Progress value 0–100. Pass null for indeterminate.",
    },
  },
  args: {
    value: 60,
  },
};

export default meta;
type Story = StoryObj<typeof Progress>;

export const Basic: Story = {
  parameters: {
    playgroundCode: `import { Progress } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="max-w-sm space-y-2">
      <Progress value={60} />
      <div className="text-sm text-muted-foreground">60% complete</div>
    </div>
  )
}`,
  },
  render: (args) => (
    <div className="max-w-sm space-y-2">
      <Progress {...args} />
      <div className="text-muted-foreground text-sm">
        {args.value}% complete
      </div>
    </div>
  ),
};

export const Indeterminate: Story = {
  parameters: {
    playgroundCode: `import { Progress } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="max-w-sm space-y-2">
      <Progress value={undefined} />
      <div className="text-sm text-muted-foreground">Loading…</div>
    </div>
  )
}`,
  },
  render: () => (
    <div className="max-w-sm space-y-2">
      <Progress value={undefined} />
      <div className="text-muted-foreground text-sm">Loading…</div>
    </div>
  ),
};

export const Steps: Story = {
  name: "Step indicators",
  parameters: {
    playgroundCode: `import { Progress } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="max-w-sm space-y-4">
      {[
        { label: "Identity verification", value: 100 },
        { label: "Bank account linking", value: 66 },
        { label: "Document upload", value: 33 },
      ].map((step) => (
        <div key={step.label} className="space-y-1">
          <div className="flex justify-between text-sm">
            <span>{step.label}</span>
            <span className="text-muted-foreground">{step.value}%</span>
          </div>
          <Progress value={step.value} />
        </div>
      ))}
    </div>
  )
}`,
  },
  render: () => (
    <div className="max-w-sm space-y-4">
      {[
        { label: "Identity verification", value: 100 },
        { label: "Bank account linking", value: 66 },
        { label: "Document upload", value: 33 },
      ].map((step) => (
        <div key={step.label} className="space-y-1">
          <div className="flex justify-between text-sm">
            <span>{step.label}</span>
            <span className="text-muted-foreground">{step.value}%</span>
          </div>
          <Progress value={step.value} />
        </div>
      ))}
    </div>
  ),
};

export const Animated: Story = {
  name: "Animated (simulated upload)",
  parameters: {
    playgroundCode: `import * as React from "react"
import { Button, Progress } from "@origen-kit/ui"

export function Pattern() {
  const [value, setValue] = React.useState(0)
  const [running, setRunning] = React.useState(false)

  React.useEffect(() => {
    if (!running) return
    if (value >= 100) { setRunning(false); return }
    const t = setTimeout(() => setValue((v) => Math.min(v + 10, 100)), 200)
    return () => clearTimeout(t)
  }, [running, value])

  return (
    <div className="max-w-sm space-y-3">
      <Progress value={value} />
      <div className="flex items-center justify-between text-sm">
        <span className="text-muted-foreground">{value === 100 ? "Upload complete" : \`Uploading… \${value}%\`}</span>
        <Button
          size="sm"
          variant="outline"
          onClick={() => { setValue(0); setRunning(true); }}
        >
          {running ? "Running…" : "Restart"}
        </Button>
      </div>
    </div>
  )
}`,
  },
  render: () => {
    const [value, setValue] = React.useState(0);
    const [running, setRunning] = React.useState(false);

    React.useEffect(() => {
      if (!running) return;
      if (value >= 100) {
        setRunning(false);
        return;
      }
      const t = setTimeout(() => setValue((v) => Math.min(v + 10, 100)), 200);
      return () => clearTimeout(t);
    }, [running, value]);

    return (
      <div className="max-w-sm space-y-3">
        <Progress value={value} />
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            {value === 100 ? "Upload complete" : `Uploading… ${value}%`}
          </span>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setValue(0);
              setRunning(true);
            }}
          >
            {running ? "Running…" : "Restart"}
          </Button>
        </div>
      </div>
    );
  },
};
