"use client";

import Link from "next/link";
import { type ReactNode, useRef } from "react";

interface ExploreCategoryLinkProps {
  href: string;
  children: ReactNode;
  className: string;
  label?: string;
  focusTargetId: string;
}

export function ExploreCategoryLink({
  href,
  children,
  className,
  label,
  focusTargetId,
}: ExploreCategoryLinkProps) {
  const link = useRef<HTMLAnchorElement>(null);

  return (
    <Link
      ref={link}
      href={href}
      prefetch={false}
      scroll={false}
      aria-label={label}
      className={className}
      onNavigate={() => {
        if (link.current?.matches(":focus-visible")) {
          document.getElementById(focusTargetId)?.focus();
        }
      }}
    >
      {children}
    </Link>
  );
}
