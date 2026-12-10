// Copied from Designsystemet v1.25.0 (MIT, see LICENSE) by
// scripts/copy-designsystemet-stories.mjs. Do not edit: run `yarn copy:ds-stories`.
import preview from '../../.storybook/preview';

import { ValidationMessage } from '../react';

const meta = preview.meta({
  title: 'Design system/Designsystemet/Typography/ValidationMessage',
  component: ValidationMessage,
});

export const Preview = meta.story({
  args: {
    children: 'Dette er en valideringsmelding.',
  },
});
