import type { Meta, StoryObj } from "@storybook/react";
import { CommunityPage } from "./CommunityPage";
import { communityPlaygroundCode } from "./community.playground";

const meta: Meta<typeof CommunityPage> = {
  title: "Examples/Community",
  component: CommunityPage,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Full-page Community hub. Demonstrates Card-based navigation, Tabs, Table, Progress, Button, Badge, and token-driven accents composed into a real UI.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof CommunityPage>;

export const Default: Story = {
  parameters: {
    playgroundCode: communityPlaygroundCode,
  },
};
