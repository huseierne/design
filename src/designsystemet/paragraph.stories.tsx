// Copied from Designsystemet v1.25.0 (MIT, see LICENSE) by
// scripts/copy-designsystemet-stories.mjs. Do not edit: run `yarn copy:ds-stories`.
import preview from '../../.storybook/preview';

import { Paragraph } from '../react';

const meta = preview.meta({
  title: 'Design system/Designsystemet/Typography/Paragraph',
  component: Paragraph,
});

export const Preview = meta.story({
  args: {
    children:
      'Personvernerklæringen gir informasjon om hvilke personopplysninger vi behandler, hvordan disse blir behandlet og hvilke rettigheter du har.',
    variant: 'default',
  },
});
