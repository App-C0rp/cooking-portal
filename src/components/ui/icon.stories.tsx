import { ArrowLeft01Icon, PlayIcon } from "@hugeicons/core-free-icons";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Icon } from "./icon";

const meta = {
  title: "UI/Icon",
  component: Icon,
  args: { icon: ArrowLeft01Icon },
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="flex gap-4">
      <Icon {...args} label="السابق" directional />
      <Icon icon={PlayIcon} data-testid="decoration" />
    </div>
  ),
};

export const IsolatedLtr: Story = {
  ...Default,
  parameters: { direction: "ltr" },
};

export const NestedLtr: Story = {
  ...Default,
  decorators: [
    (Story) => (
      <div dir="ltr">
        <Story />
      </div>
    ),
  ],
};
