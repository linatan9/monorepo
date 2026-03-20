import * as React from "react";
import { Input, cn } from "@origen-kit/ui";

export interface LabeledInputProps extends React.ComponentPropsWithoutRef<"input"> {
  label: string;
  hint?: string;
  error?: string;
}

export function LabeledInput({
  id,
  label,
  hint,
  error,
  className,
  ...props
}: LabeledInputProps) {
  const inputId = id ?? props.name ?? label.toLowerCase().replace(/\s+/g, "-");
  const describedBy = error
    ? `${inputId}-error`
    : hint
      ? `${inputId}-hint`
      : undefined;

  return (
    <div className="space-y-1.5">
      <label htmlFor={inputId} className="text-sm font-medium">
        {label}
      </label>
      <Input
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={describedBy}
        className={cn(
          error ? "border-destructive focus-visible:ring-destructive" : "",
          className,
        )}
        {...props}
      />
      {error ? (
        <p id={`${inputId}-error`} className="text-destructive text-xs">
          {error}
        </p>
      ) : hint ? (
        <p id={`${inputId}-hint`} className="text-muted-foreground text-xs">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
