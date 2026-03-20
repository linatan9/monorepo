import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Label, Switch } from "@origen-kit/ui";

const meta: Meta<typeof Switch> = {
  title: "UI Components/Switch",
  component: Switch,
  parameters: {
    docs: {
      description: {
        component:
          "A binary toggle built on Radix UI Switch. Use for enabling/disabling settings where the change takes effect immediately.",
      },
    },
  },
  argTypes: {
    checked: {
      control: "boolean",
      description: "Controlled checked state.",
    },
    disabled: {
      control: "boolean",
      description: "Disables the switch.",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Switch>;

export const Basic: Story = {
  parameters: {
    playgroundCode: `import { Label, Switch } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="flex items-center gap-2">
      <Switch id="notifications" />
      <Label htmlFor="notifications">Enable notifications</Label>
    </div>
  )
}`,
  },
  render: () => (
    <div className="flex items-center gap-2">
      <Switch id="notifications" />
      <Label htmlFor="notifications">Enable notifications</Label>
    </div>
  ),
};

export const Disabled: Story = {
  parameters: {
    playgroundCode: `import { Label, Switch } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <Switch id="disabled-off" disabled />
        <Label htmlFor="disabled-off" className="text-muted-foreground">Disabled (off)</Label>
      </div>
      <div className="flex items-center gap-2">
        <Switch id="disabled-on" disabled checked />
        <Label htmlFor="disabled-on" className="text-muted-foreground">Disabled (on)</Label>
      </div>
    </div>
  )
}`,
  },
  render: () => (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <Switch id="disabled-off" disabled />
        <Label htmlFor="disabled-off" className="text-muted-foreground">
          Disabled (off)
        </Label>
      </div>
      <div className="flex items-center gap-2">
        <Switch id="disabled-on" disabled checked />
        <Label htmlFor="disabled-on" className="text-muted-foreground">
          Disabled (on)
        </Label>
      </div>
    </div>
  ),
};

export const Controlled: Story = {
  name: "Controlled",
  parameters: {
    playgroundCode: `import * as React from "react"
import { Label, Switch } from "@origen-kit/ui"

export function Pattern() {
  const [checked, setChecked] = React.useState(false)

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <Switch
          id="controlled"
          checked={checked}
          onCheckedChange={setChecked}
        />
        <Label htmlFor="controlled">
          Two-factor authentication is {checked ? "enabled" : "disabled"}
        </Label>
      </div>
      <p className="text-xs text-muted-foreground pl-9">
        {checked
          ? "Your account is protected with 2FA."
          : "Enable 2FA for extra security."}
      </p>
    </div>
  )
}`,
  },
  render: () => {
    const [checked, setChecked] = React.useState(false);
    return (
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Switch
            id="controlled"
            checked={checked}
            onCheckedChange={setChecked}
          />
          <Label htmlFor="controlled">
            Two-factor authentication is {checked ? "enabled" : "disabled"}
          </Label>
        </div>
        <p className="text-muted-foreground pl-9 text-xs">
          {checked
            ? "Your account is protected with 2FA."
            : "Enable 2FA for extra security."}
        </p>
      </div>
    );
  },
};

export const SettingsGroup: Story = {
  name: "Settings group",
  parameters: {
    playgroundCode: `import { Label, Switch } from "@origen-kit/ui"

export function Pattern() {
  const settings = [
    { id: "email-alerts", label: "Email alerts", description: "Receive alerts for failed transactions", defaultChecked: true },
    { id: "sms-alerts", label: "SMS alerts", description: "Get instant SMS for large transfers", defaultChecked: false },
    { id: "weekly-report", label: "Weekly report", description: "Summary of all account activity", defaultChecked: true },
  ]

  return (
    <div className="max-w-sm space-y-4">
      {settings.map((s) => (
        <div key={s.id} className="flex items-start justify-between gap-4">
          <div>
            <Label htmlFor={s.id} className="text-sm font-medium">{s.label}</Label>
            <p className="text-xs text-muted-foreground mt-0.5">{s.description}</p>
          </div>
          <Switch id={s.id} defaultChecked={s.defaultChecked} />
        </div>
      ))}
    </div>
  )
}`,
  },
  render: () => {
    const settings = [
      {
        id: "email-alerts",
        label: "Email alerts",
        description: "Receive alerts for failed transactions",
        defaultChecked: true,
      },
      {
        id: "sms-alerts",
        label: "SMS alerts",
        description: "Get instant SMS for large transfers",
        defaultChecked: false,
      },
      {
        id: "weekly-report",
        label: "Weekly report",
        description: "Summary of all account activity",
        defaultChecked: true,
      },
    ];
    return (
      <div className="max-w-sm space-y-4">
        {settings.map((s) => (
          <div key={s.id} className="flex items-start justify-between gap-4">
            <div>
              <Label htmlFor={s.id} className="text-sm font-medium">
                {s.label}
              </Label>
              <p className="text-muted-foreground mt-0.5 text-xs">
                {s.description}
              </p>
            </div>
            <Switch id={s.id} defaultChecked={s.defaultChecked} />
          </div>
        ))}
      </div>
    );
  },
};
