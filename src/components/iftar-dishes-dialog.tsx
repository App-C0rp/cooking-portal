"use client";

import { Dialog } from "@base-ui/react/dialog";

import { Button } from "@/components/ui/button";

export function IftarDishesDialog() {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button />}>اختار أطباق الفطار</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-black/50" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 w-11/12 max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-lg bg-background p-6 text-foreground shadow-lg">
          <Dialog.Title className="mb-4 text-lg font-semibold">
            السفرة فيها إيه؟
          </Dialog.Title>
          <Dialog.Close render={<Button variant="outline" />}>
            إغلاق
          </Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
