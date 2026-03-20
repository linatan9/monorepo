import type { Meta, StoryObj } from "@storybook/react";
import { VentureSpaceCustomerPage } from "./VentureSpaceCustomerPage";

const meta: Meta<typeof VentureSpaceCustomerPage> = {
  title: "Examples/Venture Space/Venture Space Customer",
  component: VentureSpaceCustomerPage,
  parameters: {
    docs: {
      description: {
        component:
          "Large Venture Space customer experience with onboarding modal workflow, capital raise configuration, deal impact panel, cap table preview, and strategy CTA. Built with current @origen-kit/ui components (Button, Card, Input, Label, Slider, Dialog patterns). No playground code.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof VentureSpaceCustomerPage>;

export const Default: Story = {};
