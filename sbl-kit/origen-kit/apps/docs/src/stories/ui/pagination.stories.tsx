import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@origen-kit/ui";

const meta: Meta<typeof Pagination> = {
  title: "UI Components/Pagination",
  component: Pagination,
  parameters: {
    docs: {
      description: {
        component:
          "Composable pagination controls for navigating multi-page content.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Pagination>;

export const Basic: Story = {
  parameters: {
    playgroundCode: `import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@origen-kit/ui"

export function Pattern() {
  const noop = (e) => e.preventDefault()
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem><PaginationPrevious href="#" onClick={noop} /></PaginationItem>
        <PaginationItem><PaginationLink href="#" isActive onClick={noop}>1</PaginationLink></PaginationItem>
        <PaginationItem><PaginationLink href="#" onClick={noop}>2</PaginationLink></PaginationItem>
        <PaginationItem><PaginationLink href="#" onClick={noop}>3</PaginationLink></PaginationItem>
        <PaginationItem><PaginationNext href="#" onClick={noop} /></PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}`,
  },
  render: () => {
    const noop = (e: React.MouseEvent) => e.preventDefault();
    return (
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" onClick={noop} />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive onClick={noop}>
              1
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" onClick={noop}>
              2
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" onClick={noop}>
              3
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" onClick={noop} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    );
  },
};

export const WithEllipsis: Story = {
  name: "With ellipsis (many pages)",
  parameters: {
    playgroundCode: `import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@origen-kit/ui"

export function Pattern() {
  const noop = (e) => e.preventDefault()
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem><PaginationPrevious href="#" onClick={noop} /></PaginationItem>
        <PaginationItem><PaginationLink href="#" onClick={noop}>1</PaginationLink></PaginationItem>
        <PaginationItem><PaginationEllipsis /></PaginationItem>
        <PaginationItem><PaginationLink href="#" onClick={noop}>5</PaginationLink></PaginationItem>
        <PaginationItem><PaginationLink href="#" isActive onClick={noop}>6</PaginationLink></PaginationItem>
        <PaginationItem><PaginationLink href="#" onClick={noop}>7</PaginationLink></PaginationItem>
        <PaginationItem><PaginationEllipsis /></PaginationItem>
        <PaginationItem><PaginationLink href="#" onClick={noop}>20</PaginationLink></PaginationItem>
        <PaginationItem><PaginationNext href="#" onClick={noop} /></PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}`,
  },
  render: () => {
    const noop = (e: React.MouseEvent) => e.preventDefault();
    return (
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious href="#" onClick={noop} />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" onClick={noop}>
              1
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" onClick={noop}>
              5
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" isActive onClick={noop}>
              6
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" onClick={noop}>
              7
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationLink href="#" onClick={noop}>
              20
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationNext href="#" onClick={noop} />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    );
  },
};

export const Controlled: Story = {
  name: "Controlled (state-driven)",
  parameters: {
    playgroundCode: `import * as React from "react"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@origen-kit/ui"

export function Pattern() {
  const [page, setPage] = React.useState(1)
  const total = 8

  return (
    <div className="space-y-2">
      <p className="text-sm text-center text-muted-foreground">
        Page {page} of {total}
      </p>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              href="#"
              onClick={(e) => { e.preventDefault(); setPage((p) => Math.max(1, p - 1)); }}
              className={page === 1 ? "pointer-events-none opacity-50" : ""}
            />
          </PaginationItem>
          {Array.from({ length: total }, (_, i) => i + 1).map((p) => (
            <PaginationItem key={p}>
              <PaginationLink
                href="#"
                isActive={p === page}
                onClick={(e) => { e.preventDefault(); setPage(p); }}
              >
                {p}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationNext
              href="#"
              onClick={(e) => { e.preventDefault(); setPage((p) => Math.min(total, p + 1)); }}
              className={page === total ? "pointer-events-none opacity-50" : ""}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  )
}`,
  },
  render: () => {
    const [page, setPage] = React.useState(1);
    const total = 8;
    return (
      <div className="space-y-2">
        <p className="text-muted-foreground text-center text-sm">
          Page {page} of {total} (25 transactions per page)
        </p>
        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setPage((p) => Math.max(1, p - 1));
                }}
                aria-disabled={page === 1}
                className={page === 1 ? "pointer-events-none opacity-50" : ""}
              />
            </PaginationItem>
            {Array.from({ length: total }, (_, i) => i + 1).map((p) => (
              <PaginationItem key={p}>
                <PaginationLink
                  href="#"
                  isActive={p === page}
                  onClick={(e) => {
                    e.preventDefault();
                    setPage(p);
                  }}
                >
                  {p}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setPage((p) => Math.min(total, p + 1));
                }}
                aria-disabled={page === total}
                className={
                  page === total ? "pointer-events-none opacity-50" : ""
                }
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    );
  },
};
