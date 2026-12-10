// Copied from Designsystemet v1.25.0 (MIT, see LICENSE) by
// scripts/copy-designsystemet-stories.mjs. Do not edit: run `yarn copy:ds-stories`.
import preview from '../../.storybook/preview';

import { Label } from '../react';

const meta = preview.meta({
  title: 'Design system/Designsystemet/Typography/Label',
  component: Label,
});

export const Preview = meta.story({
  args: {
    children: 'Fødselsnummer (11 sifre)',
    weight: 'medium',
  },
});
