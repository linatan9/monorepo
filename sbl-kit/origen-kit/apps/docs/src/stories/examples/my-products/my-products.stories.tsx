import type { Meta, StoryObj } from "@storybook/react";
import { MyProductsPage } from "./MyProductsPage.tsx";
import { myProductsPlaygroundCode } from "./my-products.playground.ts";

const meta: Meta<typeof MyProductsPage> = {
  title: "Examples/Dashboard/My Products",
  component: MyProductsPage,
  parameters: {
    docs: {
      description: {
        component:
          "User's products/loans details. Shows active loans, current applications and prev applications. Sidebar shows quick actions, upcoming payments and recent activities. Built with Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Label, Switch, Tabs, TabsContent, TabsList, TabsTrigger components from @origen-kit/ui;",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof MyProductsPage>;

export const Default: Story = {
  parameters: {
    playgroundCode: myProductsPlaygroundCode,
  },
  render: () => <MyProductsPage />,
};
