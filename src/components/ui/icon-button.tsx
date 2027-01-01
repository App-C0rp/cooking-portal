import type { ComponentProps } from "react";

import { Button } from "./button";
import { Icon, type IconProps } from "./icon";

interface IconButtonProps extends Omit<
  ComponentProps<typeof Button>,
  "aria-label" | "children" | "size"
> {
  label: string;
  icon: IconProps["icon"];
  directional?: boolean;
}

export function IconButton({
  label,
  icon,
  directional,
  variant = "outline",
  ...props
}: IconButtonProps) {
  return (
    <Button {...props} aria-label={label} variant={variant} size="icon-lg">
      <Icon icon={icon} directional={directional} className="size-6" />
    </Button>
  );
}
