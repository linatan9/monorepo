import * as React from "react";
import { cn } from "@origen-kit/ui";

export interface ListRowProps extends React.HTMLAttributes<HTMLDivElement> {}

const listRowClassName =
  "rounded-lg border-2 border-border bg-card p-4 transition-all hover:border-primary/30";

export function ListRow({ className, ...props }: ListRowProps) {
  return <div className={cn(listRowClassName, className)} {...props} />;
}

export { listRowClassName };
