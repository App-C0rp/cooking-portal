import { useState } from "react";

export function useHomeCarousel(itemCount: number) {
  const [index, setIndex] = useState(0);

  function move(offset: number) {
    if (itemCount > 1) {
      setIndex((current) => (current + offset + itemCount) % itemCount);
    }
  }

  return { index, move };
}
