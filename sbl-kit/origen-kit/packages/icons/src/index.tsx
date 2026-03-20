import * as React from "react";

export interface IconPlaceholderProps extends Omit<
  React.SVGProps<SVGSVGElement>,
  "children"
> {
  title?: string;
}

export function IconPlaceholder({
  title = "Icon",
  ...props
}: IconPlaceholderProps) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-label={title}
      role="img"
      {...props}
    >
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M8 16l2-3 2 2 3-4 3 5" />
    </svg>
  );
}
