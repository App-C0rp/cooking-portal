import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";

import { FilterChip } from "./filter-chip";

const meta = { title: "UI/Filter Chip", component: FilterChip } satisfies Meta<
  typeof FilterChip
>;
export default meta;

function Example({ initiallyPressed = false }: { initiallyPressed?: boolean }) {
  const [pressed, setPressed] = useState(initiallyPressed);
  return (
    <FilterChip pressed={pressed} onPressedChange={setPressed}>
      الأحدث
    </FilterChip>
  );
}

export const Default: StoryObj = { render: () => <Example /> };
export const Selected: StoryObj = {
  render: () => <Example initiallyPressed />,
};
