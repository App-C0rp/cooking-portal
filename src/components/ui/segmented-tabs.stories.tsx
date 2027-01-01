import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { SegmentedTabs } from "./segmented-tabs";

const meta = {
  title: "UI/Segmented Tabs",
  component: SegmentedTabs,
  args: {
    label: "نوع العرض",
    segments: [
      {
        value: "summary",
        label: "ملخص العرض",
        content: "نظرة سريعة على المحتوى",
      },
      { value: "details", label: "تفاصيل العرض", content: "المعلومات الكاملة" },
      { value: "notes", label: "الملاحظات", content: "ملاحظات إضافية" },
    ],
  },
} satisfies Meta<typeof SegmentedTabs>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const IsolatedLtr: Story = { parameters: { direction: "ltr" } };
