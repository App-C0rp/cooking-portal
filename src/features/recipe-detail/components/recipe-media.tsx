"use client";

import Image from "next/image";
import { useState } from "react";

interface RecipeMediaProps {
  image: string;
}

export function RecipeMedia({ image }: RecipeMediaProps) {
  const [imageFailed, setImageFailed] = useState(false);
  if (imageFailed) return null;

  return (
    <div className="relative aspect-video overflow-hidden rounded-(--or-radius-xl) bg-(--or-timer-surface) lg:aspect-3/2">
      <Image
        src={image}
        alt=""
        fill
        unoptimized
        loading="eager"
        sizes="(min-width: 1024px) 60vw, 100vw"
        className="object-cover"
        onError={() => setImageFailed(true)}
      />
    </div>
  );
}
