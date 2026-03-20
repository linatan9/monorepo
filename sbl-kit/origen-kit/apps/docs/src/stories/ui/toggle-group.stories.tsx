import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { ToggleGroup, ToggleGroupItem } from "@origen-kit/ui";
import {
  AlignCenter,
  AlignLeft,
  AlignRight,
  LayoutGrid,
  LayoutList,
  Table2,
} from "lucide-react";

const meta: Meta<typeof ToggleGroup> = {
  title: "UI Components/ToggleGroup",
  component: ToggleGroup,
  parameters: {
    docs: {
      description: {
        component:
          "A set of related toggle buttons built on Radix UI ToggleGroup. Supports single selection (radio-like) and multiple selection (checkbox-like).",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof ToggleGroup>;

export const Single: Story = {
  name: "Single selection",
  parameters: {
    playgroundCode: `import { ToggleGroup, ToggleGroupItem } from "@origen-kit/ui"
import { AlignCenter, AlignLeft, AlignRight } from "lucide-react"

export function Pattern() {
  return (
    <ToggleGroup type="single" defaultValue="center" aria-label="Alignment">
      <ToggleGroupItem value="left" aria-label="Left">
        <AlignLeft className="h-4 w-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Center">
        <AlignCenter className="h-4 w-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Right">
        <AlignRight className="h-4 w-4" />
      </ToggleGroupItem>
    </ToggleGroup>
  )
}`,
  },
  render: () => {
    const [value, setValue] = React.useState("list");
    return (
      <ToggleGroup
        type="single"
        value={value}
        onValueChange={(v) => v && setValue(v)}
        aria-label="View mode"
      >
        <ToggleGroupItem value="list" aria-label="List view">
          <LayoutList className="h-4 w-4" />
        </ToggleGroupItem>
        <ToggleGroupItem value="grid" aria-label="Grid view">
          <LayoutGrid className="h-4 w-4" />
        </ToggleGroupItem>
        <ToggleGroupItem value="table" aria-label="Table view">
          <Table2 className="h-4 w-4" />
        </ToggleGroupItem>
      </ToggleGroup>
    );
  },
};

export const Multiple: Story = {
  name: "Multiple selection",
  parameters: {
    playgroundCode: `import * as React from "react"
import { ToggleGroup, ToggleGroupItem } from "@origen-kit/ui"

export function Pattern() {
  const [values, setValues] = React.useState(["completed"])

  return (
    <div className="space-y-2">
      <ToggleGroup type="multiple" value={values} onValueChange={setValues} aria-label="Transaction status filter">
        <ToggleGroupItem value="completed">Completed</ToggleGroupItem>
        <ToggleGroupItem value="pending">Pending</ToggleGroupItem>
        <ToggleGroupItem value="failed">Failed</ToggleGroupItem>
      </ToggleGroup>
      <p className="text-xs text-muted-foreground">
        Showing: {values.length ? values.join(", ") : "none"}
      </p>
    </div>
  )
}`,
  },
  render: () => {
    const [values, setValues] = React.useState<string[]>(["completed"]);
    return (
      <div className="space-y-2">
        <ToggleGroup
          type="multiple"
          value={values}
          onValueChange={setValues}
          aria-label="Transaction status filter"
        >
          <ToggleGroupItem value="completed">Completed</ToggleGroupItem>
          <ToggleGroupItem value="pending">Pending</ToggleGroupItem>
          <ToggleGroupItem value="failed">Failed</ToggleGroupItem>
        </ToggleGroup>
        <p className="text-muted-foreground text-xs">
          Showing: {values.length ? values.join(", ") : "none"}
        </p>
      </div>
    );
  },
};

export const Outline: Story = {
  name: "Outline variant",
  parameters: {
    playgroundCode: `import { ToggleGroup, ToggleGroupItem } from "@origen-kit/ui"
import { AlignCenter, AlignLeft, AlignRight } from "lucide-react"

export function Pattern() {
  return (
    <ToggleGroup type="single" defaultValue="center" variant="outline" aria-label="Alignment">
      <ToggleGroupItem value="left" aria-label="Left"><AlignLeft className="h-4 w-4" /></ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Center"><AlignCenter className="h-4 w-4" /></ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Right"><AlignRight className="h-4 w-4" /></ToggleGroupItem>
    </ToggleGroup>
  )
}`,
  },
  render: () => (
    <ToggleGroup
      type="single"
      defaultValue="center"
      variant="outline"
      aria-label="Alignment"
    >
      <ToggleGroupItem value="left" aria-label="Left">
        <AlignLeft className="h-4 w-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="center" aria-label="Center">
        <AlignCenter className="h-4 w-4" />
      </ToggleGroupItem>
      <ToggleGroupItem value="right" aria-label="Right">
        <AlignRight className="h-4 w-4" />
      </ToggleGroupItem>
    </ToggleGroup>
  ),
};
