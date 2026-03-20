import type { Meta, StoryObj } from "@storybook/react";
import { Input } from "@origen-kit/ui";

const meta: Meta<typeof Input> = {
  title: "UI Components/Input",
  component: Input,
  parameters: {
    docs: {
      description: {
        component:
          "A styled text input that extends the native `<input>` element. Pairs with `Label` and `FormField` for accessible labeled fields. Tailwind tokens drive color, borders, and focus states.",
      },
    },
  },
  argTypes: {
    type: {
      control: "select",
      options: [
        "text",
        "email",
        "password",
        "number",
        "search",
        "tel",
        "url",
        "file",
      ],
      description: "HTML input type.",
      table: { defaultValue: { summary: "text" } },
    },
    placeholder: { control: "text" },
    disabled: { control: "boolean" },
    readOnly: { control: "boolean" },
  },
  args: {
    placeholder: "Type something…",
    type: "text",
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  parameters: {
    playgroundCode: `import { Input } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Input placeholder="Type something…" className="max-w-sm" />
  )
}`,
  },
  render: (args) => <Input {...args} className="max-w-sm" />,
};

export const Types: Story = {
  name: "Input Types",
  parameters: {
    playgroundCode: `import { Input } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="grid max-w-sm gap-3">
      <Input type="text" placeholder="Text" />
      <Input type="email" placeholder="Email address" />
      <Input type="password" placeholder="Password" />
      <Input type="number" placeholder="Amount (0.00)" />
      <Input type="search" placeholder="Search transactions…" />
      <Input type="tel" placeholder="+1 (555) 000-0000" />
    </div>
  )
}`,
  },
  render: () => (
    <div className="grid max-w-sm gap-3">
      <Input type="text" placeholder="Text" />
      <Input type="email" placeholder="Email address" />
      <Input type="password" placeholder="Password" />
      <Input type="number" placeholder="Amount (0.00)" />
      <Input type="search" placeholder="Search transactions…" />
      <Input type="tel" placeholder="+1 (555) 000-0000" />
    </div>
  ),
};

export const States: Story = {
  parameters: {
    playgroundCode: `import { Input } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="grid max-w-sm gap-3">
      <Input placeholder="Default" />
      <Input placeholder="Disabled" disabled />
      <Input value="Read-only value" readOnly />
      <Input
        placeholder="Error state"
        className="border-destructive focus-visible:ring-destructive"
        aria-invalid="true"
      />
    </div>
  )
}`,
  },
  render: () => (
    <div className="grid max-w-sm gap-3">
      <Input placeholder="Default" />
      <Input placeholder="Disabled" disabled />
      <Input value="Read-only value" readOnly />
      <Input
        placeholder="Error state"
        className="border-destructive focus-visible:ring-destructive"
        aria-invalid="true"
      />
    </div>
  ),
};

export const Disabled: Story = {
  parameters: {
    playgroundCode: `import { Input } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Input placeholder="Disabled" disabled className="max-w-sm" />
  )
}`,
  },
  args: {
    disabled: true,
    placeholder: "Disabled",
  },
  render: (args) => <Input {...args} className="max-w-sm" />,
};

export const FileInput: Story = {
  name: "File Upload",
  parameters: {
    docs: {
      description: {
        story: 'Use `type="file"` with `accept` to restrict file formats.',
      },
    },
    playgroundCode: `import { Input } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Input type="file" className="max-w-sm" accept=".pdf,.csv" />
  )
}`,
  },
  render: () => <Input type="file" className="max-w-sm" accept=".pdf,.csv" />,
};

export const WithLabel: Story = {
  name: "With Label",
  parameters: {
    docs: {
      description: {
        story:
          "Always pair `Input` with a visible `<label>` or `Label` component. Use `htmlFor` + `id` for correct accessibility binding.",
      },
    },
    playgroundCode: `import { Input } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="grid max-w-sm gap-1.5">
      <label htmlFor="account-ref" className="text-sm font-medium leading-none">
        Account reference
      </label>
      <Input id="account-ref" placeholder="e.g. REF-20240001" />
      <p className="text-sm text-muted-foreground">Used to identify the account in reports.</p>
    </div>
  )
}`,
  },
  render: () => (
    <div className="grid max-w-sm gap-1.5">
      <label htmlFor="account-ref" className="text-sm font-medium leading-none">
        Account reference
      </label>
      <Input id="account-ref" placeholder="e.g. REF-20240001" />
      <p className="text-muted-foreground text-sm">
        Used to identify the account in reports.
      </p>
    </div>
  ),
};
