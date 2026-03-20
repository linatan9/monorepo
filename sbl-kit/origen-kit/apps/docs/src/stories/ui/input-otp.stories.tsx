import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
  InputOTPSeparator,
} from "@origen-kit/ui";

const meta: Meta<typeof InputOTP> = {
  title: "ui/InputOTP",
  component: InputOTP,
};

export default meta;
type Story = StoryObj<typeof InputOTP>;

export const Basic: Story = {
  parameters: {
    playgroundCode: `import * as React from "react"
import { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator } from "@origen-kit/ui"

export function Pattern() {
  const [value, setValue] = React.useState("")

  return (
    <InputOTP value={value} onChange={setValue} maxLength={6}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
        <InputOTPSlot index={2} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={3} />
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
  )
}`,
  },
  render: () => {
    const [value, setValue] = React.useState("");

    return (
      <div className="grid gap-3 p-6">
        <div className="text-muted-foreground text-sm">
          Enter the 6-digit code. Current value:{" "}
          <span className="text-foreground font-mono">{value || "—"}</span>
        </div>
        <InputOTP
          value={value}
          onChange={setValue}
          maxLength={6}
          aria-label="One-time password"
        >
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      </div>
    );
  },
};
