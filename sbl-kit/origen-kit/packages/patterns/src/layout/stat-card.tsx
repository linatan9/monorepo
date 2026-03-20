import * as React from "react";
import { Card, CardContent, cn } from "@origen-kit/ui";

export interface StatCardProps {
  label: string;
  value: React.ReactNode;
  /** Optional change text (e.g. "+12% this month") */
  change?: React.ReactNode;
  /** Icon to show in the header (e.g. TrendingUp from lucide-react) */
  icon?: React.ReactNode;
  /** Icon wrapper: CSS background (e.g. linear-gradient) or className for Tailwind */
  iconBackgroundStyle?: React.CSSProperties["background"];
  iconClassName?: string;
  /** Optional class for the value (e.g. text-emerald-600, text-purple-600) */
  valueClassName?: string;
  className?: string;
  contentClassName?: string;
}

export function StatCard({
  label,
  value,
  change,
  icon,
  iconBackgroundStyle,
  iconClassName,
  valueClassName,
  className,
  contentClassName,
}: StatCardProps) {
  const iconWrapStyle = iconBackgroundStyle
    ? { background: iconBackgroundStyle }
    : undefined;

  return (
    <Card
      className={cn(
        "border-primary/20 bg-card text-card-foreground rounded-lg border-2 shadow-sm",
        className,
      )}
    >
      <CardContent className={cn("p-6", contentClassName)}>
        {icon ? (
          <div
            className={cn(
              "mb-4 flex h-12 w-12 items-center justify-center rounded-xl",
              iconClassName,
            )}
            style={iconWrapStyle}
          >
            <span className="[&_svg]:size-6 [&_svg]:text-white">{icon}</span>
          </div>
        ) : null}
        <p
          className={cn(
            "mb-1 text-3xl font-bold",
            valueClassName ?? "text-foreground",
          )}
        >
          {value}
        </p>
        <p className="text-muted-foreground mb-1 text-sm">{label}</p>
        {change ? (
          <p className="text-xs font-semibold text-emerald-600">{change}</p>
        ) : null}
      </CardContent>
    </Card>
  );
}
