import type { StorybookConfig } from "@storybook/html-vite";

const config: StorybookConfig = {
  framework: "@storybook/html-vite",
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y", "@chromatic-com/storybook"],
  staticDirs: ["../public"],
  viteFinal: (config) => {
    config.base = process.env.STORYBOOK_BASE || "/";
    return config;
  },
  managerHead: (head) => `
  ${head}
  <link rel="icon" href="favicon.ico" type="image/x-icon" />
`,
};
export default config;
