import path from "path";
import { dirname } from "path";
import { fileURLToPath } from "url";

console.log(">>> STORYBOOK MAIN.JS LOADED <<<");

// Resolve the directory of this file
const __dirname = dirname(fileURLToPath(import.meta.url));

// Resolve the monorepo root (4 levels up)
const rootPath = path.resolve(__dirname, "../../..");

function getAbsolutePath(value) {
  return dirname(fileURLToPath(import.meta.resolve(`${value}/package.json`)));
}

/** @type { import('@storybook/web-components-vite').StorybookConfig } */
const config = {
  stories: ["../../../packages/**/*.stories.js"],

  addons: [
    getAbsolutePath("@chromatic-com/storybook"),
    getAbsolutePath("@storybook/addon-vitest"),
    getAbsolutePath("@storybook/addon-a11y"),
    getAbsolutePath("@storybook/addon-docs"),
  ],

  framework: {
    name: getAbsolutePath("@storybook/web-components-vite"),
    options: {},
  },

  viteFinal: async (viteConfig) => {
    console.log(">>> rootPath:", rootPath);
    console.log(
      ">>> resolved story path:",
      path.resolve(rootPath, "packages/button/stories/button.stories.js")
    );

    viteConfig.server = viteConfig.server || {};
    viteConfig.server.fs = viteConfig.server.fs || {};
    viteConfig.server.fs.allow = [rootPath];

    return viteConfig;
  },
};

export default config;
