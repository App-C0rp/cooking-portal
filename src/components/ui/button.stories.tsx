import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";

import { Button } from "./button";

const meta = {
  title: "UI/Button",
  component: Button,
  args: { children: "متابعة" },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Outline: Story = {
  args: { variant: "outline", children: "رجوع" },
};

function DisabledExample() {
  const [activated, setActivated] = useState(false);
  return (
    <div className="space-y-3">
      <div className="flex gap-2">
        <Button disabled onClick={() => setActivated(true)}>
          متابعة
        </Button>
        <Button variant="outline">رجوع</Button>
      </div>
      <p role="status">{activated ? "تم التنفيذ" : "لم يتم التنفيذ"}</p>
    </div>
  );
}

export const Disabled: Story = {
  args: { disabled: true },
  render: () => <DisabledExample />,
};

export const WithIcon: Story = {
  render: (args) => (
    <Button {...args}>
      <svg
        data-icon="inline-start"
        aria-hidden="true"
        viewBox="0 0 16 16"
        fill="currentColor"
      >
        <circle cx="8" cy="8" r="3" />
      </svg>
      {args.children}
    </Button>
  ),
};
