import type { Meta, StoryObj } from "@storybook/react";
import { PartnerCommunicationsPage } from "./PartnerCommunicationsPage";
import { partnerCommunicationsPlaygroundCode } from "./partner-communications.playground";

const meta: Meta<typeof PartnerCommunicationsPage> = {
  title: "Examples/Partner Portal/Communications",
  component: PartnerCommunicationsPage,
  parameters: {
    docs: {
      description: {
        component:
          "Partner communications hub displaying messages from team members and system notifications. Shows unread messages with blue background highlight. Built with Card components from @origen-kit/ui; MessageSquare icon from Lucide.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof PartnerCommunicationsPage>;

export const Default: Story = {
  parameters: {
    playgroundCode: partnerCommunicationsPlaygroundCode,
  },
};
