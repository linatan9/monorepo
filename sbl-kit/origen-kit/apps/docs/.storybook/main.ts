import type { StorybookConfig } from "@storybook/react-vite";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { mergeConfig } from "vite";

const _dirname = dirname(fileURLToPath(import.meta.url));

const config: StorybookConfig = {
  stories: ["../src/**/*.mdx", "../src/**/*.stories.@(js|jsx|ts|tsx)"],
  addons: ["@storybook/addon-links", "@storybook/addon-docs"],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  async viteFinal(config) {
    return mergeConfig(config, {
      resolve: {
        alias: [
          {
            find: /^@origen-kit\/tokens\/styles\.css$/,
            replacement: resolve(
              _dirname,
              "../../../packages/tokens/styles.css",
            ),
          },
          {
            find: /^@origen-kit\/ui\/styles\.css$/,
            replacement: resolve(_dirname, "../../../packages/ui/styles.css"),
          },
          {
            find: /^@origen-kit\/ui$/,
            replacement: resolve(_dirname, "../../../packages/ui/src/index.ts"),
          },
          {
            find: /^@origen-kit\/patterns$/,
            replacement: resolve(
              _dirname,
              "../../../packages/patterns/src/index.ts",
            ),
          },
        ],
      },
    });
  },
};

export default config;
