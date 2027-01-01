"use client";

import { cn } from "cn";
import { useId, type ComponentProps } from "react";

export interface TextInputProps extends ComponentProps<"input"> {
  label: string;
  description?: string;
  error?: string;
}

export function TextInput({
  id,
  label,
  description,
  error,
  className,
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
  ...props
}: TextInputProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const descriptionId = description ? `${fieldId}-description` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;

  return (
    <div className="grid gap-1.5">
      <label htmlFor={fieldId} className="text-sm font-semibold">
        {label}
      </label>
      <input
        {...props}
        id={fieldId}
        aria-describedby={
          [describedBy, descriptionId, errorId].filter(Boolean).join(" ") ||
          undefined
        }
        aria-invalid={error ? true : invalid}
        className={cn(
          "min-h-11 w-full min-w-0 rounded-lg border border-muted-foreground bg-background px-3 py-2",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground",
          "aria-invalid:border-destructive disabled:opacity-50",
          className,
        )}
      />
      {description && (
        <p id={descriptionId} className="text-sm text-muted-foreground">
          {description}
        </p>
      )}
      {error && (
        <p id={errorId} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
