// Copied from Designsystemet v1.25.0 (MIT, see LICENSE) by
// scripts/copy-designsystemet-stories.mjs. Do not edit: run `yarn copy:ds-stories`.
import preview from '../../.storybook/preview';
import { severityColors, themeColors } from './constants';

import { Spinner } from '../react';

const meta = preview.meta({
  title: 'Design system/Designsystemet/Spinner',
  component: Spinner,
  parameters: {
    customStyles: {
      display: 'flex',
      gap: '1rem',
      flexWrap: 'wrap',
      justifyContent: 'center',
      alignItems: 'center',
    },
  },
});

export const Preview = meta.story({
  args: {
    'aria-label': 'Henter kaffi',
  },
});

export const Variants = meta.story(() => (
  <>
    {[...themeColors, ...severityColors].map((color) => (
      <Spinner
        key={color}
        aria-label={`Henter ${color} kaffi`}
        data-color={color}
        data-size='xl'
      />
    ))}
  </>
));

export const Sizes = meta.story({
  args: {
    'aria-label': 'Henter kaffi',
  },
  render: (args) => (
    <>
      <Spinner {...args} data-size='2xs' />
      <Spinner {...args} data-size='xs' />
      <Spinner {...args} data-size='sm' />
      <Spinner {...args} data-size='md' />
      <Spinner {...args} data-size='lg' />
      <Spinner {...args} data-size='xl' />
    </>
  ),
});
