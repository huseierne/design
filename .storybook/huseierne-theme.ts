import { create } from 'storybook/theming';

/**
 * Storybook's own look: the sidebar, the toolbar and the docs pages.
 * The colors and the font are those of `designsystemet.config.json`.
 *
 * The logo is `public/huseierne-logo.svg`, a copy of
 * `src/logo/assets/horizontal.svg` with the wordmark filled in green, since an
 * `<img>` cannot follow `currentColor`.
 */
export const huseierne = create({
  base: 'light',

  brandTitle: 'Huseierne Design',
  brandUrl: './',
  brandImage: './huseierne-logo.svg',
  brandTarget: '_self',

  fontBase: '"Work Sans", sans-serif',

  colorPrimary: '#102622', // neutral
  colorSecondary: '#102622', // the selected item in the sidebar

  appBg: '#F3F8F7', // a light tint of primary, #8CC5BB
  appContentBg: '#FFFFFF',
  appPreviewBg: '#FFFFFF',
  appBorderColor: '#D5E8E4',
  appBorderRadius: 8,

  textColor: '#102622',
  textInverseColor: '#FFFFFF',

  barTextColor: '#3D524E',
  barSelectedColor: '#102622',
  barHoverColor: '#102622',
  barBg: '#FFFFFF',
});
