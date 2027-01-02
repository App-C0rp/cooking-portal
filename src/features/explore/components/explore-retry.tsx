"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";

import { Button } from "@/components/ui/button";

interface ExploreRetryProps {
  title: string;
  focusTargetId: string;
}

export function ExploreRetry({ title, focusTargetId }: ExploreRetryProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <div className="space-y-3 rounded-xl border border-(--or-border) bg-(--or-surface-soft) p-4">
      <p role="alert">{title}</p>
      <Button
        type="button"
        variant="outline"
        className="min-h-11 bg-(--or-surface)"
        aria-disabled={pending}
        onClick={() => {
          if (pending) return;
          document.getElementById(focusTargetId)?.focus();
          startTransition(() => router.refresh());
        }}
      >
        {pending ? "جارٍ إعادة المحاولة" : "إعادة المحاولة"}
      </Button>
    </div>
  );
}
