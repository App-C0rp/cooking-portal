import { cn } from "cn";

interface BrandLogoProps {
  decorative?: boolean;
  className?: string;
}

export function BrandLogo({ decorative = false, className }: BrandLogoProps) {
  return (
    <span
      className={cn(
        "inline-block text-2xl font-extrabold tracking-normal",
        className,
      )}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "مطبخنا"}
      aria-hidden={decorative || undefined}
    >
      مطبخنا
    </span>
  );
}
