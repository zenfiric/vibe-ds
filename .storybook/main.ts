import type { StorybookConfig } from '@storybook/nextjs-vite';

const config: StorybookConfig = {
  stories: ['../src/**/*.stories.@(ts|tsx|mdx)'],
  addons: [
    '@storybook/addon-a11y',
    '@storybook/addon-docs',
  ],
  framework: {
    name: '@storybook/nextjs-vite',
  },
  // Disable auto refs discovery to avoid JSON parse issues on Windows encodings
  refs: {},
  staticDirs: ['../public'],
};

export default config;
