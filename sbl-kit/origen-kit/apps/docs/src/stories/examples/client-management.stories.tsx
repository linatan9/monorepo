import type { Meta, StoryObj } from "@storybook/react";
import { Users, Plus, Phone, Mail } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Button,
} from "@origen-kit/ui";

const clients = [
  {
    name: "ABC Corporation",
    contact: "John Smith",
    phone: "(555) 123-4567",
    email: "john@abc.com",
    applications: 2,
    status: "Active",
  },
  {
    name: "XYZ Restaurant Group",
    contact: "Maria Garcia",
    phone: "(555) 234-5678",
    email: "maria@xyz.com",
    applications: 1,
    status: "Active",
  },
  {
    name: "123 Manufacturing",
    contact: "David Chen",
    phone: "(555) 345-6789",
    email: "david@123mfg.com",
    applications: 3,
    status: "Active",
  },
];

const avatarStyle = {
  background:
    "linear-gradient(135deg, hsl(var(--accent-avatar-from)), hsl(var(--accent-avatar-to)))",
};
const buttonStyle = {
  background:
    "linear-gradient(135deg, hsl(var(--accent-avatar-from)), hsl(var(--accent-avatar-to)))",
};
const indigoColor = { color: "hsl(var(--accent-avatar-from))" };

const meta: Meta = {
  title: "Examples/Client Management",
  parameters: {
    docs: {
      description: {
        component:
          "A client portfolio view showing a list of clients with contact details, application counts, and status badges. Built with Card, Button, and Lucide icons.",
      },
    },
  },
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  parameters: {
    playgroundCode: `import { Card, CardContent, CardHeader, CardTitle, Button } from "@origen-kit/ui"

export function Pattern() {
  const clients = [
    { name: "ABC Corporation", contact: "John Smith", phone: "(555) 123-4567", email: "john@abc.com", applications: 2, status: "Active" },
    { name: "XYZ Restaurant Group", contact: "Maria Garcia", phone: "(555) 234-5678", email: "maria@xyz.com", applications: 1, status: "Active" },
    { name: "123 Manufacturing", contact: "David Chen", phone: "(555) 345-6789", email: "david@123mfg.com", applications: 3, status: "Active" },
  ]

  const avatarStyle = { background: "linear-gradient(135deg, hsl(var(--accent-avatar-from)), hsl(var(--accent-avatar-to)))" }
  const buttonStyle = { background: "linear-gradient(135deg, hsl(var(--accent-avatar-from)), hsl(var(--accent-avatar-to)))" }
  const indigoColor = { color: "hsl(var(--accent-avatar-from))" }

  return (
    <div className="space-y-6">
      <Card className="border-2 border-primary/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" style={indigoColor} />
              Client Portfolio
            </CardTitle>
            <Button style={buttonStyle}>
              <Plus className="w-4 h-4 mr-2" />
              Add Client
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {clients.map((client, i) => (
              <div key={i} className="p-4 bg-card rounded-lg border-2 border-border hover:border-primary/30 transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold" style={avatarStyle}>
                      {client.name[0]}
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground">{client.name}</h3>
                      <p className="text-sm text-muted-foreground">{client.contact}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          {client.phone}
                        </span>
                        <span className="flex items-center gap-1">
                          <Mail className="w-3 h-3" />
                          {client.email}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Applications</p>
                    <p className="text-2xl font-bold" style={indigoColor}>{client.applications}</p>
                    <span className="px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold mt-2 inline-block">
                      {client.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}`,
  },
  render: () => (
    <div className="space-y-6">
      <Card className="border-primary/20 border-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" style={indigoColor} />
              Client Portfolio
            </CardTitle>
            <Button style={buttonStyle}>
              <Plus className="mr-2 h-4 w-4" />
              Add Client
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {clients.map((client, i) => (
              <div
                key={i}
                className="bg-card border-border hover:border-primary/30 rounded-lg border-2 p-4 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-lg font-bold text-white"
                      style={avatarStyle}
                    >
                      {client.name[0]}
                    </div>
                    <div>
                      <h3 className="text-foreground font-bold">
                        {client.name}
                      </h3>
                      <p className="text-muted-foreground text-sm">
                        {client.contact}
                      </p>
                      <div className="text-muted-foreground mt-2 flex items-center gap-4 text-xs">
                        <span className="flex items-center gap-1">
                          <Phone className="h-3 w-3" />
                          {client.phone}
                        </span>
                        <span className="flex items-center gap-1">
                          <Mail className="h-3 w-3" />
                          {client.email}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-muted-foreground text-sm">
                      Applications
                    </p>
                    <p className="text-2xl font-bold" style={indigoColor}>
                      {client.applications}
                    </p>
                    <span className="mt-2 inline-block rounded-full bg-emerald-100 px-2 py-1 text-xs font-bold text-emerald-700">
                      {client.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  ),
};
