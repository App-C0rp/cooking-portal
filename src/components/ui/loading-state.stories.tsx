import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { LoadingState } from "./loading-state";

const meta = {
  title: "UI/Loading State",
  component: LoadingState,
  args: { label: "جاري تحميل المحتوى" },
} satisfies Meta<typeof LoadingState>;

export default meta;
export const Default: StoryObj<typeof meta> = {};
export const Saving: StoryObj<typeof meta> = {
  args: { label: "جاري حفظ التغييرات" },
};
