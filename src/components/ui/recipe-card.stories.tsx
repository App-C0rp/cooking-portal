import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { RecipeCard } from "./recipe-card";

const meta = {
  title: "UI/Recipe Card",
  component: RecipeCard,
  decorators: [
    (Story) => (
      <div className="max-w-64">
        <Story />
      </div>
    ),
  ],
  args: {
    recipe: {
      id: 7,
      title: "عدس بالكمون",
      cook_minutes: 25,
      image: null,
      is_locked: false,
    },
  },
} satisfies Meta<typeof RecipeCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MissingImage: Story = {};

export const Locked: Story = {
  args: {
    mediaAspect: "portrait-on-desktop",
    recipe: {
      id: 9,
      title: "طاجن خضار بالبهارات",
      cook_minutes: 40,
      image: null,
      is_locked: true,
    },
  },
};

export const Editorial: Story = {
  args: { variant: "editorial", mediaAspect: "portrait-on-desktop" },
};

export const Category: Story = {
  args: { variant: "category" },
};

export const IsolatedLtr: Story = {
  args: Editorial.args,
  decorators: [
    (Story) => (
      <div dir="ltr">
        <Story />
      </div>
    ),
  ],
};
