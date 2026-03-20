import * as React from "react";
import {
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
  Button,
  cn,
} from "@origen-kit/ui";

export interface PageHeaderBreadcrumb {
  label: string;
  href?: string;
}

export interface PageHeaderProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "title"
> {
  title: React.ReactNode;
  description?: React.ReactNode;
  breadcrumbs?: PageHeaderBreadcrumb[];
  badge?: React.ReactNode;
  primaryActionLabel?: string;
  /** Custom content for primary button (e.g. icon + text); overrides primaryActionLabel when set */
  primaryAction?: React.ReactNode;
  /** Optional class for the primary button */
  primaryActionClassName?: string;
  /** Use "admin" for dark gradient, "partner" for indigo-purple gradient primary button */
  primaryActionVariant?: "default" | "admin" | "partner";
  secondaryActionLabel?: string;
  onPrimaryAction?: () => void;
  onSecondaryAction?: () => void;
}

export function PageHeader({
  title,
  description,
  breadcrumbs,
  badge,
  primaryActionLabel,
  primaryAction,
  primaryActionClassName,
  primaryActionVariant,
  secondaryActionLabel,
  onPrimaryAction,
  onSecondaryAction,
  className,
  ...props
}: PageHeaderProps) {
  return (
    <div className={cn("space-y-3", className)} {...props}>
      {breadcrumbs?.length ? (
        <Breadcrumb>
          <BreadcrumbList>
            {breadcrumbs.map((item, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <React.Fragment key={`${item.label}-${idx}`}>
                  <BreadcrumbItem>
                    {item.href && !isLast ? (
                      <BreadcrumbLink href={item.href}>
                        {item.label}
                      </BreadcrumbLink>
                    ) : (
                      <span
                        className={cn(
                          "text-foreground",
                          isLast ? "font-normal" : "",
                        )}
                      >
                        {item.label}
                      </span>
                    )}
                  </BreadcrumbItem>
                  {!isLast ? <BreadcrumbSeparator /> : null}
                </React.Fragment>
              );
            })}
          </BreadcrumbList>
        </Breadcrumb>
      ) : null}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold leading-none tracking-tight">
              {title}
            </h1>
            {badge ? <Badge variant="secondary">{badge}</Badge> : null}
          </div>
          {description ? (
            <p className="text-muted-foreground text-sm">{description}</p>
          ) : null}
        </div>

        {(primaryActionLabel || primaryAction || secondaryActionLabel) && (
          <div className="flex flex-wrap gap-2">
            {secondaryActionLabel ? (
              <Button variant="outline" onClick={onSecondaryAction}>
                {secondaryActionLabel}
              </Button>
            ) : null}
            {(primaryActionLabel || primaryAction) && onPrimaryAction ? (
              <Button
                onClick={onPrimaryAction}
                variant={
                  primaryActionVariant === "admin"
                    ? "admin"
                    : primaryActionVariant === "partner"
                      ? "partner"
                      : undefined
                }
                className={primaryActionClassName}
              >
                {primaryAction ?? primaryActionLabel}
              </Button>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
}
