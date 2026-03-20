import type { Meta, StoryObj } from "@storybook/react";
import { AspectRatio } from "@origen-kit/ui";

const meta: Meta<typeof AspectRatio> = {
  title: "UI Components/AspectRatio",
  component: AspectRatio,
  parameters: {
    docs: {
      description: {
        component:
          "Maintains a consistent aspect ratio for media content, built on Radix UI AspectRatio.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof AspectRatio>;

export const Basic: Story = {
  parameters: {
    playgroundCode: `import { AspectRatio } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="max-w-sm">
      <AspectRatio ratio={16 / 9}>
        <div className="flex h-full w-full items-center justify-center rounded-md border bg-muted/20 text-sm text-muted-foreground">
          16:9
        </div>
      </AspectRatio>
    </div>
  )
}`,
  },
  render: () => (
    <div className="max-w-sm">
      <AspectRatio ratio={16 / 9}>
        <div className="bg-muted/20 text-muted-foreground flex h-full w-full items-center justify-center rounded-md border text-sm">
          16:9
        </div>
      </AspectRatio>
    </div>
  ),
};

export const CommonRatios: Story = {
  name: "Common ratios",
  parameters: {
    playgroundCode: `import { AspectRatio } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="grid grid-cols-3 gap-4 max-w-xl">
      {([
        [16, 9, "Video / banner"],
        [4, 3, "Legacy / card"],
        [1, 1, "Avatar / square"],
      ] as const).map(([w, h, label]) => (
        <div key={label}>
          <AspectRatio ratio={w / h}>
            <div className="flex h-full w-full flex-col items-center justify-center rounded-md border bg-muted/10 text-center">
              <span className="text-xs font-medium">{w}:{h}</span>
              <span className="text-xs text-muted-foreground">{label}</span>
            </div>
          </AspectRatio>
        </div>
      ))}
    </div>
  )
}`,
  },
  render: () => (
    <div className="grid max-w-xl grid-cols-3 gap-4">
      {(
        [
          [16, 9, "Video / banner"],
          [4, 3, "Legacy / card"],
          [1, 1, "Avatar / square"],
          [3, 4, "Portrait / card"],
          [21, 9, "Cinematic"],
          [2, 1, "Header image"],
        ] as const
      ).map(([w, h, label]) => (
        <div key={label}>
          <AspectRatio ratio={w / h}>
            <div className="bg-muted/10 flex h-full w-full flex-col items-center justify-center rounded-md border text-center">
              <span className="text-xs font-medium">
                {w}:{h}
              </span>
              <span className="text-muted-foreground text-xs">{label}</span>
            </div>
          </AspectRatio>
        </div>
      ))}
    </div>
  ),
};
