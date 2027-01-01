import { Suspense } from "react";

import { Dialog } from "@/components/ui/dialog";

import { RamadanDetails } from "./home-feeds";

export function RamadanPanel() {
  return (
    <section
      aria-labelledby="ramadan-title"
      className="flex min-w-0 flex-col items-start gap-4 rounded-2xl border border-(--or-planner-stroke) bg-(image:--or-iftar-fill) p-4 shadow-(--or-shadow-planner) sm:p-6 [&>button]:mt-auto [&>button]:h-auto [&>button]:min-h-11 [&>button]:w-full [&>button]:bg-(image:--or-cta-fill) [&>button]:font-bold [&>button]:text-(--or-cta-text)"
    >
      <h2
        id="ramadan-title"
        className="font-(family-name:--home-display) text-2xl font-bold"
      >
        رمضان كريم
      </h2>
      <Suspense fallback={<p className="text-sm">جارٍ تحميل بيانات رمضان…</p>}>
        <RamadanDetails />
      </Suspense>
      <Dialog
        triggerLabel="خطط الفطار"
        title="السفرة فيها إيه؟"
        closeLabel="إغلاق"
      />
    </section>
  );
}
