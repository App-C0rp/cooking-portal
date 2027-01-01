export default function NotFound() {
  return (
    <div className="rounded-2xl border border-(--or-border) bg-(--or-surface-soft) p-6">
      <h1 className="font-(family-name:--recipe-display) text-3xl font-bold">
        الوصفة غير موجودة
      </h1>
      <p>يمكنك الرجوع إلى الرئيسية لتصفح وصفات أخرى.</p>
    </div>
  );
}
