import type { Meta, StoryObj } from "@storybook/react";
import { Alert, AlertDescription, AlertTitle } from "@origen-kit/ui";
import { AlertCircle, AlertTriangle, CheckCircle2, Info } from "lucide-react";

const meta: Meta<typeof Alert> = {
  title: "UI Components/Alert",
  component: Alert,
  parameters: {
    docs: {
      description: {
        component:
          'Inline feedback container with role="alert". Supports default and destructive variants.',
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "destructive"],
      description: "Visual style of the alert.",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Default: Story = {
  parameters: {
    playgroundCode: `import { Alert, AlertDescription, AlertTitle } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Alert className="max-w-md">
      <AlertTitle>Identity verification pending</AlertTitle>
      <AlertDescription>
        Your account is under review. Transfers will be enabled once verification is complete.
      </AlertDescription>
    </Alert>
  )
}`,
  },
  render: () => (
    <Alert className="max-w-md">
      <Info className="h-4 w-4" />
      <AlertTitle>Identity verification pending</AlertTitle>
      <AlertDescription>
        Your account is under review. Transfers will be enabled once
        verification is complete.
      </AlertDescription>
    </Alert>
  ),
};

export const Destructive: Story = {
  parameters: {
    playgroundCode: `import { Alert, AlertDescription, AlertTitle } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Alert variant="destructive" className="max-w-md">
      <AlertTitle>Transfer failed</AlertTitle>
      <AlertDescription>
        Your transfer of $1,200.00 could not be processed. Please check your account balance and try again.
      </AlertDescription>
    </Alert>
  )
}`,
  },
  render: () => (
    <Alert variant="destructive" className="max-w-md">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>Transfer failed</AlertTitle>
      <AlertDescription>
        Your transfer of $1,200.00 could not be processed. Please check your
        account balance and try again.
      </AlertDescription>
    </Alert>
  ),
};

export const Success: Story = {
  name: "Success (custom styling)",
  parameters: {
    playgroundCode: `import { Alert, AlertDescription, AlertTitle } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Alert className="max-w-md border-green-500 text-green-700 [&>svg]:text-green-700">
      <AlertTitle>Transfer submitted</AlertTitle>
      <AlertDescription>
        $500.00 has been sent to John Smith and will arrive within 1–2 business days.
      </AlertDescription>
    </Alert>
  )
}`,
  },
  render: () => (
    <Alert className="max-w-md border-green-500 text-green-700 [&>svg]:text-green-700">
      <CheckCircle2 className="h-4 w-4" />
      <AlertTitle>Transfer submitted</AlertTitle>
      <AlertDescription>
        $500.00 has been sent to John Smith and will arrive within 1–2 business
        days.
      </AlertDescription>
    </Alert>
  ),
};

export const Warning: Story = {
  name: "Warning (custom styling)",
  parameters: {
    playgroundCode: `import { Alert, AlertDescription, AlertTitle } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Alert className="max-w-md border-yellow-500 text-yellow-700 [&>svg]:text-yellow-700">
      <AlertTitle>Daily limit approaching</AlertTitle>
      <AlertDescription>
        You've used $8,200 of your $10,000 daily transfer limit.
      </AlertDescription>
    </Alert>
  )
}`,
  },
  render: () => (
    <Alert className="max-w-md border-yellow-500 text-yellow-700 [&>svg]:text-yellow-700">
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle>Daily limit approaching</AlertTitle>
      <AlertDescription>
        You've used $8,200 of your $10,000 daily transfer limit.
      </AlertDescription>
    </Alert>
  ),
};

export const WithoutIcon: Story = {
  name: "Without icon",
  parameters: {
    playgroundCode: `import { Alert, AlertDescription, AlertTitle } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Alert className="max-w-md">
      <AlertTitle>Scheduled maintenance</AlertTitle>
      <AlertDescription>
        The platform will be unavailable on Sunday, Mar 8 from 2–4 AM UTC.
      </AlertDescription>
    </Alert>
  )
}`,
  },
  render: () => (
    <Alert className="max-w-md">
      <AlertTitle>Scheduled maintenance</AlertTitle>
      <AlertDescription>
        The platform will be unavailable on Sunday, Mar 8 from 2–4 AM UTC.
      </AlertDescription>
    </Alert>
  ),
};
