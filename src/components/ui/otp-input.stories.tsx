import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { OtpInput } from "./otp-input";

const meta = {
  title: "UI/OTP Input",
  component: OtpInput,
  args: { label: "رمز التحقق", description: "اكتب الرمز اللي وصلك" },
} satisfies Meta<typeof OtpInput>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const FixedLengthExample: Story = { args: { maxLength: 4 } };
export const Invalid: Story = { args: { error: "الرمز غير صحيح" } };
