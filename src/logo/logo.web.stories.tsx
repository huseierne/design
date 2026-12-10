import type { Meta, StoryObj } from '@storybook/react-vite';
import { html } from '../../.storybook/html-story';
import { styles } from '../index';
import { logoSvgs } from './logo.react';

type Variant = keyof typeof logoSvgs;

/** The HTML of the logo, exactly as the story renders it. */
const logoHtml = (variant: Variant, style = '') =>
  `<span class="${styles.logo}" data-variant="${variant}" role="img" aria-label="Huseierne"${style ? ` style="${style}"` : ''}>
  ${logoSvgs[variant].trim()}
</span>`;

/**
 * The logo in plain HTML and CSS, for pages without React.
 *
 * 1. Load the stylesheet of the design system once:
 *    `<link rel="stylesheet" href="…/@huseierne/design/dist/style.css">`
 *    (or `import '@huseierne/design/style.css'`).
 * 2. Copy the HTML of the form you need from **Show code**.
 *
 * The class name `huseierne-logo` is stable, so it works without JavaScript.
 * Set `--huseierne-logo-height` to change the size (default 56px).
 * The wordmark follows the text color; the house blocks keep the brand colors.
 */
const meta = {
  title: 'Design system/Components/Logo/HTML',
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/** The house blocks above the wordmark. Use it where there is room. */
export const Full: Story = html(logoHtml('full'));

/** The house blocks beside the wordmark, where the full logo is too tall. */
export const Horizontal: Story = html(logoHtml('horizontal'));

/** The wordmark alone, for narrow spaces such as a header on mobile. */
export const Wordmark: Story = html(logoHtml('wordmark'));

/** `--huseierne-logo-height` sets the height; the width follows. */
export const Sizes: Story = html(
  `<div style="display: flex; align-items: flex-end; gap: 2rem">
${logoHtml('full', '--huseierne-logo-height: var(--ds-size-10)')}
${logoHtml('full')}
${logoHtml('full', '--huseierne-logo-height: 5rem')}
</div>`,
);

/** In dark mode the wordmark turns light; the house blocks stay the same. */
export const DarkMode: Story = html(
  `<div data-color-scheme="dark" style="display: flex; align-items: flex-end; gap: 2rem; padding: 1.5rem; background: var(--ds-color-neutral-background-default)">
${logoHtml('full')}
${logoHtml('horizontal', '--huseierne-logo-height: var(--ds-size-6)')}
</div>`,
);
