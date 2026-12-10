import postcssNesting from 'postcss-nesting';

/**
 * Vite picks this up for the library build and for Storybook.
 * `postcss-nesting` compiles native CSS nesting for browsers that lack it,
 * the same way @digdir/designsystemet-css is built.
 */
export default {
  plugins: [postcssNesting],
};
