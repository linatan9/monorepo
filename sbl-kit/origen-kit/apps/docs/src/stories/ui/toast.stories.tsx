import type { Meta, StoryObj } from "@storybook/react";
import { Button, ToastAction, Toaster, useToast } from "@origen-kit/ui";

const meta: Meta = {
  title: "UI Components/Toast",
  parameters: {
    docs: {
      description: {
        component:
          "A non-blocking notification system using `useToast` + `Toaster`. Render `<Toaster />` once at app root. Call the `toast()` function from anywhere using the `useToast` hook. Built on Radix UI Toast primitives with swipe-to-dismiss and `Escape` key support.",
      },
    },
  },
};

export default meta;
type Story = StoryObj;

function ToastDemo() {
  const { toast } = useToast();

  return (
    <div className="space-y-3">
      <Toaster />
      <div className="flex flex-wrap gap-2">
        <Button
          variant="outline"
          onClick={() =>
            toast({
              title: "Changes saved",
              description: "Your account settings have been updated.",
            })
          }
        >
          Default
        </Button>
        <Button
          variant="secondary"
          onClick={() =>
            toast({
              title: "Statement ready",
              description: "Your March statement is available for download.",
              action: (
                <ToastAction altText="Download statement">Download</ToastAction>
              ),
            })
          }
        >
          With action
        </Button>
        <Button
          variant="destructive"
          onClick={() =>
            toast({
              variant: "destructive",
              title: "Transfer failed",
              description: "Insufficient funds in the source account.",
              action: <ToastAction altText="Retry transfer">Retry</ToastAction>,
            })
          }
        >
          Destructive
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            toast({
              title: "Upload started",
              description: "Preparing 3 files…",
            });
            toast({
              title: "Processing",
              description: "Validating file formats…",
            });
            toast({
              title: "Upload complete",
              description: "3 files processed successfully.",
            });
          }}
        >
          Queue multiple
        </Button>
      </div>
    </div>
  );
}

export const Basic: Story = {
  name: "All Variants",
  parameters: {
    docs: {
      description: {
        story:
          "Click the buttons to fire different toast types. Toasts stack bottom-right on desktop and top on mobile. Swipe right to dismiss, or click the × button.",
      },
    },
    playgroundCode: `import { Button, Toaster, useToast } from "@origen-kit/ui"

export function Pattern() {
  const { toast } = useToast()

  return (
    <div>
      <Toaster />
      <Button
        variant="outline"
        onClick={() =>
          toast({
            title: "Changes saved",
            description: "Your account settings have been updated.",
          })
        }
      >
        Show toast
      </Button>
    </div>
  )
}`,
  },
  render: () => <ToastDemo />,
};
