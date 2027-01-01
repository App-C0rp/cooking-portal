"use client";

import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import type { ReactNode } from "react";

import { IconButton } from "@/components/ui/icon-button";

import { useHomeCarousel } from "../hooks/useHomeCarousel";

interface HomeCarouselProps {
  items: { id: number; title: string; card: ReactNode }[];
}

const formatCount = new Intl.NumberFormat("ar-EG");

export function HomeCarousel({ items }: HomeCarouselProps) {
  const { index, move } = useHomeCarousel(items.length);
  const activeItem = items[index];

  return (
    <>
      <ul aria-label="الوصفات المميزة">
        {items.map(({ id, card }, itemIndex) => (
          <li key={id} hidden={itemIndex !== index}>
            {card}
          </li>
        ))}
      </ul>
      {items.length > 1 && (
        <div className="flex items-center justify-center gap-3">
          <IconButton
            label="الوصفة السابقة"
            icon={ArrowLeft01Icon}
            directional
            className="size-11"
            onClick={() => move(-1)}
          />
          <p className="min-w-12 text-center text-sm tabular-nums">
            {formatCount.format(index + 1)} / {formatCount.format(items.length)}
          </p>
          <p role="status" className="sr-only">
            {activeItem?.title}
          </p>
          <IconButton
            label="الوصفة التالية"
            icon={ArrowRight01Icon}
            directional
            className="size-11"
            onClick={() => move(1)}
          />
        </div>
      )}
    </>
  );
}
