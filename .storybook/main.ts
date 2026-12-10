import type { StorybookConfig } from '@storybook/react-vite';

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  // docs: the pages of the brand guide. src: the components and their stories
  stories: ['../docs/**/*.mdx', '../src/**/*.stories.tsx'],
  addons: [
    '@storybook/addon-docs',
    '@storybook/addon-a11y',
    '@storybook/addon-vitest',
  ],
  // The sections of the brand guide, like design.mattilsynet.no. What is not
  // listed comes after, in the order the files are found.
  storySorts: [
    {
      order: [
        'Introduction',
        'Identity',
        'Branding',
        'Design system',
        ['Introduction', 'Components', 'Designsystemet'],
      ],
    },
  ],
  // The logo in the sidebar, see huseierne-theme.ts
  staticDirs: ['./public'],
  core: {
    disableTelemetry: true,
  },
};

export default config;
