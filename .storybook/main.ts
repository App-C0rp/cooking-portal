import tailwindcss from "@tailwindcss/vite";
import type { StorybookConfig } from "@storybook/nextjs-vite";
import { mergeConfig } from "vite";

const config: StorybookConfig = {
  framework: "@storybook/nextjs-vite",
  stories: ["../src/components/ui/**/*.stories.tsx"],
  async viteFinal(config) {
    return mergeConfig(config, { plugins: [tailwindcss()] });
  },
};

export default config;
