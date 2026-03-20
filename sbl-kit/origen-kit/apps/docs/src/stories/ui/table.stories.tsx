import type { Meta, StoryObj } from "@storybook/react";
import {
  Badge,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@origen-kit/ui";

const meta: Meta<typeof Table> = {
  title: "UI Components/Table",
  component: Table,
  parameters: {
    docs: {
      description: {
        component:
          "A composable table shell with Tailwind styling helpers. Wraps native HTML table elements (`<table>`, `<thead>`, `<tbody>`, `<tfoot>`, `<tr>`, `<th>`, `<td>`, `<caption>`) with consistent spacing, hover states, and responsive overflow scrolling.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Table>;

export const Basic: Story = {
  parameters: {
    playgroundCode: `import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Role</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Alice Chen</TableCell>
          <TableCell>Active</TableCell>
          <TableCell className="text-right">Admin</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Bob Martinez</TableCell>
          <TableCell>Invited</TableCell>
          <TableCell className="text-right">Member</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}`,
  },
  render: () => (
    <div className="max-w-xl">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Role</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Alice Chen</TableCell>
            <TableCell>
              <Badge variant="secondary">Active</Badge>
            </TableCell>
            <TableCell className="text-right">Admin</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Bob Martinez</TableCell>
            <TableCell>
              <Badge variant="outline">Invited</Badge>
            </TableCell>
            <TableCell className="text-right">Member</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Carol Singh</TableCell>
            <TableCell>
              <Badge variant="outline">Pending</Badge>
            </TableCell>
            <TableCell className="text-right">Viewer</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  ),
};

export const WithFooter: Story = {
  name: "With Footer (Totals)",
  parameters: {
    playgroundCode: `import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Description</TableHead>
          <TableHead>Date</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>ACH Transfer – Payroll</TableCell>
          <TableCell className="text-muted-foreground">Jan 15</TableCell>
          <TableCell className="text-right text-destructive">–$12,400.00</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Wire Received – Client A</TableCell>
          <TableCell className="text-muted-foreground">Jan 14</TableCell>
          <TableCell className="text-right text-green-600">+$25,000.00</TableCell>
        </TableRow>
        <TableRow>
          <TableCell>Fee – Monthly maintenance</TableCell>
          <TableCell className="text-muted-foreground">Jan 1</TableCell>
          <TableCell className="text-right text-destructive">–$25.00</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2}>Net this month</TableCell>
          <TableCell className="text-right">+$12,575.00</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  )
}`,
  },
  render: () => (
    <div className="max-w-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Description</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>ACH Transfer – Payroll</TableCell>
            <TableCell className="text-muted-foreground">Jan 15</TableCell>
            <TableCell className="text-destructive text-right">
              –$12,400.00
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Wire Received – Client A</TableCell>
            <TableCell className="text-muted-foreground">Jan 14</TableCell>
            <TableCell className="text-right text-green-600">
              +$25,000.00
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Fee – Monthly maintenance</TableCell>
            <TableCell className="text-muted-foreground">Jan 1</TableCell>
            <TableCell className="text-destructive text-right">
              –$25.00
            </TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={2}>Net this month</TableCell>
            <TableCell className="text-right">+$12,575.00</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    </div>
  ),
};

export const WithCaption: Story = {
  name: "With Caption",
  parameters: {
    playgroundCode: `import { Badge, Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "@origen-kit/ui"

export function Pattern() {
  return (
    <Table>
      <TableCaption>Recent transactions for account ••••4891</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Reference</TableHead>
          <TableHead>Type</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-mono text-xs">TXN-0042</TableCell>
          <TableCell><Badge>Wire</Badge></TableCell>
          <TableCell className="text-right">$5,000.00</TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="font-mono text-xs">TXN-0041</TableCell>
          <TableCell><Badge variant="secondary">ACH</Badge></TableCell>
          <TableCell className="text-right">$1,200.00</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  )
}`,
  },
  render: () => (
    <div className="max-w-lg">
      <Table>
        <TableCaption>Recent transactions for account ••••4891</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Reference</TableHead>
            <TableHead>Type</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell className="font-mono text-xs">TXN-0042</TableCell>
            <TableCell>
              <Badge>Wire</Badge>
            </TableCell>
            <TableCell className="text-right">$5,000.00</TableCell>
          </TableRow>
          <TableRow>
            <TableCell className="font-mono text-xs">TXN-0041</TableCell>
            <TableCell>
              <Badge variant="secondary">ACH</Badge>
            </TableCell>
            <TableCell className="text-right">$1,200.00</TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  ),
};

const transactions = [
  {
    ref: "TXN-0050",
    desc: "Wire Out – Vendor payment",
    date: "Mar 4",
    amount: "-$8,500.00",
    status: "Completed",
    type: "Wire",
  },
  {
    ref: "TXN-0049",
    desc: "ACH In – Client deposit",
    date: "Mar 3",
    amount: "+$15,000.00",
    status: "Completed",
    type: "ACH",
  },
  {
    ref: "TXN-0048",
    desc: "Internal transfer",
    date: "Mar 3",
    amount: "-$2,000.00",
    status: "Pending",
    type: "Internal",
  },
  {
    ref: "TXN-0047",
    desc: "Fee – Expedited wire",
    date: "Mar 2",
    amount: "-$35.00",
    status: "Completed",
    type: "Fee",
  },
];

export const TransactionTable: Story = {
  name: "Transaction Table",
  parameters: {
    docs: {
      description: {
        story:
          "A realistic fintech transaction listing. Combine `Badge` for type/status columns, monospace text for reference IDs, and conditional text color for debit/credit amounts.",
      },
    },
    playgroundCode: `import { Badge, Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@origen-kit/ui"

export function Pattern() {
  const transactions = [
    { ref: "TXN-0050", desc: "Wire Out – Vendor payment", date: "Mar 4", amount: "-$8,500.00", status: "Completed", type: "Wire" },
    { ref: "TXN-0049", desc: "ACH In – Client deposit", date: "Mar 3", amount: "+$15,000.00", status: "Completed", type: "ACH" },
    { ref: "TXN-0048", desc: "Internal transfer", date: "Mar 3", amount: "-$2,000.00", status: "Pending", type: "Internal" },
    { ref: "TXN-0047", desc: "Fee – Expedited wire", date: "Mar 2", amount: "-$35.00", status: "Completed", type: "Fee" },
  ]

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Reference</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {transactions.map((t) => (
          <TableRow key={t.ref}>
            <TableCell className="font-mono text-xs text-muted-foreground">{t.ref}</TableCell>
            <TableCell>{t.desc}</TableCell>
            <TableCell className="text-muted-foreground">{t.date}</TableCell>
            <TableCell><Badge variant="outline">{t.type}</Badge></TableCell>
            <TableCell>
              <Badge variant={t.status === "Completed" ? "secondary" : "outline"}>{t.status}</Badge>
            </TableCell>
            <TableCell className={"text-right font-medium tabular-nums " + (t.amount.startsWith("+") ? "text-green-600" : "")}>
              {t.amount}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}`,
  },
  render: () => (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Reference</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Type</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {transactions.map((t) => (
          <TableRow key={t.ref}>
            <TableCell className="text-muted-foreground font-mono text-xs">
              {t.ref}
            </TableCell>
            <TableCell>{t.desc}</TableCell>
            <TableCell className="text-muted-foreground">{t.date}</TableCell>
            <TableCell>
              <Badge variant="outline">{t.type}</Badge>
            </TableCell>
            <TableCell>
              <Badge
                variant={t.status === "Completed" ? "secondary" : "outline"}
              >
                {t.status}
              </Badge>
            </TableCell>
            <TableCell
              className={`text-right font-medium tabular-nums ${
                t.amount.startsWith("+") ? "text-green-600" : ""
              }`}
            >
              {t.amount}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  ),
};
