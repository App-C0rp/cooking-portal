import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { useState } from "react";

import { Button } from "./button";
import { EmptyState } from "./empty-state";

const meta = {
  title: "UI/Empty State",
  component: EmptyState,
  args: {
    title: "مفيش عناصر هنا",
    description: "العناصر اللي تضيفها هتظهر هنا.",
  },
} satisfies Meta<typeof EmptyState>;

export default meta;
type Story = StoryObj<typeof meta>;

function Action() {
  const [added, setAdded] = useState(false);
  return (
    <>
      <Button onClick={() => setAdded(true)}>إضافة عنصر</Button>
      <p role="status">{added ? "تمت الإضافة" : ""}</p>
    </>
  );
}

export const Default: Story = {};
export const WithAction: Story = { args: { action: <Action /> } };
