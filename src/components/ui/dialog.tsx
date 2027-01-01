"use client";

import { Dialog as Primitive } from "@base-ui/react/dialog";
import type { ReactNode } from "react";

import { Button } from "./button";

interface DialogProps extends Pick<
  Primitive.Root.Props,
  "open" | "defaultOpen" | "onOpenChange"
> {
  triggerLabel: string;
  title: string;
  description?: string;
  closeLabel: string;
  children?: ReactNode;
}

export function Dialog({
  triggerLabel,
  title,
  description,
  closeLabel,
  children,
  ...root
}: DialogProps) {
  return (
    <Primitive.Root {...root}>
      <Primitive.Trigger render={<Button />}>{triggerLabel}</Primitive.Trigger>
      <Primitive.Portal>
        <Primitive.Backdrop className="fixed inset-0 z-40 bg-black/50" />
        <Primitive.Viewport className="fixed inset-0 z-50 grid place-items-center overflow-y-auto p-4">
          <Primitive.Popup className="w-full max-w-lg space-y-4 rounded-xl bg-background p-6 text-foreground shadow-lg">
            <Primitive.Title className="text-xl font-bold">
              {title}
            </Primitive.Title>
            {description && (
              <Primitive.Description className="text-muted-foreground">
                {description}
              </Primitive.Description>
            )}
            {children}
            <Primitive.Close render={<Button variant="outline" />}>
              {closeLabel}
            </Primitive.Close>
          </Primitive.Popup>
        </Primitive.Viewport>
      </Primitive.Portal>
    </Primitive.Root>
  );
}
