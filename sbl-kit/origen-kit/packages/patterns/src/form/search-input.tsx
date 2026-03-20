import * as React from "react";
import { Input, cn } from "@origen-kit/ui";

export interface SearchInputProps extends Omit<
  React.ComponentProps<typeof Input>,
  "className"
> {
  /** Icon to show on the left (e.g. Search from lucide-react) */
  icon?: React.ReactNode;
  inputClassName?: string;
  className?: string;
}

export function SearchInput({
  icon,
  inputClassName,
  className,
  ...props
}: SearchInputProps) {
  return (
    <div className={cn("relative max-w-md flex-1", className)}>
      {icon ? (
        <div className="[&_svg]:text-muted-foreground pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 [&_svg]:size-5">
          {icon}
        </div>
      ) : null}
      <Input className={cn(icon && "pl-10", inputClassName)} {...props} />
    </div>
  );
}
