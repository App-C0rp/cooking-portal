interface FeedbackMessageProps {
  tone: "success" | "error";
  title: string;
  children: string;
}

export function FeedbackMessage({
  tone,
  title,
  children,
}: FeedbackMessageProps) {
  const isError = tone === "error";
  return (
    <div
      role={isError ? "alert" : "status"}
      className={
        isError
          ? "rounded-lg bg-red-50 p-4 text-red-900"
          : "rounded-lg bg-emerald-50 p-4 text-emerald-900"
      }
    >
      <p className="font-bold">{title}</p>
      <p className="text-sm">{children}</p>
    </div>
  );
}
