import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { Checkbox, Label } from "@origen-kit/ui";

const meta: Meta<typeof Checkbox> = {
  title: "UI Components/Checkbox",
  component: Checkbox,
  parameters: {
    docs: {
      description: {
        component:
          'A binary toggle input built on Radix UI Checkbox. Supports `checked`/`onCheckedChange` (controlled), `defaultChecked` (uncontrolled), and `checked="indeterminate"` for partial-select states. Always pair with a `Label` for accessibility.',
      },
    },
  },
  argTypes: {
    checked: {
      control: "select",
      options: [true, false, "indeterminate"],
      description:
        'Controlled checked state. Use `defaultChecked` for uncontrolled mode. `"indeterminate"` renders a dash indicator.',
    },
    disabled: {
      control: "boolean",
      description: "Disables the checkbox.",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Checkbox>;

export const Basic: Story = {
  parameters: {
    playgroundCode: `import { Checkbox, Label } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" />
      <Label htmlFor="terms">Accept terms and conditions</Label>
    </div>
  )
}`,
  },
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="terms" />
      <Label htmlFor="terms">Accept terms and conditions</Label>
    </div>
  ),
};

export const Disabled: Story = {
  parameters: {
    playgroundCode: `import { Checkbox, Label } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Checkbox id="disabled-unchecked" disabled />
        <Label htmlFor="disabled-unchecked" className="text-muted-foreground">
          Disabled unchecked
        </Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="disabled-checked" disabled defaultChecked />
        <Label htmlFor="disabled-checked" className="text-muted-foreground">
          Disabled checked
        </Label>
      </div>
    </div>
  )
}`,
  },
  render: () => (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Checkbox id="disabled-unchecked" disabled />
        <Label htmlFor="disabled-unchecked" className="text-muted-foreground">
          Disabled unchecked
        </Label>
      </div>
      <div className="flex items-center gap-2">
        <Checkbox id="disabled-checked" disabled defaultChecked />
        <Label htmlFor="disabled-checked" className="text-muted-foreground">
          Disabled checked
        </Label>
      </div>
    </div>
  ),
};

export const Indeterminate: Story = {
  name: "Indeterminate",
  parameters: {
    playgroundCode: `import { Checkbox, Label } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="flex items-center gap-2">
      <Checkbox id="indeterminate" checked="indeterminate" />
      <Label htmlFor="indeterminate">Select all (partial selection)</Label>
    </div>
  )
}`,
    docs: {
      description: {
        story:
          'Set `checked="indeterminate"` to show a dash indicator. Use this for "select all" controls when only some items in a group are selected.',
      },
    },
  },
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="indeterminate" checked="indeterminate" />
      <Label htmlFor="indeterminate">Select all (partial selection)</Label>
    </div>
  ),
};

export const Controlled: Story = {
  name: "Controlled",
  parameters: {
    playgroundCode: `import * as React from "react"
import { Checkbox, Label } from "@origen-kit/ui"

export function Pattern() {
  const [checked, setChecked] = React.useState(false)

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <Checkbox
          id="controlled"
          checked={checked}
          onCheckedChange={(v) => setChecked(v === true)}
        />
        <Label htmlFor="controlled">Enable two-factor authentication</Label>
      </div>
      <p className="text-sm text-muted-foreground ml-6">
        State: <code>{checked ? "checked" : "unchecked"}</code>
      </p>
    </div>
  )
}`,
    docs: {
      description: {
        story:
          "Use `checked` + `onCheckedChange` to drive the state from outside. `onCheckedChange` receives `boolean | 'indeterminate'`.",
      },
    },
  },
  render: () => {
    const [checked, setChecked] = React.useState(false);
    return (
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <Checkbox
            id="controlled"
            checked={checked}
            onCheckedChange={(v) => setChecked(v === true)}
          />
          <Label htmlFor="controlled">Enable two-factor authentication</Label>
        </div>
        <p className="text-muted-foreground ml-6 text-sm">
          State: <code>{checked ? "checked" : "unchecked"}</code>
        </p>
      </div>
    );
  },
};

export const Group: Story = {
  name: "Permission Group",
  parameters: {
    playgroundCode: `import * as React from "react"
import { Checkbox, Label } from "@origen-kit/ui"

export function Pattern() {
  const permissions = [
    { id: "read", label: "View accounts and balances" },
    { id: "transfer", label: "Initiate transfers" },
    { id: "admin", label: "Manage users and settings" },
    { id: "export", label: "Export statements", disabled: true },
  ]
  const [selected, setSelected] = React.useState<string[]>(["read"])

  const toggle = (id: string) =>
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    )

  return (
    <fieldset className="grid gap-3">
      <legend className="text-sm font-medium mb-1">Permissions</legend>
      {permissions.map(({ id, label, disabled }) => (
        <div key={id} className="flex items-center gap-2">
          <Checkbox
            id={id}
            checked={selected.includes(id)}
            onCheckedChange={() => toggle(id)}
            disabled={disabled}
          />
          <Label htmlFor={id} className={disabled ? "text-muted-foreground" : ""}>
            {label}
          </Label>
        </div>
      ))}
    </fieldset>
  )
}`,
    docs: {
      description: {
        story:
          "Wrap a set of checkboxes in a `<fieldset>` with a `<legend>` for grouped choices. Track selected IDs in state for bulk operations.",
      },
    },
  },
  render: () => {
    const permissions = [
      { id: "read", label: "View accounts and balances" },
      { id: "transfer", label: "Initiate transfers" },
      { id: "admin", label: "Manage users and settings" },
      { id: "export", label: "Export statements", disabled: true },
    ];
    const [selected, setSelected] = React.useState<string[]>(["read"]);

    const toggle = (id: string) =>
      setSelected((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
      );

    return (
      <fieldset className="grid gap-3">
        <legend className="mb-1 text-sm font-medium">Permissions</legend>
        {permissions.map(({ id, label, disabled }) => (
          <div key={id} className="flex items-center gap-2">
            <Checkbox
              id={id}
              checked={selected.includes(id)}
              onCheckedChange={() => toggle(id)}
              disabled={disabled}
            />
            <Label
              htmlFor={id}
              className={disabled ? "text-muted-foreground" : ""}
            >
              {label}
            </Label>
          </div>
        ))}
      </fieldset>
    );
  },
};
