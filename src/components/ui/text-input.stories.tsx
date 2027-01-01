import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { TextInput } from "./text-input";

const meta = {
  title: "UI/Text Input",
  component: TextInput,
  args: { label: "الاسم", description: "اكتب اسمك بالكامل" },
} satisfies Meta<typeof TextInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Invalid: Story = {
  args: { error: "الاسم مطلوب", required: true },
};
export const Disabled: Story = { args: { disabled: true } };
