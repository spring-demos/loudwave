import type { StorybookConfig } from "@storybook/react-vite";

const storybookBase = process.env.STORYBOOK_BASE ?? "/";

const config: StorybookConfig = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y"],
  framework: "@storybook/react-vite",
  async viteFinal(config) {
    config.base = storybookBase;
    if (storybookBase !== "/") {
      config.plugins = config.plugins ?? [];
      config.plugins.push({
        name: "prefix-public-asset-urls",
        enforce: "pre",
        transform(code, id) {
          if (!/\.(tsx?|css)$/.test(id) || id.includes("node_modules")) return null;
          if (!code.includes('"/fonts/') && !code.includes('"/media/') && !code.includes('"/icons/')) {
            return null;
          }
          const prefix = storybookBase.replace(/\/$/, "");
          return code
            .replaceAll('"/fonts/', `"${prefix}/fonts/`)
            .replaceAll('"/media/', `"${prefix}/media/`)
            .replaceAll('"/icons/', `"${prefix}/icons/`);
        },
      });
    }
    return config;
  },
};

export default config;
