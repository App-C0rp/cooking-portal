import { Add01Icon } from "@hugeicons/core-free-icons";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState, type ComponentProps } from "react";

import { IconButton } from "./icon-button";

const meta = {
  title: "UI/Icon Button",
  component: IconButton,
  args: { label: "إضافة", icon: Add01Icon },
} satisfies Meta<typeof IconButton>;

export default meta;
type Story = StoryObj<typeof meta>;

function InteractiveExample(props: ComponentProps<typeof IconButton>) {
  const [added, setAdded] = useState(false);
  return (
    <div className="space-y-2">
      <IconButton {...props} onClick={() => setAdded(true)} />
      <p role="status">{added ? "تمت الإضافة" : "لم تتم الإضافة"}</p>
    </div>
  );
}

export const Default: Story = {
  render: (args) => <InteractiveExample {...args} />,
};
export const Disabled: Story = { ...Default, args: { disabled: true } };
