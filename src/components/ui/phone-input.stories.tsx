import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { PhoneInput } from "./phone-input";

const meta = {
  title: "UI/Phone Input",
  component: PhoneInput,
  args: { label: "رقم الموبايل", placeholder: "+20" },
} satisfies Meta<typeof PhoneInput>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Invalid: Story = { args: { error: "تأكد من رقم الموبايل" } };
