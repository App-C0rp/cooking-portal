import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { SharedNavigation } from "./shared-navigation";

const meta = {
  title: "UI/Shared Navigation",
  component: SharedNavigation,
  args: { currentPath: "/chef-picks" },
} satisfies Meta<typeof SharedNavigation>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const NoCurrentDestination: Story = { args: { currentPath: "/search" } };
export const UnavailableDestinations: Story = {
  args: { currentPath: "/", layout: "tabs", availableHrefs: ["/"] },
};
