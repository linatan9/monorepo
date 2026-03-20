import type { Meta, StoryObj } from "@storybook/react";
import * as React from "react";
import type { UseEmblaCarouselType } from "embla-carousel-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@origen-kit/ui";

const meta: Meta<typeof Carousel> = {
  title: "ui/Carousel",
  component: Carousel,
};

export default meta;
type Story = StoryObj<typeof Carousel>;

export const Basic: Story = {
  parameters: {
    playgroundCode: `import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@origen-kit/ui"

export function Pattern() {
  return (
    <div className="mx-auto max-w-md p-12">
      <Carousel className="w-full">
        <CarouselContent>
          {Array.from({ length: 5 }).map((_, i) => (
            <CarouselItem key={i}>
              <div className="flex h-40 items-center justify-center rounded-lg border bg-muted text-2xl font-semibold">
                {i + 1}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
}`,
  },
  render: () => (
    <div className="mx-auto max-w-md p-12">
      <Carousel className="w-full">
        <CarouselContent>
          {Array.from({ length: 5 }).map((_, i) => (
            <CarouselItem key={i}>
              <div className="bg-muted flex h-40 items-center justify-center rounded-lg border text-2xl font-semibold">
                {i + 1}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  ),
};

export const WithApi: Story = {
  parameters: {
    playgroundCode: `import * as React from "react"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@origen-kit/ui"

export function Pattern() {
  const [selectedIndex, setSelectedIndex] = React.useState(0)

  return (
    <div className="mx-auto max-w-md p-12">
      <div className="mb-3 flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Slide <span className="font-medium text-foreground">{selectedIndex + 1}</span> of{" "}
          <span className="font-medium text-foreground">6</span>
        </span>
      </div>
      <Carousel className="w-full">
        <CarouselContent>
          {Array.from({ length: 6 }).map((_, i) => (
            <CarouselItem key={i}>
              <div className="flex h-40 items-center justify-center rounded-lg border bg-muted text-2xl font-semibold">
                {i + 1}
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
}`,
  },
  render: () => {
    type CarouselApi = UseEmblaCarouselType[1];
    const [api, setApi] = React.useState<CarouselApi>(undefined);
    const [selectedIndex, setSelectedIndex] = React.useState(0);
    const [count, setCount] = React.useState(0);

    React.useEffect(() => {
      if (!api) return;
      setCount(api.scrollSnapList().length);
      setSelectedIndex(api.selectedScrollSnap());
      api.on("select", () => setSelectedIndex(api.selectedScrollSnap()));
    }, [api]);

    return (
      <div className="mx-auto max-w-md p-12">
        <div className="text-muted-foreground mb-3 flex items-center justify-between text-sm">
          <span>
            Slide{" "}
            <span className="text-foreground font-medium">
              {selectedIndex + 1}
            </span>{" "}
            of{" "}
            <span className="text-foreground font-medium">{count || "—"}</span>
          </span>
        </div>
        <Carousel className="w-full" setApi={setApi}>
          <CarouselContent>
            {Array.from({ length: 6 }).map((_, i) => (
              <CarouselItem key={i}>
                <div className="bg-muted flex h-40 items-center justify-center rounded-lg border text-2xl font-semibold">
                  {i + 1}
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    );
  },
};
