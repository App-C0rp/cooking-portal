import { HugeiconsIcon, type HugeiconsIconProps } from "@hugeicons/react";
import { cn } from "cn";

export interface IconProps extends Omit<
  HugeiconsIconProps,
  "aria-hidden" | "aria-label" | "role"
> {
  label?: string;
  /** Enable only for glyphs whose meaning follows reading direction. */
  directional?: boolean;
}

export function Icon({
  label,
  directional = false,
  className,
  ...props
}: IconProps) {
  return (
    <HugeiconsIcon
      {...props}
      className={cn(
        "shrink-0",
        directional && "[scale:var(--ui-directional-icon-scale,none)]",
        className,
      )}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    />
  );
}
