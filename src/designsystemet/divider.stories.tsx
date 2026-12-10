// Copied from Designsystemet v1.25.0 (MIT, see LICENSE) by
// scripts/copy-designsystemet-stories.mjs. Do not edit: run `yarn copy:ds-stories`.
import preview from '../../.storybook/preview';
import { Paragraph } from '../react';
import { Divider } from '../react';

const meta = preview.meta({
  title: 'Design system/Designsystemet/Divider',
  component: Divider,
});

export const Preview = meta.story({
  render: (args) => (
    <>
      <Paragraph>
        Divider er brukt for å dele opp innhold i mindre deler.
      </Paragraph>
      <Divider {...args} />
      <Paragraph>
        Den kan også brukes for å skille innhold som er relatert til hverandre.
      </Paragraph>
    </>
  ),
});
