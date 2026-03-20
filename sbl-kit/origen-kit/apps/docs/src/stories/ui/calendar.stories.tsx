import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import type { DateRange } from "react-day-picker";

import { Calendar } from "@origen-kit/ui";

const meta: Meta<typeof Calendar> = {
  title: "ui/Calendar",
  component: Calendar,
  parameters: {
    docs: {
      description: {
        component:
          "Calendar primitive built on react-day-picker. For guidance, recipes, and implementation details, see the Docs tab.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Calendar>;

export const Single: Story = {
  parameters: {
    playgroundCode: `import * as React from "react"
import { Calendar } from "@origen-kit/ui"

export function Pattern() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())

  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      showOutsideDays
      className="rounded-lg border bg-card"
    />
  )
}`,
  },
  render: () => {
    const [date, setDate] = React.useState<Date | undefined>(new Date());

    return (
      <div className="flex min-h-[360px] items-start justify-center p-6">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          showOutsideDays
          className="bg-card rounded-lg border"
        />
      </div>
    );
  },
};

export const DropdownCaption: Story = {
  parameters: {
    playgroundCode: `import * as React from "react"
import { Calendar } from "@origen-kit/ui"

export function Pattern() {
  const [date, setDate] = React.useState<Date | undefined>(new Date())

  return (
    <Calendar
      mode="single"
      captionLayout="dropdown"
      selected={date}
      onSelect={setDate}
      showOutsideDays
      className="rounded-lg border bg-card"
    />
  )
}`,
  },
  render: () => {
    const [date, setDate] = React.useState<Date | undefined>(new Date());

    return (
      <div className="flex min-h-[360px] items-start justify-center p-6">
        <Calendar
          mode="single"
          captionLayout="dropdown"
          selected={date}
          onSelect={setDate}
          showOutsideDays
          className="bg-card rounded-lg border"
        />
      </div>
    );
  },
};

export const Range: Story = {
  parameters: {
    playgroundCode: `import * as React from "react"
import { Calendar } from "@origen-kit/ui"

export function Pattern() {
  const [range, setRange] = React.useState<{ from: Date; to?: Date } | undefined>()

  return (
    <Calendar
      mode="range"
      selected={range}
      onSelect={setRange}
      numberOfMonths={2}
      showOutsideDays
      className="rounded-lg border bg-card"
    />
  )
}`,
  },
  render: () => {
    const [range, setRange] = React.useState<DateRange | undefined>();

    return (
      <div className="flex min-h-[360px] items-start justify-center p-6">
        <Calendar
          mode="range"
          selected={range}
          onSelect={setRange}
          numberOfMonths={2}
          showOutsideDays
          className="bg-card rounded-lg border"
        />
      </div>
    );
  },
};
