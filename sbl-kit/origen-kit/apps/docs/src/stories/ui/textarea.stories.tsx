import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Label, Textarea } from "@origen-kit/ui";

const meta: Meta<typeof Textarea> = {
  title: "UI Components/Textarea",
  component: Textarea,
  parameters: {
    docs: {
      description: {
        component:
          "A styled multiline text input. Use for notes, descriptions, and free-form text fields.",
      },
    },
  },
  argTypes: {
    placeholder: { control: "text" },
    disabled: { control: "boolean" },
    rows: { control: { type: "number", min: 2, max: 12 } },
  },
  args: {
    placeholder: "Write something…",
    rows: 4,
  },
};

export default meta;
type Story = StoryObj<typeof Textarea>;

export const Default: Story = {
  parameters: {
    playgroundCode: `import { Textarea } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Textarea placeholder="Write something…" rows={4} className="max-w-md" />
  )
}`,
  },
  render: (args) => <Textarea {...args} className="max-w-md" />,
};

export const WithLabel: Story = {
  name: "With label",
  parameters: {
    playgroundCode: `import { Label, Textarea } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="max-w-md space-y-1.5">
      <Label htmlFor="memo">Transfer memo</Label>
      <Textarea
        id="memo"
        placeholder="Add a note for the recipient (optional)"
        rows={3}
      />
    </div>
  )
}`,
  },
  render: () => (
    <div className="max-w-md space-y-1.5">
      <Label htmlFor="memo">Transfer memo</Label>
      <Textarea
        id="memo"
        placeholder="Add a note for the recipient (optional)"
        rows={3}
      />
    </div>
  ),
};

export const WithError: Story = {
  name: "Error state",
  parameters: {
    playgroundCode: `import { Label, Textarea } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="max-w-md space-y-1.5">
      <Label htmlFor="memo-error">Transfer memo</Label>
      <Textarea
        id="memo-error"
        className="border-destructive focus-visible:ring-destructive"
        placeholder="Add a note…"
        rows={3}
        defaultValue="This memo is too long and exceeds the 140 character limit for ACH transfers, which will cause the transaction to be rejected by the receiving bank."
      />
      <p className="text-xs text-destructive">Memo must be 140 characters or fewer.</p>
    </div>
  )
}`,
  },
  render: () => (
    <div className="max-w-md space-y-1.5">
      <Label htmlFor="memo-error">Transfer memo</Label>
      <Textarea
        id="memo-error"
        className="border-destructive focus-visible:ring-destructive"
        placeholder="Add a note…"
        rows={3}
        defaultValue="This memo is too long and exceeds the 140 character limit for ACH transfers, which will cause the transaction to be rejected by the receiving bank."
      />
      <p className="text-destructive text-xs">
        Memo must be 140 characters or fewer.
      </p>
    </div>
  ),
};

export const Disabled: Story = {
  parameters: {
    playgroundCode: `import { Textarea } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Textarea
      disabled
      placeholder="Not editable"
      className="max-w-md"
      rows={3}
    />
  )
}`,
  },
  render: () => (
    <Textarea
      disabled
      placeholder="Not editable"
      className="max-w-md"
      rows={3}
    />
  ),
};

export const WithCharCount: Story = {
  name: "With character counter",
  parameters: {
    playgroundCode: `import * as React from "react"
import { Label, Textarea } from "@origen-kit/ui"

export function Pattern() {
  const [value, setValue] = React.useState("")
  const max = 140
  const remaining = max - value.length

  return (
    <div className="max-w-md space-y-1.5">
      <Label htmlFor="memo-count">Transfer memo</Label>
      <Textarea
        id="memo-count"
        value={value}
        onChange={(e) => setValue(e.target.value.slice(0, max))}
        placeholder="Add a note for the recipient…"
        rows={3}
      />
      <p className={\`text-xs text-right \${remaining < 20 ? "text-destructive" : "text-muted-foreground"}\`}>
        {remaining} characters remaining
      </p>
    </div>
  )
}`,
  },
  render: () => {
    const [value, setValue] = React.useState("");
    const max = 140;
    const remaining = max - value.length;
    return (
      <div className="max-w-md space-y-1.5">
        <Label htmlFor="memo-count">Transfer memo</Label>
        <Textarea
          id="memo-count"
          value={value}
          onChange={(e) => setValue(e.target.value.slice(0, max))}
          placeholder="Add a note for the recipient…"
          rows={3}
        />
        <p
          className={`text-right text-xs ${remaining < 20 ? "text-destructive" : "text-muted-foreground"}`}
        >
          {remaining} characters remaining
        </p>
      </div>
    );
  },
};
