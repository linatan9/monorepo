import type { Meta, StoryObj } from "@storybook/react";

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@origen-kit/ui";

const meta: Meta<typeof ResizablePanelGroup> = {
  title: "ui/Resizable",
  component: ResizablePanelGroup,
};

export default meta;
type Story = StoryObj<typeof ResizablePanelGroup>;

export const Basic: Story = {
  parameters: {
    playgroundCode: `import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="h-[300px]">
      <ResizablePanelGroup direction="horizontal" className="rounded-lg border">
        <ResizablePanel defaultSize={45} minSize={20}>
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
            Left
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={55} minSize={20}>
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
            Right
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}`,
  },
  render: () => (
    <div className="h-[300px] p-6">
      <ResizablePanelGroup direction="horizontal" className="rounded-lg border">
        <ResizablePanel defaultSize={45} minSize={20}>
          <div className="text-muted-foreground flex h-full items-center justify-center text-sm">
            Left
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={55} minSize={20}>
          <div className="text-muted-foreground flex h-full items-center justify-center text-sm">
            Right
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  ),
};

export const Vertical: Story = {
  parameters: {
    playgroundCode: `import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="h-[360px]">
      <ResizablePanelGroup direction="vertical" className="rounded-lg border">
        <ResizablePanel defaultSize={60} minSize={20}>
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
            Top
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={40} minSize={20}>
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
            Bottom
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}`,
  },
  render: () => (
    <div className="h-[360px] p-6">
      <ResizablePanelGroup direction="vertical" className="rounded-lg border">
        <ResizablePanel defaultSize={60} minSize={20}>
          <div className="text-muted-foreground flex h-full items-center justify-center text-sm">
            Top
          </div>
        </ResizablePanel>
        <ResizableHandle withHandle />
        <ResizablePanel defaultSize={40} minSize={20}>
          <div className="text-muted-foreground flex h-full items-center justify-center text-sm">
            Bottom
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  ),
};
