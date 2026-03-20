import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@origen-kit/ui";

const meta: Meta<typeof Accordion> = {
  title: "UI Components/Accordion",
  component: Accordion,
  parameters: {
    docs: {
      description: {
        component:
          "Collapsible disclosure panels built on Radix UI Accordion. Supports single and multiple open items.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Accordion>;

export const Single: Story = {
  name: "Single (only one open at a time)",
  parameters: {
    playgroundCode: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Accordion type="single" collapsible className="max-w-md w-full">
      <AccordionItem value="item-1">
        <AccordionTrigger>What payment methods are supported?</AccordionTrigger>
        <AccordionContent>
          We support ACH transfers, wire transfers, and debit cards.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>How long do transfers take?</AccordionTrigger>
        <AccordionContent>
          ACH transfers typically settle in 1–3 business days.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}`,
  },
  render: () => (
    <Accordion type="single" collapsible className="w-full max-w-md">
      <AccordionItem value="item-1">
        <AccordionTrigger>What payment methods are supported?</AccordionTrigger>
        <AccordionContent>
          We support ACH transfers, wire transfers, and debit cards. Credit card
          payments are not available for transfers.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>How long do transfers take?</AccordionTrigger>
        <AccordionContent>
          ACH transfers typically settle in 1–3 business days. Wire transfers
          sent before 3 PM ET arrive the same day.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>What are the transfer limits?</AccordionTrigger>
        <AccordionContent>
          Standard accounts have a $10,000 daily limit and a $50,000 monthly
          limit. Contact support to request a limit increase.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

export const Multiple: Story = {
  name: "Multiple (several open at once)",
  parameters: {
    playgroundCode: `import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Accordion type="multiple" className="max-w-md w-full">
      <AccordionItem value="item-1">
        <AccordionTrigger>Security settings</AccordionTrigger>
        <AccordionContent>
          Enable two-factor authentication for an extra layer of security on your account.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Notification preferences</AccordionTrigger>
        <AccordionContent>
          Choose how you receive alerts: email, SMS, or push notifications.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Connected accounts</AccordionTrigger>
        <AccordionContent>
          Link external bank accounts for easy transfers. Verification takes 1–2 business days.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}`,
  },
  render: () => (
    <Accordion type="multiple" className="w-full max-w-md">
      <AccordionItem value="item-1">
        <AccordionTrigger>Security settings</AccordionTrigger>
        <AccordionContent>
          Enable two-factor authentication for an extra layer of security on
          your account.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Notification preferences</AccordionTrigger>
        <AccordionContent>
          Choose how you receive alerts: email, SMS, or push notifications.
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Connected accounts</AccordionTrigger>
        <AccordionContent>
          Link external bank accounts for easy transfers. Verification takes 1–2
          business days.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};

export const Controlled: Story = {
  name: "Controlled (open via state)",
  parameters: {
    playgroundCode: `import * as React from "react"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@origen-kit/ui"

export function Pattern() {
  const [value, setValue] = React.useState<string>("item-1")

  return (
    <div className="space-y-3 max-w-md">
      <div className="flex gap-2 text-xs">
        {["item-1", "item-2", "item-3"].map((v) => (
          <button
            key={v}
            className="px-2 py-1 rounded border text-xs"
            onClick={() => setValue(v)}
          >
            Open {v}
          </button>
        ))}
      </div>
      <Accordion type="single" value={value} onValueChange={setValue} collapsible>
        <AccordionItem value="item-1">
          <AccordionTrigger>Profile</AccordionTrigger>
          <AccordionContent>Update your name and contact information.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-2">
          <AccordionTrigger>Security</AccordionTrigger>
          <AccordionContent>Manage your password and 2FA settings.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="item-3">
          <AccordionTrigger>Billing</AccordionTrigger>
          <AccordionContent>View invoices and manage your payment method.</AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}`,
  },
  render: () => {
    const [value, setValue] = React.useState<string>("item-1");
    return (
      <div className="max-w-md space-y-3">
        <div className="flex gap-2 text-xs">
          {["item-1", "item-2", "item-3"].map((v) => (
            <button
              key={v}
              className="rounded border px-2 py-1 text-xs"
              onClick={() => setValue(v)}
            >
              Open {v}
            </button>
          ))}
        </div>
        <Accordion
          type="single"
          value={value}
          onValueChange={setValue}
          collapsible
        >
          <AccordionItem value="item-1">
            <AccordionTrigger>Profile</AccordionTrigger>
            <AccordionContent>
              Update your name and contact information.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Security</AccordionTrigger>
            <AccordionContent>
              Manage your password and 2FA settings.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>Billing</AccordionTrigger>
            <AccordionContent>
              View invoices and manage your payment method.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    );
  },
};
