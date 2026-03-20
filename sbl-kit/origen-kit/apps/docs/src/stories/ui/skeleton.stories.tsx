import type { Meta, StoryObj } from "@storybook/react";
import { Skeleton } from "@origen-kit/ui";

const meta: Meta<typeof Skeleton> = {
  title: "UI Components/Skeleton",
  component: Skeleton,
  parameters: {
    docs: {
      description: {
        component:
          "An animated loading placeholder that mimics the shape of content before it loads.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Basic: Story = {
  parameters: {
    playgroundCode: `import { Skeleton } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="flex items-center gap-3 max-w-sm">
      <Skeleton className="h-10 w-10 rounded-full" />
      <div className="space-y-2 flex-1">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  )
}`,
  },
  render: () => (
    <div className="flex max-w-sm items-center gap-3">
      <Skeleton className="h-10 w-10 rounded-full" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  ),
};

export const CardSkeleton: Story = {
  name: "Account card skeleton",
  parameters: {
    playgroundCode: `import { Skeleton } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="max-w-sm rounded-lg border p-5 space-y-4">
      <div className="space-y-2">
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-8 w-1/2" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
      </div>
      <Skeleton className="h-9 w-full rounded-md" />
    </div>
  )
}`,
  },
  render: () => (
    <div className="max-w-sm space-y-4 rounded-lg border p-5">
      <div className="space-y-2">
        <Skeleton className="h-4 w-1/3" />
        <Skeleton className="h-8 w-1/2" />
      </div>
      <div className="space-y-2">
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-2/3" />
      </div>
      <Skeleton className="h-9 w-full rounded-md" />
    </div>
  ),
};

export const TableSkeleton: Story = {
  name: "Transaction table skeleton",
  parameters: {
    playgroundCode: `import { Skeleton } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="max-w-lg space-y-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="flex items-center gap-4 rounded-md border px-4 py-3">
          <Skeleton className="h-8 w-8 rounded-full" />
          <div className="space-y-1 flex-1">
            <Skeleton className="h-3.5 w-28" />
            <Skeleton className="h-3 w-20" />
          </div>
          <Skeleton className="h-5 w-16 rounded-full ml-auto" />
          <Skeleton className="h-4 w-20" />
        </div>
      ))}
    </div>
  )
}`,
  },
  render: () => (
    <div className="max-w-lg space-y-2">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-4 rounded-md border px-4 py-3"
        >
          <Skeleton className="h-8 w-8 rounded-full" />
          <div className="flex-1 space-y-1">
            <Skeleton className="h-3.5 w-28" />
            <Skeleton className="h-3 w-20" />
          </div>
          <Skeleton className="ml-auto h-5 w-16 rounded-full" />
          <Skeleton className="h-4 w-20" />
        </div>
      ))}
    </div>
  ),
};

export const StatCardsSkeleton: Story = {
  name: "Stat cards skeleton",
  parameters: {
    playgroundCode: `import { Skeleton } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="grid grid-cols-3 gap-4 max-w-xl">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="rounded-lg border p-4 space-y-3">
          <Skeleton className="h-3.5 w-2/3" />
          <Skeleton className="h-7 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      ))}
    </div>
  )
}`,
  },
  render: () => (
    <div className="grid max-w-xl grid-cols-3 gap-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="space-y-3 rounded-lg border p-4">
          <Skeleton className="h-3.5 w-2/3" />
          <Skeleton className="h-7 w-3/4" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      ))}
    </div>
  ),
};
