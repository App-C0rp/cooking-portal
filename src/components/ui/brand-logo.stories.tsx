import type { Meta, StoryObj } from "@storybook/nextjs-vite";

import { BrandLogo } from "./brand-logo";

const meta = { title: "UI/Brand Logo", component: BrandLogo } satisfies Meta<
  typeof BrandLogo
>;
export default meta;

export const Default: StoryObj<typeof meta> = {};
export const Decorative: StoryObj<typeof meta> = { args: { decorative: true } };
