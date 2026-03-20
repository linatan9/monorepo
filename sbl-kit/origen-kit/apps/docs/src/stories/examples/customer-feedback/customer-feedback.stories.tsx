import type { Meta, StoryObj } from "@storybook/react";
import { CustomerFeedbackPage } from "./CustomerFeedbackPage";
import { customerFeedbackPlaygroundCode } from "./customer-feedback.playground";

const meta: Meta<typeof CustomerFeedbackPage> = {
  title: "Examples/Partner Portal/Customer Feedback",
  component: CustomerFeedbackPage,
  parameters: {
    docs: {
      description: {
        component:
          "Customer feedback review dashboard with filterable reviews: displays average rating with star visualization, total feedback count, sentiment breakdown (positive/neutral/negative), and interactive filters for search, category, and rating. Shows detailed feedback cards with customer info, star ratings, sentiment badges, and timestamps. Built with Card, Badge from @origen-kit/ui; Star, MessageSquare, Search icons from Lucide.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof CustomerFeedbackPage>;

export const Default: Story = {
  parameters: {
    playgroundCode: customerFeedbackPlaygroundCode,
  },
};
