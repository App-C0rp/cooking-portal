export function LoadingState({ label }: { label: string }) {
  return (
    <div role="status" className="inline-flex items-center gap-2">
      <span
        aria-hidden="true"
        className="size-5 rounded-full border-2 border-current border-e-transparent motion-safe:animate-spin"
      />
      <span>{label}</span>
    </div>
  );
}
