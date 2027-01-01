import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Dialog } from "./dialog";

const meta = {
  title: "UI/Dialog",
  component: Dialog,
  args: {
    triggerLabel: "عرض التفاصيل",
    title: "التفاصيل",
    description: "راجع المعلومات قبل المتابعة.",
    closeLabel: "إغلاق",
  },
} satisfies Meta<typeof Dialog>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const InitiallyOpen: Story = { args: { defaultOpen: true } };
export const IsolatedLtr: Story = { parameters: { direction: "ltr" } };
