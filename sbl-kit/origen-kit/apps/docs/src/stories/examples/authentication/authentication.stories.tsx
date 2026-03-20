import type { Meta, StoryObj } from "@storybook/react";
import { AuthenticationPage } from "./AuthenticationPage";
import { authenticationPlaygroundCode } from "./authentication.playground";

const meta: Meta<typeof AuthenticationPage> = {
  title: "Examples/Authentication",
  component: AuthenticationPage,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Complete authentication flow with three views: Get Started (social login + email signup), Sign In (LoginCard with email/password), and Sign Up (registration form). Users can switch between views seamlessly.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof AuthenticationPage>;

export const Default: Story = {
  // render: () => <AuthenticationPage />,
  parameters: {
    playgroundCode: authenticationPlaygroundCode,
  },
};
