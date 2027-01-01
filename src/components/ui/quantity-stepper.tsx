"use client";

import { Add01Icon, MinusSignIcon } from "@hugeicons/core-free-icons";

import { IconButton } from "./icon-button";

interface QuantityStepperProps {
  label: string;
  decreaseLabel: string;
  increaseLabel: string;
  value: number;
  min: number;
  max: number;
  onValueChange: (value: number) => void;
  formatValue?: (value: number) => string;
}

/** A controlled control for whole-number quantities between min and max. */
export function QuantityStepper({
  label,
  decreaseLabel,
  increaseLabel,
  value,
  min,
  max,
  onValueChange,
  formatValue = String,
}: QuantityStepperProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex items-center gap-3"
    >
      <IconButton
        icon={MinusSignIcon}
        label={decreaseLabel}
        disabled={value <= min}
        focusableWhenDisabled
        onClick={() => onValueChange(Math.max(min, value - 1))}
      />
      <output className="min-w-6 text-center font-semibold tabular-nums">
        <bdi>{formatValue(value)}</bdi>
      </output>
      <IconButton
        icon={Add01Icon}
        label={increaseLabel}
        disabled={value >= max}
        focusableWhenDisabled
        onClick={() => onValueChange(Math.min(max, value + 1))}
      />
    </div>
  );
}
