import type { StoryObj } from '@storybook/react-vite';
import type { FormEvent } from 'react';

/** Keeps Storybook from leaving the story when a form in it is submitted */
const stay = (event: FormEvent) => event.preventDefault();

/**
 * A story for the web stories: it renders plain HTML as it is, and shows
 * exactly that HTML under "Show code", ready to copy into a page.
 *
 * Build the markup with the class names from `styles`, so it always has the
 * real names: `<span class="${styles.logo}">`.
 */
export const html = (markup: string): StoryObj => ({
  render: () => (
    <div
      // Our own static markup, never user input
      // biome-ignore lint/security/noDangerouslySetInnerHtml: see above
      dangerouslySetInnerHTML={{ __html: markup }}
      onSubmit={stay}
    />
  ),
  parameters: { docs: { source: { code: markup, language: 'html' } } },
});

/** HTML that lays out its children in a row, for stories with several. */
export const row = (...children: string[]) =>
  `<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 1rem">
${children.join('\n')}
</div>`;

/** HTML that stacks its children, for stories with several. */
export const stack = (...children: string[]) =>
  `<div style="display: grid; gap: 1rem">
${children.join('\n')}
</div>`;
