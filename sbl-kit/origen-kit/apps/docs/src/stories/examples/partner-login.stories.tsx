import React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  ArrowRight,
  LayoutDashboard,
  Shield,
  TrendingUp,
  Users,
} from "lucide-react";
import { Button, Card, CardContent, Input, Label } from "@origen-kit/ui";

const meta: Meta = {
  title: "Examples/Partner Login",
  parameters: {
    docs: {
      description: {
        component:
          "A partner login layout with demo credentials and feature callouts, inspired by the prototype but wired only to Origen Kit components.",
      },
    },
  },
};

export default meta;

type Story = StoryObj;

function PartnerLoginPage() {
  const [email, setEmail] = React.useState("admin@demo.com");
  const [password, setPassword] = React.useState("demo123");
  const [submitted, setSubmitted] = React.useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  const features = [
    {
      icon: LayoutDashboard,
      title: "Unified partner hub",
      description: "One login for applications, documents, and performance.",
    },
    {
      icon: TrendingUp,
      title: "Real-time analytics",
      description:
        "See funding volume, approvals, and commissions at a glance.",
    },
    {
      icon: Users,
      title: "Team-ready",
      description: "Invite teammates and control who sees which deals.",
    },
    {
      icon: Shield,
      title: "Secure by default",
      description: "SSO-ready, least-privilege roles, and audit history.",
    },
  ];

  return (
    <div className="via-background flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50 px-4 py-10">
      <div className="w-full max-w-5xl space-y-10">
        <div className="space-y-2 text-center">
          <div className="flex items-center justify-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-xl font-bold text-white shadow-md">
              L
            </div>
            <div className="text-left">
              <p className="text-muted-foreground text-xs uppercase tracking-wide">
                Lendistry Origen
              </p>
              <p className="text-foreground text-xl font-semibold">
                Partner Portal
              </p>
            </div>
          </div>
          <p className="text-muted-foreground text-sm">
            Use demo credentials to explore the full partner experience.
          </p>
        </div>

        <div className="grid items-start gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <Card className="border-2 border-indigo-200/80 shadow-sm">
            <CardContent className="space-y-5 p-6">
              <div className="space-y-1 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50">
                  <Shield className="h-7 w-7 text-indigo-600" />
                </div>
                <h2 className="text-base font-semibold">
                  Partner access (demo only)
                </h2>
                <p className="text-muted-foreground text-xs">
                  No real authentication here—just a UI pattern for Storybook.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="partner-email">Email</Label>
                  <Input
                    id="partner-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-9 text-sm"
                    placeholder="you@company.com"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="partner-password">Password</Label>
                  <Input
                    id="partner-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-9 text-sm"
                    placeholder="••••••••"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="mt-1 h-10 w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-sm font-medium text-white shadow-sm hover:from-indigo-700 hover:to-purple-700"
                >
                  Sign in to partner portal
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>

                {submitted && (
                  <div className="mt-2 flex items-center gap-2 rounded-md border border-emerald-300 bg-emerald-50 px-3 py-2 text-[11px] text-emerald-900">
                    <Shield className="h-3.5 w-3.5" />
                    <span>
                      In the real app this would create a session and redirect
                      you to the full portal.
                    </span>
                  </div>
                )}
              </form>

              <div className="space-y-2 rounded-md border border-indigo-100 bg-indigo-50 px-3 py-3 text-[11px] text-indigo-900">
                <p className="font-semibold tracking-tight">Demo credentials</p>
                <div className="grid gap-1 sm:grid-cols-2">
                  <div>
                    <p className="font-medium">Admin</p>
                    <p className="font-mono text-[10px]">
                      admin@demo.com · demo123
                    </p>
                  </div>
                  <div>
                    <p className="font-medium">User</p>
                    <p className="font-mono text-[10px]">
                      user@demo.com · demo123
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card
                  key={feature.title}
                  className="border border-slate-200/80 transition-colors hover:border-indigo-300 hover:shadow-sm"
                >
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-foreground text-sm font-semibold">
                        {feature.title}
                      </p>
                      <p className="text-muted-foreground text-xs">
                        {feature.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}

            <p className="text-muted-foreground pt-1 text-center text-[11px]">
              Pattern focuses on layout and copy—wire in your own auth and
              session logic.
            </p>
          </div>
        </div>

        <p className="text-muted-foreground text-center text-[11px]">
          © 2026 Lendistry. For illustration only.
        </p>
      </div>
    </div>
  );
}

