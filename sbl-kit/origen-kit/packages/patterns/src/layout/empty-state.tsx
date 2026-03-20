import * as React from "react";
import { cn } from "@origen-kit/ui";

export interface EmptyStateProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Optional icon (e.g. Users from lucide-react) */
  icon?: React.ReactNode;
  /** Message to display */
  message: React.ReactNode;
}

export function EmptyState({
  icon,
  message,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-8 text-center",
        className,
      )}
      {...props}
    >
      {icon ? (
        <span className="[&_svg]:text-muted-foreground mb-2 [&_svg]:size-12">
          {icon}
        </span>
      ) : null}
      <p className="text-muted-foreground">{message}</p>
    </div>
  );
}
