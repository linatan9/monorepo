import type { Meta, StoryObj } from "@storybook/react";
import { CommissionsPage } from "./CommissionsPage";
import { commissionsPlaygroundCode } from "./commissions.playground";

const meta: Meta<typeof CommissionsPage> = {
  title: "Examples/Commissions",
  component: CommissionsPage,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Full-page Commissions dashboard. Demonstrates Card, Badge, Avatar, and Separator composed into a real UI pattern.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof CommissionsPage>;

export const Default: Story = {
  parameters: {
    playgroundCode: commissionsPlaygroundCode,
  },
};
