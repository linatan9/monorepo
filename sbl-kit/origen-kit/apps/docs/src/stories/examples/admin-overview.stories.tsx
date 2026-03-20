import type { Meta, StoryObj } from "@storybook/react";
import { TrendingUp, Shield } from "lucide-react";
import { Card, CardContent } from "@origen-kit/ui";
import { StatCard } from "@origen-kit/patterns";

const meta: Meta = {
  title: "Examples/Admin Portal/Overview",
  parameters: {
    docs: {
      description: {
        component:
          "Admin dashboard overview: four stat cards (Total Partners, Active Applications, Total Funded, Avg Processing Time) with values and change indicators, plus a welcome card. Built with Card, CardContent from @origen-kit/ui; StatCard from @origen-kit/patterns; Lucide icons.",
      },
    },
  },
};

export default meta;

type Story = StoryObj;

const statConfigs = [
  {
    label: "Total Partners",
    value: "47",
    change: "+12%",
    iconStyle: "linear-gradient(to bottom right, #2563eb, #4f46e5)",
  },
  {
    label: "Active Applications",
    value: "156",
    change: "+23%",
    iconStyle: "linear-gradient(to bottom right, #9333ea, #4f46e5)",
  },
  {
    label: "Total Funded",
    value: "$8.2M",
    change: "+18%",
    iconStyle: "linear-gradient(to bottom right, #059669, #16a34a)",
  },
  {
    label: "Avg Processing Time",
    value: "4.3d",
    change: "-15%",
    iconStyle: "linear-gradient(to bottom right, #d97706, #ea580c)",
  },
];

export const Default: Story = {
  parameters: {
    playgroundCode: `import { Card, CardContent } from "@origen-kit/ui"
import { StatCard } from "@origen-kit/patterns"
import { TrendingUp, Shield } from "lucide-react"

export function Pattern() {
  const statConfigs = [
    { label: "Total Partners", value: "47", change: "+12%", iconStyle: "linear-gradient(to bottom right, #2563eb, #4f46e5)" },
    { label: "Active Applications", value: "156", change: "+23%", iconStyle: "linear-gradient(to bottom right, #9333ea, #4f46e5)" },
    { label: "Total Funded", value: "$8.2M", change: "+18%", iconStyle: "linear-gradient(to bottom right, #059669, #16a34a)" },
    { label: "Avg Processing Time", value: "4.3d", change: "-15%", iconStyle: "linear-gradient(to bottom right, #d97706, #ea580c)" },
  ]
  return (
    <div className="space-y-8">
      <div className="grid gap-6" style={{ gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}>
        {statConfigs.map((stat, i) => (
          <StatCard
            key={i}
            label={stat.label}
            value={stat.value}
            change={stat.change + " this month"}
            icon={<TrendingUp />}
            iconBackgroundStyle={stat.iconStyle}
            className="border-border"
          />
        ))}
      </div>

      <Card className="border-2 border-border rounded-xl shadow-sm bg-card">
        <CardContent className="pt-8 px-8 pb-10 text-center">
          <Shield className="w-16 h-16 text-foreground/60 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-foreground mb-2">Welcome to Admin Portal</h3>
          <p className="text-muted-foreground">Manage partners, applications, and system settings from here.</p>
        </CardContent>
      </Card>
    </div>
  )
}`,
  },
  render: function AdminOverview() {
    return (
      <div className="space-y-8">
        <div
          className="grid gap-6"
          style={{ gridTemplateColumns: "repeat(4, minmax(0, 1fr))" }}
        >
          {statConfigs.map((stat, i) => (
            <StatCard
              key={i}
              label={stat.label}
              value={stat.value}
              change={`${stat.change} this month`}
              icon={<TrendingUp />}
              iconBackgroundStyle={stat.iconStyle}
              className="border-border"
            />
          ))}
        </div>

        <Card className="border-border bg-card rounded-xl border-2 shadow-sm">
          <CardContent className="px-8 pb-10 pt-8 text-center">
            <Shield className="text-foreground/60 mx-auto mb-4 h-16 w-16" />
            <h3 className="text-foreground mb-2 text-xl font-bold">
              Welcome to Admin Portal
            </h3>
            <p className="text-muted-foreground">
              Manage partners, applications, and system settings from here.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  },
};
