import { cva, type VariantProps } from "class-variance-authority";

const styles = cva(
  "inline-flex w-fit items-center rounded-full px-2.5 py-1 text-xs font-semibold",
  {
    variants: {
      tone: {
        neutral: "bg-muted text-foreground",
        accent: "bg-amber-100 text-amber-950",
      },
    },
    defaultVariants: { tone: "neutral" },
  },
);

interface BadgeProps extends VariantProps<typeof styles> {
  children: string;
}

export function Badge({ children, tone }: BadgeProps) {
  return <span className={styles({ tone })}>{children}</span>;
}
