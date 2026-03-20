import type { Meta, StoryObj } from "@storybook/react";
import { ArrowRight, Plus, Trash2 } from "lucide-react";
import { Button } from "@origen-kit/ui";

const meta: Meta<typeof Button> = {
  title: "UI Components/Button",
  component: Button,
  parameters: {
    docs: {
      description: {
        component:
          "A clickable button with variants and sizes. Supports `asChild` to render as a polymorphic slot (e.g., wrapping an `<a>` element). Built on native `<button>` with CVA variants.",
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: [
        "default",
        "secondary",
        "outline",
        "destructive",
        "ghost",
        "link",
      ],
      description: "Visual style of the button.",
      table: { defaultValue: { summary: "default" } },
    },
    size: {
      control: "select",
      options: ["default", "sm", "lg", "icon"],
      description: "Size preset. Use `icon` for square icon-only buttons.",
      table: { defaultValue: { summary: "default" } },
    },
    asChild: {
      control: "boolean",
      description:
        "Merges props onto the immediate child element (via Radix Slot). Use to render as `<a>`, `<Link>`, etc.",
      table: { defaultValue: { summary: "false" } },
    },
    disabled: {
      control: "boolean",
      description: "Disables the button and removes pointer events.",
    },
  },
  args: {
    children: "Button",
    variant: "default",
    size: "default",
    disabled: false,
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Playground: Story = {
  parameters: {
    playgroundCode: `import { Button } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Button>Button</Button>
  )
}`,
  },
  render: (args) => <Button {...args} />,
};

export const Variants: Story = {
  parameters: {
    playgroundCode: `import { Button } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
    </div>
  )
}`,
  },
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
    </div>
  ),
};

export const Sizes: Story = {
  parameters: {
    playgroundCode: `import { Button } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Add item">+</Button>
    </div>
  )
}`,
  },
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <Button size="sm">Small</Button>
      <Button>Default</Button>
      <Button size="lg">Large</Button>
      <Button size="icon" aria-label="Add item">
        <Plus />
      </Button>
    </div>
  ),
};

export const WithIcon: Story = {
  name: "With Icon",
  parameters: {
    playgroundCode: `import { Button } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button>New transfer</Button>
      <Button variant="outline">View report</Button>
      <Button variant="destructive" size="sm">Delete</Button>
    </div>
  )
}`,
  },
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button>
        <Plus />
        New transfer
      </Button>
      <Button variant="outline">
        View report
        <ArrowRight />
      </Button>
      <Button variant="destructive" size="sm">
        <Trash2 />
        Delete
      </Button>
    </div>
  ),
};

export const Disabled: Story = {
  parameters: {
    playgroundCode: `import { Button } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button disabled>Default</Button>
      <Button variant="secondary" disabled>Secondary</Button>
      <Button variant="outline" disabled>Outline</Button>
      <Button variant="destructive" disabled>Destructive</Button>
    </div>
  )
}`,
  },
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Button disabled>Default</Button>
      <Button variant="secondary" disabled>
        Secondary
      </Button>
      <Button variant="outline" disabled>
        Outline
      </Button>
      <Button variant="destructive" disabled>
        Destructive
      </Button>
    </div>
  ),
};

export const AsChild: Story = {
  name: "AsChild (Polymorphic)",
  parameters: {
    playgroundCode: `import { Button } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Button asChild>
      <a href="https://example.com" target="_blank" rel="noreferrer">
        External link
      </a>
    </Button>
  )
}`,
    docs: {
      description: {
        story:
          "Use `asChild` to render the button styles on any element. The child element receives all button props and takes on the button's role and styling.",
      },
    },
  },
  render: () => (
    <Button asChild>
      <a href="https://example.com" target="_blank" rel="noreferrer">
        External link
      </a>
    </Button>
  ),
};