export const PartnerLogin: Story = {
  name: "Partner Login Page",
  parameters: {
    playgroundCode: `import React from "react"
import {
  Button,
  Card,
  CardContent,
  Input,
  Label,
} from "@origen-kit/ui"
import {
  ArrowRight,
  Shield,
  TrendingUp,
  Users,
} from "lucide-react"

export function Pattern() {
  const [email, setEmail] = React.useState("admin@demo.com")
  const [password, setPassword] = React.useState("demo123")
  const [submitted, setSubmitted] = React.useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  const features = [
    {
      icon: Users,
      title: "Unified partner hub",
      description: "One login for applications, documents, and performance.",
    },
    {
      icon: TrendingUp,
      title: "Real-time analytics",
      description: "See funding volume, approvals, and commissions at a glance.",
    },
    {
      icon: Users,
      title: "Team-ready",
      description: "Invite teammates and control who sees which deals.",
    },
    {
      icon: Shield,
      title: "Secure by default",
      description: "SSO-ready, least-privilege roles, and audit history.",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-background to-purple-50 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl space-y-10">
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-3">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white flex items-center justify-center text-xl font-bold shadow-md">
              L
            </div>
            <div className="text-left">
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Lendistry Origen
              </p>
              <p className="text-xl font-semibold text-foreground">
                Partner Portal
              </p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            Use demo credentials to explore the full partner experience.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-start">
          <Card className="border-2 border-indigo-200/80 shadow-sm">
            <CardContent className="p-6 space-y-5">
              <div className="text-center space-y-1">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-indigo-50">
                  <Shield className="h-7 w-7 text-indigo-600" />
                </div>
                <h2 className="text-base font-semibold">
                  Partner access (demo only)
                </h2>
                <p className="text-xs text-muted-foreground">
                  No real authentication here—just a UI pattern for Storybook.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="partner-email">Email</Label>
                  <Input
                    id="partner-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-9 text-sm"
                    placeholder="you@company.com"
                    required
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="partner-password">Password</Label>
                  <Input
                    id="partner-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-9 text-sm"
                    placeholder="••••••••"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="mt-1 h-10 w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-sm font-medium text-white shadow-sm hover:from-indigo-700 hover:to-purple-700"
                >
                  Sign in to partner portal
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>

                {submitted && (
                  <div className="mt-2 flex items-center gap-2 rounded-md border border-emerald-300 bg-emerald-50 px-3 py-2 text-[11px] text-emerald-900">
                    <Shield className="h-3.5 w-3.5" />
                    <span>
                      In the real app this would create a session and redirect
                      you to the full portal.
                    </span>
                  </div>
                )}
              </form>

              <div className="rounded-md border border-indigo-100 bg-indigo-50 px-3 py-3 text-[11px] text-indigo-900 space-y-2">
                <p className="font-semibold tracking-tight">
                  Demo credentials
                </p>
                <div className="grid gap-1 sm:grid-cols-2">
                  <div>
                    <p className="font-medium">Admin</p>
                    <p className="font-mono text-[10px]">
                      admin@demo.com · demo123
                    </p>
                  </div>
                  <div>
                    <p className="font-medium">User</p>
                    <p className="font-mono text-[10px]">
                      user@demo.com · demo123
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <Card
                  key={feature.title}
                  className="border border-slate-200/80 hover:border-indigo-300 hover:shadow-sm transition-colors"
                >
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-sm font-semibold text-foreground">
                        {feature.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )
            })}

            <p className="pt-1 text-[11px] text-center text-muted-foreground">
              Pattern focuses on layout and copy—wire in your own auth and
              session logic.
            </p>
          </div>
        </div>

        <p className="text-center text-[11px] text-muted-foreground">
          © 2026 Lendistry. For illustration only.
        </p>
      </div>
    </div>
  )
}`,
  },
  render: () => <PartnerLoginPage />,
};
