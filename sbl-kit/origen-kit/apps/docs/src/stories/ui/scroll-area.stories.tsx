import type { Meta, StoryObj } from "@storybook/react";
import { Badge, ScrollArea, Separator } from "@origen-kit/ui";

const meta: Meta<typeof ScrollArea> = {
  title: "UI Components/ScrollArea",
  component: ScrollArea,
  parameters: {
    docs: {
      description: {
        component:
          "A scrollable container with a custom styled scrollbar, built on Radix UI ScrollArea.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof ScrollArea>;

export const Basic: Story = {
  parameters: {
    playgroundCode: `import { ScrollArea } from "@origen-kit/ui"

export function Pattern() {
  return (
    <ScrollArea className="h-48 w-72 rounded-md border">
      <div className="p-4 space-y-3">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="text-sm text-muted-foreground">Item {i + 1}</div>
        ))}
      </div>
    </ScrollArea>
  )
}`,
  },
  render: () => (
    <ScrollArea className="h-48 w-72 rounded-md border">
      <div className="space-y-3 p-4">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={i} className="text-muted-foreground text-sm">
            Item {i + 1}
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
};

export const TransactionList: Story = {
  name: "Transaction list",
  parameters: {
    playgroundCode: `import { Badge, ScrollArea, Separator } from "@origen-kit/ui"

export function Pattern() {
  const transactions = [
    { id: "TXN001", label: "ACH Transfer", amount: "-$1,200.00", status: "Completed", date: "Mar 4" },
    { id: "TXN002", label: "Wire Transfer", amount: "-$5,000.00", status: "Pending", date: "Mar 3" },
    { id: "TXN003", label: "Direct Deposit", amount: "+$3,400.00", status: "Completed", date: "Mar 1" },
    { id: "TXN004", label: "ACH Transfer", amount: "-$250.00", status: "Completed", date: "Feb 28" },
    { id: "TXN005", label: "Wire Transfer", amount: "-$8,000.00", status: "Failed", date: "Feb 27" },
    { id: "TXN006", label: "Direct Deposit", amount: "+$3,400.00", status: "Completed", date: "Feb 15" },
    { id: "TXN007", label: "ACH Transfer", amount: "-$600.00", status: "Completed", date: "Feb 12" },
  ]

  return (
    <ScrollArea className="h-72 w-80 rounded-md border">
      <div className="p-3">
        <p className="text-xs font-medium text-muted-foreground px-1 mb-2">Recent transactions</p>
        {transactions.map((t, i) => (
          <div key={t.id}>
            <div className="flex items-center justify-between px-1 py-2">
              <div>
                <p className="text-sm font-medium">{t.label}</p>
                <p className="text-xs text-muted-foreground">{t.date}</p>
              </div>
              <div className="text-right space-y-1">
                <p className={"text-sm font-medium tabular-nums " + (t.amount.startsWith("+") ? "text-green-600" : "")}>
                  {t.amount}
                </p>
                <Badge
                  variant={t.status === "Completed" ? "secondary" : t.status === "Failed" ? "destructive" : "outline"}
                  className="text-xs h-4"
                >
                  {t.status}
                </Badge>
              </div>
            </div>
            {i < transactions.length - 1 && <Separator />}
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}`,
  },
  render: () => {
    const transactions = [
      {
        id: "TXN001",
        label: "ACH Transfer",
        amount: "-$1,200.00",
        status: "Completed",
        date: "Mar 4",
      },
      {
        id: "TXN002",
        label: "Wire Transfer",
        amount: "-$5,000.00",
        status: "Pending",
        date: "Mar 3",
      },
      {
        id: "TXN003",
        label: "Direct Deposit",
        amount: "+$3,400.00",
        status: "Completed",
        date: "Mar 1",
      },
      {
        id: "TXN004",
        label: "ACH Transfer",
        amount: "-$250.00",
        status: "Completed",
        date: "Feb 28",
      },
      {
        id: "TXN005",
        label: "Wire Transfer",
        amount: "-$8,000.00",
        status: "Failed",
        date: "Feb 27",
      },
      {
        id: "TXN006",
        label: "Direct Deposit",
        amount: "+$3,400.00",
        status: "Completed",
        date: "Feb 15",
      },
      {
        id: "TXN007",
        label: "ACH Transfer",
        amount: "-$600.00",
        status: "Completed",
        date: "Feb 12",
      },
    ] as const;
    return (
      <ScrollArea className="h-72 w-80 rounded-md border">
        <div className="p-3">
          <p className="text-muted-foreground mb-2 px-1 text-xs font-medium">
            Recent transactions
          </p>
          {transactions.map((t, i) => (
            <div key={t.id}>
              <div className="flex items-center justify-between px-1 py-2">
                <div>
                  <p className="text-sm font-medium">{t.label}</p>
                  <p className="text-muted-foreground text-xs">{t.date}</p>
                </div>
                <div className="space-y-1 text-right">
                  <p
                    className={
                      "text-sm font-medium tabular-nums " +
                      (t.amount.startsWith("+") ? "text-green-600" : "")
                    }
                  >
                    {t.amount}
                  </p>
                  <Badge
                    variant={
                      t.status === "Completed"
                        ? "secondary"
                        : t.status === "Failed"
                          ? "destructive"
                          : "outline"
                    }
                    className="h-4 text-xs"
                  >
                    {t.status}
                  </Badge>
                </div>
              </div>
              {i < transactions.length - 1 && <Separator />}
            </div>
          ))}
        </div>
      </ScrollArea>
    );
  },
};

export const Horizontal: Story = {
  name: "Horizontal scroll",
  parameters: {
    playgroundCode: `import { ScrollArea } from "@origen-kit/ui"

export function Pattern() {
  return (
    <ScrollArea className="w-72 whitespace-nowrap rounded-md border">
      <div className="flex gap-3 p-3">
        {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((month) => (
          <div key={month} className="flex-none rounded-md border px-4 py-2 text-sm text-center min-w-16">
            <div className="font-medium">{month}</div>
            <div className="text-xs text-muted-foreground mt-0.5">2026</div>
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}`,
  },
  render: () => (
    <ScrollArea className="w-72 whitespace-nowrap rounded-md border">
      <div className="flex gap-3 p-3">
        {[
          "Jan",
          "Feb",
          "Mar",
          "Apr",
          "May",
          "Jun",
          "Jul",
          "Aug",
          "Sep",
          "Oct",
          "Nov",
          "Dec",
        ].map((month) => (
          <div
            key={month}
            className="min-w-16 flex-none rounded-md border px-4 py-2 text-center text-sm"
          >
            <div className="font-medium">{month}</div>
            <div className="text-muted-foreground mt-0.5 text-xs">2026</div>
          </div>
        ))}
      </div>
    </ScrollArea>
  ),
};
