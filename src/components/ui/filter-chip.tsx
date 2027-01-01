"use client";

import type { ReactNode } from "react";

import { Button } from "./button";

interface FilterChipProps {
  children: ReactNode;
  pressed: boolean;
  onPressedChange: (pressed: boolean) => void;
  disabled?: boolean;
}

export function FilterChip({
  children,
  pressed,
  onPressedChange,
  disabled,
}: FilterChipProps) {
  return (
    <Button
      type="button"
      variant={pressed ? "default" : "outline"}
      className="min-h-11"
      aria-pressed={pressed}
      disabled={disabled}
      onClick={() => onPressedChange(!pressed)}
    >
      {children}
    </Button>
  );
}
