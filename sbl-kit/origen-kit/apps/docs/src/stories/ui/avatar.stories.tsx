import type { Meta, StoryObj } from "@storybook/react";
import { Avatar, AvatarFallback, AvatarImage } from "@origen-kit/ui";

const meta: Meta<typeof Avatar> = {
  title: "UI Components/Avatar",
  component: Avatar,
  parameters: {
    docs: {
      description: {
        component:
          "A user avatar built on Radix UI Avatar. Renders an image with a text fallback when the image fails to load or is not provided.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Avatar>;

export const WithImage: Story = {
  name: "With image",
  parameters: {
    playgroundCode: `import { Avatar, AvatarFallback, AvatarImage } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Avatar>
      <AvatarImage src="https://github.com/shadcn.png" alt="User avatar" />
      <AvatarFallback>UA</AvatarFallback>
    </Avatar>
  )
}`,
  },
  render: () => (
    <Avatar>
      <AvatarImage src="https://github.com/shadcn.png" alt="User avatar" />
      <AvatarFallback>UA</AvatarFallback>
    </Avatar>
  ),
};

export const FallbackOnly: Story = {
  name: "Fallback (no image)",
  parameters: {
    playgroundCode: `import { Avatar, AvatarFallback } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Avatar>
      <AvatarFallback>BK</AvatarFallback>
    </Avatar>
  )
}`,
  },
  render: () => (
    <Avatar>
      <AvatarFallback>BK</AvatarFallback>
    </Avatar>
  ),
};

export const Sizes: Story = {
  parameters: {
    playgroundCode: `import { Avatar, AvatarFallback } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="flex items-center gap-4">
      <Avatar className="h-6 w-6">
        <AvatarFallback className="text-xs">XS</AvatarFallback>
      </Avatar>
      <Avatar className="h-8 w-8">
        <AvatarFallback className="text-xs">SM</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>MD</AvatarFallback>
      </Avatar>
      <Avatar className="h-12 w-12">
        <AvatarFallback>LG</AvatarFallback>
      </Avatar>
      <Avatar className="h-16 w-16">
        <AvatarFallback>XL</AvatarFallback>
      </Avatar>
    </div>
  )
}`,
  },
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar className="h-6 w-6">
        <AvatarFallback className="text-xs">XS</AvatarFallback>
      </Avatar>
      <Avatar className="h-8 w-8">
        <AvatarFallback className="text-xs">SM</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>MD</AvatarFallback>
      </Avatar>
      <Avatar className="h-12 w-12">
        <AvatarFallback>LG</AvatarFallback>
      </Avatar>
      <Avatar className="h-16 w-16">
        <AvatarFallback>XL</AvatarFallback>
      </Avatar>
    </div>
  ),
};

export const Group: Story = {
  name: "Avatar group (stacked)",
  parameters: {
    playgroundCode: `import { Avatar, AvatarFallback } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="flex -space-x-2">
      {["AL", "MK", "RP", "JT"].map((initials) => (
        <Avatar key={initials} className="h-8 w-8 border-2 border-background">
          <AvatarFallback className="text-xs">{initials}</AvatarFallback>
        </Avatar>
      ))}
      <Avatar className="h-8 w-8 border-2 border-background">
        <AvatarFallback className="text-xs text-muted-foreground">+3</AvatarFallback>
      </Avatar>
    </div>
  )
}`,
  },
  render: () => (
    <div className="flex -space-x-2">
      {["AL", "MK", "RP", "JT"].map((initials) => (
        <Avatar key={initials} className="border-background h-8 w-8 border-2">
          <AvatarFallback className="text-xs">{initials}</AvatarFallback>
        </Avatar>
      ))}
      <Avatar className="border-background h-8 w-8 border-2">
        <AvatarFallback className="text-muted-foreground text-xs">
          +3
        </AvatarFallback>
      </Avatar>
    </div>
  ),
};

export const InContext: Story = {
  name: "In a user row",
  parameters: {
    playgroundCode: `import { Avatar, AvatarFallback, AvatarImage } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="flex items-center gap-3 max-w-xs">
      <Avatar>
        <AvatarImage src="https://github.com/shadcn.png" alt="User" />
        <AvatarFallback>BK</AvatarFallback>
      </Avatar>
      <div>
        <p className="text-sm font-medium leading-none">Balara Kumar</p>
        <p className="text-xs text-muted-foreground mt-1">balara@example.com</p>
      </div>
    </div>
  )
}`,
  },
  render: () => (
    <div className="flex max-w-xs items-center gap-3">
      <Avatar>
        <AvatarImage src="https://github.com/shadcn.png" alt="User" />
        <AvatarFallback>BK</AvatarFallback>
      </Avatar>
      <div>
        <p className="text-sm font-medium leading-none">Balara Kumar</p>
        <p className="text-muted-foreground mt-1 text-xs">balara@example.com</p>
      </div>
    </div>
  ),
};
