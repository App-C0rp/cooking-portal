import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";

import { QuantityStepper } from "./quantity-stepper";

const meta = {
  title: "UI/Quantity Stepper",
  component: QuantityStepper,
} satisfies Meta<typeof QuantityStepper>;
export default meta;

const formatValue = new Intl.NumberFormat("ar-EG").format;

function Example({ initial }: { initial: number }) {
  const [value, setValue] = useState(initial);
  return (
    <QuantityStepper
      label="الكمية"
      decreaseLabel="تقليل الكمية"
      increaseLabel="زيادة الكمية"
      min={1}
      max={2}
      value={value}
      onValueChange={setValue}
      formatValue={formatValue}
    />
  );
}

export const Default: StoryObj = { render: () => <Example initial={1} /> };
export const AtMaximum: StoryObj = { render: () => <Example initial={2} /> };
