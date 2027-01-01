import type { Preview } from "@storybook/nextjs-vite";
import "../src/app/globals.css";

const preview: Preview = {
  decorators: [
    (Story, { parameters }) => {
      // Portals render outside the story subtree and inherit from this root.
      document.documentElement.lang = "ar-EG";
      document.documentElement.dir =
        parameters.direction === "ltr" ? "ltr" : "rtl";
      return Story();
    },
  ],
};

export default preview;
