export const partnerCommunicationsPlaygroundCode = `import { Card, CardContent, CardHeader, CardTitle } from "@origen-kit/ui"
import { MessageSquare } from "lucide-react"

export function Pattern() {
  const MESSAGES = [
    {
      from: "Sarah Chen",
      subject: "ABC Corp - Additional docs needed",
      time: "2 hours ago",
      unread: true,
    },
    {
      from: "Mike Johnson",
      subject: "XYZ LLC approved!",
      time: "5 hours ago",
      unread: true,
    },
    {
      from: "System",
      subject: "Commission payment processed",
      time: "1 day ago",
      unread: false,
    },
  ]

  return (
    <div className="space-y-6">
      <Card className="border-2" style={{ borderColor: "hsl(var(--primary))" }}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" style={{ color: "hsl(var(--primary))" }} />
            Messages
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {MESSAGES.map((msg, i) => (
              <div
                key={i}
                className={\`p-4 rounded-lg border-2 \${
                  msg.unread
                    ? "bg-[hsl(var(--accent-comms-unread-bg))] border-[hsl(var(--accent-comms-unread-border))]"
                    : "bg-card border-border"
                }\`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-bold text-foreground">{msg.from}</p>
                    <p className="text-sm text-muted-foreground">{msg.subject}</p>
                  </div>
                  <span className="text-xs text-muted-foreground">{msg.time}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}`;
