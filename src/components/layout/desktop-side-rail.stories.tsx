import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { DesktopSideRail } from "./desktop-side-rail";

const meta = {
  title: "UI/Desktop Side Rail",
  component: DesktopSideRail,
  args: { currentPath: "/chef-picks" },
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <div className="flex min-h-dvh">
        <Story />
        <main className="flex-1 p-8">
          <h1 className="text-2xl font-bold">اختيارات الشيف</h1>
        </main>
      </div>
    ),
  ],
} satisfies Meta<typeof DesktopSideRail>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const IsolatedLtr: Story = { parameters: { direction: "ltr" } };
