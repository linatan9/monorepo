import type { Meta, StoryObj } from "@storybook/react";
import { PartnerDashboardPage } from "./PartnerDashboardPage";
import { partnerDashboardPlaygroundCode } from "./partner-dashboard.playground";

const meta: Meta<typeof PartnerDashboardPage> = {
  title: "Examples/Partner Portal/Dashboard",
  component: PartnerDashboardPage,
  parameters: {
    docs: {
      description: {
        component:
          "Partner dashboard overview: performance stats with 6 metrics (Applications, In Progress, Approved, Funded, Commissions, Conversion Rate), pipeline visualization with 5 stages, action items with priority badges, and advisor contact card with contact details and quick actions. Built with Card, Button, Badge from @origen-kit/ui; Lucide icons.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof PartnerDashboardPage>;

export const Default: Story = {
  parameters: {
    playgroundCode: partnerDashboardPlaygroundCode,
  },
};
