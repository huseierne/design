/// <reference types="vitest/config" />
import { resolve } from 'node:path';
import { storybookTest } from '@storybook/addon-vitest/vitest-plugin';
import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vite';
import pkg from './package.json' with { type: 'json' };

// Everything applications install themselves stays out of the bundle.
const external = [
  ...Object.keys(pkg.dependencies),
  ...Object.keys(pkg.peerDependencies),
];

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  css: {
    modules: {
      // The class names are public API, also for pages without JavaScript:
      // `.search` becomes `huseierne-search`. Renaming one is a breaking change.
      generateScopedName: 'huseierne-[local]',
      // `.search-input` in CSS is `styles.searchInput` in JS
      localsConvention: 'camelCaseOnly',
    },
  },
  build: {
    lib: {
      entry: {
        index: resolve(import.meta.dirname, 'src/index.ts'),
        react: resolve(import.meta.dirname, 'src/react.ts'),
        'react-colors': resolve(import.meta.dirname, 'src/react-colors.ts'),
      },
      formats: ['es'],
      cssFileName: 'style',
    },
    rolldownOptions: {
      external: (id) =>
        external.some((dep) => id === dep || id.startsWith(`${dep}/`)),
    },
  },
  // Story tests: every story is a test, run in headless Chromium.
  // Run them with `npx storybook tools test run`.
  // https://storybook.js.org/docs/writing-tests/integrations/vitest-addon
  test: {
    projects: [
      {
        extends: true,
        plugins: [
          storybookTest({
            configDir: resolve(import.meta.dirname, '.storybook'),
          }),
        ],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: playwright({}),
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
});
