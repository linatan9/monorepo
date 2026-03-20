import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import { useForm } from "react-hook-form";

import {
  Button,
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  Input,
} from "@origen-kit/ui";

const meta: Meta = {
  title: "ui/Form",
};

export default meta;
type Story = StoryObj;

type Values = { email: string; reference: string };

export const Basic: Story = {
  parameters: {
    playgroundCode: `import { useForm } from "react-hook-form"
import { Button, Form, FormControl, FormField, FormItem, FormLabel, FormMessage, Input } from "@origen-kit/ui"

export function Pattern() {
  const form = useForm({ defaultValues: { email: "" } })

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(() => {})} className="space-y-4 max-w-sm">
        <FormField
          control={form.control}
          name="email"
          rules={{ required: "Email is required" }}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="name@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  )
}`,
  },
  render: () => {
    const form = useForm<Values>({
      defaultValues: { email: "", reference: "" },
      mode: "onSubmit",
    });

    return (
      <div className="max-w-sm p-6">
        <Form {...form}>
          <form
            className="space-y-4"
            onSubmit={form.handleSubmit(() => {
              // noop for Storybook
            })}
          >
            <FormField
              control={form.control}
              name="email"
              rules={{
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email",
                },
              }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="name@example.com" {...field} />
                  </FormControl>
                  <FormDescription>
                    We’ll send updates to this address.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="reference"
              rules={{
                maxLength: { value: 32, message: "Max 32 characters" },
              }}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Reference (optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Invoice #1042" {...field} />
                  </FormControl>
                  <FormDescription>
                    Shown on receipts and statements.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit">Submit</Button>
          </form>
        </Form>
      </div>
    );
  },
};
