import type { Meta, StoryObj } from "@storybook/react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
} from "@origen-kit/ui";

const meta: Meta = {
  title: "UI Components/Overview",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Storybook is the development and documentation environment for `@origen-kit/ui`.\n\nUse the sidebar to browse **UI Components** and higher-level **Patterns** (compositions built from components).",
      },
    },
  },
};

export default meta;

type Story = StoryObj;

export const Preview: Story = {
  render: () => (
    <div className="space-y-8">
      <div className="flex items-center gap-3">
        <Badge>origen-kit</Badge>
        <span className="text-muted-foreground text-sm">
          UI Components + Patterns
        </span>
      </div>

      <Card className="max-w-lg">
        <CardHeader>
          <CardTitle>Quick preview</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button>Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="destructive">Destructive</Button>
          </div>
          <Input placeholder="Type something…" className="max-w-sm" />
        </CardContent>
      </Card>
    </div>
  ),
};
