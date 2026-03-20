import { MessageSquare } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@origen-kit/ui";

// ─── Types ────────────────────────────────────────────────────────────────────

type Message = {
  from: string;
  subject: string;
  time: string;
  unread: boolean;
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const MESSAGES: Message[] = [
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
];

// ─── Component ────────────────────────────────────────────────────────────────

export function PartnerCommunicationsPage() {
  return (
    <div className="space-y-6">
      <Card className="border-2" style={{ borderColor: "hsl(var(--primary))" }}>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare
              className="h-5 w-5"
              style={{ color: "hsl(var(--primary))" }}
            />
            Messages
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {MESSAGES.map((msg, i) => (
              <div
                key={i}
                className={`rounded-lg border-2 p-4 ${
                  msg.unread
                    ? "border-[hsl(var(--accent-comms-unread-border))] bg-[hsl(var(--accent-comms-unread-bg))]"
                    : "bg-card border-border"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-foreground font-bold">{msg.from}</p>
                    <p className="text-muted-foreground text-sm">
                      {msg.subject}
                    </p>
                  </div>
                  <span className="text-muted-foreground text-xs">
                    {msg.time}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
