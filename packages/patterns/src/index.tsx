import React from "react";
import { Card } from "@platform-demo/ui";
import { cn } from "@platform-demo/shared-utils";

export interface PageHeaderProps {
  title: string;
  className?: string;
}

export function PageHeader({ title, className }: PageHeaderProps) {
  return <h1 className={cn("text-2xl font-bold", className)}>{title}</h1>;
}

export { Card };
