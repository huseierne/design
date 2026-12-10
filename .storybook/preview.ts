import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import { definePreview } from '@storybook/react-vite';
// The stylesheet of the design system, for every story: the web stories only
// have class names, and do not import it themselves
import '../src/index';
import { customStyles } from './custom-styles';
import { huseierne } from './huseierne-theme';

// `definePreview`, for the stories copied from Designsystemet, which use
// `preview.meta()`. Our own stories (`Meta` and `StoryObj`) work with it too.
export default definePreview({
  // Give every component a documentation page
  tags: ['autodocs'],
  // Norwegian, like Huseierne: Designsystemet's components show their built-in
  // texts in the language of the page
  beforeAll() {
    document.documentElement.lang = 'nb';
  },
  decorators: [customStyles],
  parameters: {
    // The docs pages in the same look as the rest of Storybook
    docs: { theme: huseierne },
  },
  addons: [addonA11y(), addonDocs()],
});
