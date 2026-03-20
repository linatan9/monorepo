import type { Meta, StoryObj } from "@storybook/react";
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger,
} from "@origen-kit/ui";
import { Copy, ExternalLink, Pencil, Trash2 } from "lucide-react";

const meta: Meta<typeof ContextMenu> = {
  title: "UI Components/ContextMenu",
  component: ContextMenu,
  parameters: {
    docs: {
      description: {
        component:
          "A right-click (or long-press) context menu built on Radix UI ContextMenu. Use for row-level and item-level actions in tables and lists.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof ContextMenu>;

export const Basic: Story = {
  parameters: {
    playgroundCode: `import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger } from "@origen-kit/ui"

export function Pattern() {
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <div className="flex h-24 w-72 items-center justify-center rounded-md border bg-muted/10 text-sm text-muted-foreground select-none">
          Right-click me
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Copy</ContextMenuItem>
        <ContextMenuItem>Paste</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem className="text-destructive">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}`,
  },
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <div className="bg-muted/10 text-muted-foreground flex h-24 w-72 select-none items-center justify-center rounded-md border text-sm">
          Right-click me
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Copy</ContextMenuItem>
        <ContextMenuItem>Paste</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem className="text-destructive">Delete</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
};

export const TransactionRow: Story = {
  name: "Transaction row actions",
  parameters: {
    playgroundCode: `import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuTrigger } from "@origen-kit/ui"

export function Pattern() {
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <div className="flex items-center justify-between rounded-md border px-4 py-3 max-w-sm cursor-context-menu select-none">
          <div>
            <p className="text-sm font-medium">ACH Transfer</p>
            <p className="text-xs text-muted-foreground">Mar 4, 2026 · TXN-00142</p>
          </div>
          <span className="text-sm font-medium tabular-nums">-$1,200.00</span>
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuItem>View details</ContextMenuItem>
        <ContextMenuItem>Copy reference</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem>Add memo</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem className="text-destructive">Cancel transfer</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}`,
  },
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <div className="flex max-w-sm cursor-context-menu select-none items-center justify-between rounded-md border px-4 py-3">
          <div>
            <p className="text-sm font-medium">ACH Transfer</p>
            <p className="text-muted-foreground text-xs">
              Mar 4, 2026 · TXN-00142
            </p>
          </div>
          <span className="text-sm font-medium tabular-nums">-$1,200.00</span>
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-48">
        <ContextMenuItem>
          <ExternalLink className="mr-2 h-4 w-4" />
          View details
        </ContextMenuItem>
        <ContextMenuItem>
          <Copy className="mr-2 h-4 w-4" />
          Copy reference
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem>
          <Pencil className="mr-2 h-4 w-4" />
          Add memo
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem className="text-destructive focus:text-destructive">
          <Trash2 className="mr-2 h-4 w-4" />
          Cancel transfer
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
};
