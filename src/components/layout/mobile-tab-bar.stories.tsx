import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { Button } from "@/components/ui/button";

import { MobileTabBar } from "./mobile-tab-bar";

const meta = {
  title: "UI/Mobile Tab Bar",
  component: MobileTabBar,
  args: { currentPath: "/chef-picks" },
  parameters: { layout: "fullscreen" },
  decorators: [
    (Story) => (
      <div className="mx-auto grid h-dvh max-w-sm grid-rows-[minmax(0,1fr)_auto]">
        <main
          tabIndex={0}
          className="overflow-y-auto focus-visible:outline-2 focus-visible:-outline-offset-2"
        >
          <div className="flex min-h-[135dvh] flex-col justify-between p-4">
            <h1 className="text-2xl font-bold">اختيارات الشيف</h1>
            <div className="space-y-3">
              <p>وصلت لنهاية المحتوى.</p>
              <Button>آخر إجراء</Button>
            </div>
          </div>
        </main>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof MobileTabBar>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const IsolatedLtr: Story = { parameters: { direction: "ltr" } };
