import type { Meta, StoryObj } from "@storybook/react";
import {
  Calculator,
  Palette,
  TrendingUp,
  ArrowRight,
  Users,
  User,
} from "lucide-react";
import { Card, CardHeader, CardContent, CardTitle } from "@origen-kit/ui";

const meta: Meta = {
  title: "Examples/Partner Tools",
  parameters: {
    docs: {
      description: {
        component:
          "A partner tools landing page built with Card components and Lucide icons. Displays a grid of tool cards with gradient icon badges.",
      },
    },
  },
};

export default meta;

type Story = StoryObj;

function ToolCard({
  icon: Icon,
  title,
  description,
  badgeClass,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  badgeClass: string;
}) {
  return (
    <Card className="border-border hover:border-primary/30 h-full cursor-pointer border-2 transition-all">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className={badgeClass}>
            <Icon className="h-6 w-6 text-white" />
          </div>
          <ArrowRight className="text-muted-foreground h-5 w-5" />
        </div>
        <CardTitle className="mt-4">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}

export const Default: Story = {
  parameters: {
    playgroundCode: `import { Card, CardHeader, CardContent, CardTitle } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">Partner Tools</h2>
        <p className="text-muted-foreground">Access powerful tools to enhance your partnership experience</p>
      </div>
      <div className="grid grid-cols-3 gap-6">
        <Card className="border-2 border-border hover:border-primary/30 transition-all cursor-pointer h-full">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-[hsl(var(--accent-applications-from))] to-[hsl(var(--accent-applications-to))] flex items-center justify-center">
                <Calculator className="w-6 h-6 text-white" />
              </div>
              <ArrowRight className="w-5 h-5 text-muted-foreground" />
            </div>
            <CardTitle className="mt-4">Approval Simulator</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Estimate approval likelihood and get insights before submitting applications</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-border hover:border-primary/30 transition-all cursor-pointer h-full">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-[hsl(var(--accent-earned-from))] to-[hsl(var(--accent-earned-to))] flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <ArrowRight className="w-5 h-5 text-muted-foreground" />
            </div>
            <CardTitle className="mt-4">Performance Analytics</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">View detailed metrics, funding rates, commissions, and conversion insights</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-border hover:border-primary/30 transition-all cursor-pointer h-full">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-[hsl(var(--accent-conversion-from))] to-[hsl(var(--accent-conversion-to))] flex items-center justify-center">
                <Palette className="w-6 h-6 text-white" />
              </div>
              <ArrowRight className="w-5 h-5 text-muted-foreground" />
            </div>
            <CardTitle className="mt-4">Branding Studio</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Create your custom branded hero page with your logo, colors, and messaging</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-border hover:border-primary/30 transition-all cursor-pointer h-full">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-[hsl(var(--accent-commission-from))] to-[hsl(var(--accent-commission-to))] flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <ArrowRight className="w-5 h-5 text-muted-foreground" />
            </div>
            <CardTitle className="mt-4">Team Management</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">Manage team members, roles, and group assignments</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-border hover:border-primary/30 transition-all cursor-pointer h-full">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-[hsl(var(--accent-avatar-from))] to-[hsl(var(--accent-avatar-to))] flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <ArrowRight className="w-5 h-5 text-muted-foreground" />
            </div>
            <CardTitle className="mt-4">Partner Profile</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">View and manage your partner information, location, and services</p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}`,
  },
  render: () => (
    <div className="space-y-6">
      <div>
        <h2 className="text-foreground mb-2 text-2xl font-bold">
          Partner Tools
        </h2>
        <p className="text-muted-foreground">
          Access powerful tools to enhance your partnership experience
        </p>
      </div>
      <div className="grid grid-cols-3 gap-6">
        <ToolCard
          icon={Calculator}
          title="Approval Simulator"
          description="Estimate approval likelihood and get insights before submitting applications"
          badgeClass="w-12 h-12 rounded-lg bg-gradient-to-r from-[hsl(var(--accent-applications-from))] to-[hsl(var(--accent-applications-to))] flex items-center justify-center"
        />
        <ToolCard
          icon={TrendingUp}
          title="Performance Analytics"
          description="View detailed metrics, funding rates, commissions, and conversion insights"
          badgeClass="w-12 h-12 rounded-lg bg-gradient-to-r from-[hsl(var(--accent-earned-from))] to-[hsl(var(--accent-earned-to))] flex items-center justify-center"
        />
        <ToolCard
          icon={Palette}
          title="Branding Studio"
          description="Create your custom branded hero page with your logo, colors, and messaging"
          badgeClass="w-12 h-12 rounded-lg bg-gradient-to-r from-[hsl(var(--accent-conversion-from))] to-[hsl(var(--accent-conversion-to))] flex items-center justify-center"
        />
        <ToolCard
          icon={Users}
          title="Team Management"
          description="Manage team members, roles, and group assignments"
          badgeClass="w-12 h-12 rounded-lg bg-gradient-to-r from-[hsl(var(--accent-commission-from))] to-[hsl(var(--accent-commission-to))] flex items-center justify-center"
        />
        <ToolCard
          icon={User}
          title="Partner Profile"
          description="View and manage your partner information, location, and services"
          badgeClass="w-12 h-12 rounded-lg bg-gradient-to-r from-[hsl(var(--accent-avatar-from))] to-[hsl(var(--accent-avatar-to))] flex items-center justify-center"
        />
      </div>
    </div>
  ),
};
