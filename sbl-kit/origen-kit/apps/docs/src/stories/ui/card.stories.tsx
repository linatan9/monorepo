import type { Meta, StoryObj } from "@storybook/react";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@origen-kit/ui";

const meta: Meta<typeof Card> = {
  title: "UI Components/Card",
  component: Card,
  parameters: {
    docs: {
      description: {
        component:
          "A surface container with slot components for header/content/footer. Commonly used as the foundation for patterns.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Basic: Story = {
  parameters: {
    playgroundCode: `import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle, Button } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>Card title</CardTitle>
        <CardDescription>Card description goes here.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Cards are composable and don't contain business logic.
        </p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button size="sm">Primary</Button>
        <Button size="sm" variant="outline">Secondary</Button>
      </CardFooter>
    </Card>
  )
}`,
  },
  render: () => (
    <Card className="max-w-md">
      <CardHeader>
        <CardTitle>Card title</CardTitle>
        <CardDescription>Card description goes here.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground text-sm">
          Cards are composable and don't contain business logic—perfect for
          building patterns.
        </p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button size="sm">Primary</Button>
        <Button size="sm" variant="outline">
          Secondary
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const AccountSummary: Story = {
  name: "Account summary card",
  parameters: {
    playgroundCode: `import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardDescription>Checking account</CardDescription>
        <CardTitle className="text-3xl font-bold tabular-nums">$24,512.00</CardTitle>
      </CardHeader>
      <CardContent className="space-y-1 text-sm text-muted-foreground">
        <div className="flex justify-between">
          <span>Available balance</span>
          <span className="font-medium text-foreground">$24,512.00</span>
        </div>
        <div className="flex justify-between">
          <span>Pending</span>
          <span className="font-medium text-foreground">$0.00</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Transfer funds</Button>
      </CardFooter>
    </Card>
  )
}`,
  },
  render: () => (
    <Card className="max-w-sm">
      <CardHeader>
        <CardDescription>Checking account</CardDescription>
        <CardTitle className="text-3xl font-bold tabular-nums">
          $24,512.00
        </CardTitle>
      </CardHeader>
      <CardContent className="text-muted-foreground space-y-1 text-sm">
        <div className="flex justify-between">
          <span>Available balance</span>
          <span className="text-foreground font-medium">$24,512.00</span>
        </div>
        <div className="flex justify-between">
          <span>Pending</span>
          <span className="text-foreground font-medium">$0.00</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full">Transfer funds</Button>
      </CardFooter>
    </Card>
  ),
};

export const StatCards: Story = {
  name: "Stat cards",
  parameters: {
    playgroundCode: `import { Card, CardContent, CardDescription, CardHeader } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="grid grid-cols-3 gap-4 max-w-2xl">
      {[
        { label: "Total sent", value: "$48,200", delta: "+12%" },
        { label: "Total received", value: "$61,400", delta: "+8%" },
        { label: "Transactions", value: "142", delta: "+5%" },
      ].map((stat) => (
        <Card key={stat.label}>
          <CardHeader className="pb-2">
            <CardDescription>{stat.label}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold tabular-nums">{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{stat.delta} this month</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}`,
  },
  render: () => (
    <div className="grid max-w-2xl grid-cols-3 gap-4">
      {[
        { label: "Total sent", value: "$48,200", delta: "+12%" },
        { label: "Total received", value: "$61,400", delta: "+8%" },
        { label: "Transactions", value: "142", delta: "+5%" },
      ].map((stat) => (
        <Card key={stat.label}>
          <CardHeader className="pb-2">
            <CardDescription>{stat.label}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold tabular-nums">{stat.value}</p>
            <p className="text-muted-foreground mt-1 text-xs">
              {stat.delta} this month
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  ),
};

export const WithoutFooter: Story = {
  name: "Without footer",
  parameters: {
    playgroundCode: `import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Verification required</CardTitle>
        <CardDescription>
          Enter the 6-digit code sent to your phone to continue.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          A verification code was sent to +1 •••• 4782.
        </p>
      </CardContent>
    </Card>
  )
}`,
  },
  render: () => (
    <Card className="max-w-sm">
      <CardHeader>
        <CardTitle>Verification required</CardTitle>
        <CardDescription>
          Enter the 6-digit code sent to your phone to continue.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground text-sm">
          A verification code was sent to +1 •••• 4782.
        </p>
      </CardContent>
    </Card>
  ),
};
