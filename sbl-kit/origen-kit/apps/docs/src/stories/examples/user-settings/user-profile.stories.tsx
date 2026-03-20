import type { Meta, StoryObj } from "@storybook/react";
import { UserProfilePage } from "./UserProfilePage.tsx";
import { userProfilePlaygroundCode } from "./user-profile.playground.ts";

const meta: Meta<typeof UserProfilePage> = {
  title: "Examples/Dashboard/User Profile",
  component: UserProfilePage,
  parameters: {
    docs: {
      description: {
        component:
          "User settings showing profile and security settings, notifications and user applications. Built with Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Input, Label, Switch, Tabs, TabsContent, TabsList, TabsTrigger components from @origen-kit/ui;",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof UserProfilePage>;

export const Default: Story = {
  parameters: {
    playgroundCode: userProfilePlaygroundCode,
  },
  render: () => <UserProfilePage />,
};
