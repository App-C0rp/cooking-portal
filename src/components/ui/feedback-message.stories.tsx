import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { FeedbackMessage } from "./feedback-message";

const meta = {
  title: "UI/Feedback Message",
  component: FeedbackMessage,
} satisfies Meta<typeof FeedbackMessage>;
export default meta;

export const States: StoryObj = {
  render: () => (
    <div className="space-y-3">
      <FeedbackMessage tone="success" title="تم الحفظ">
        تقدر ترجع للمعلومات في أي وقت.
      </FeedbackMessage>
      <FeedbackMessage tone="error" title="تعذر الحفظ">
        حاول مرة تانية.
      </FeedbackMessage>
    </div>
  ),
};
