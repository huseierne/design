// Copied from Designsystemet v1.25.0 (MIT, see LICENSE) by
// scripts/copy-designsystemet-stories.mjs. Do not edit: run `yarn copy:ds-stories`.
import { ParagraphIcon, RobotIcon } from '@navikt/aksel-icons';
import preview from '../../.storybook/preview';
import { severityColors, themeColors } from './constants';
import type { TagProps } from '../react';
import { Tag } from '../react';

const meta = preview.meta({
  title: 'Design system/Designsystemet/Tag',
  component: Tag,
  parameters: {
    customStyles: { justifyContent: 'start' },
  },
});

const _dataColors = [...themeColors, ...severityColors];

export const Preview = meta.story({
  args: {
    children: 'New',
    variant: 'default',
  },
});

const sizes: TagProps['data-size'][] = ['sm', 'md', 'lg'];

export const Sizes = meta.story({
  render: ({ ...rest }) => {
    return (
      <>
        {sizes.map((size) => (
          <Tag key={size} data-size={size} {...rest}>
            {size}
          </Tag>
        ))}
      </>
    );
  },

  parameters: {
    customStyles: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--ds-size-2)',
    },
  },
});

export const Colors = meta.story({
  render: ({ ...rest }) => {
    return (
      <>
        {[...themeColors, ...severityColors].map((color) => (
          <Tag
            key={color}
            data-color={color as TagProps['data-color']}
            {...rest}
          >
            {color}
          </Tag>
        ))}
      </>
    );
  },

  parameters: {
    customStyles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 'var(--ds-size-2)',
      height: '100%',
      width: '100%',
      placeItems: 'center',
    },
  },
});

export const Icons = meta.story({
  render: ({ ...rest }) => {
    return (
      <>
        <Tag
          data-color='neutral'
          data-size='md'
          style={{
            paddingInlineStart: 'var(--ds-size-1)',
          }}
          {...rest}
        >
          <RobotIcon
            aria-hidden
            style={{ marginInlineEnd: 'var(--ds-size-1)' }}
          />
          Teksten er KI-generert
        </Tag>
        <Tag
          data-color='info'
          data-size='md'
          style={{
            paddingInlineStart: 'var(--ds-size-1)',
          }}
          {...rest}
        >
          <ParagraphIcon
            aria-hidden
            style={{ marginInlineEnd: 'var(--ds-size-1)' }}
          />
          Forvaltningsloven §1
        </Tag>
      </>
    );
  },

  parameters: {
    customStyles: {
      display: 'flex',
      gap: 'var(--ds-size-2)',
      height: '100%',
      width: '100%',
      placeItems: 'center',
    },
  },
});

export const VariantOutline = meta.story({
  render: ({ ...rest }) => {
    return (
      <>
        {themeColors.map((color) => (
          <Tag
            key={color}
            data-color={color as TagProps['data-color']}
            variant='outline'
            {...rest}
          >
            {color}
          </Tag>
        ))}
      </>
    );
  },

  parameters: {
    customStyles: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 'var(--ds-size-2)',
      height: '100%',
      width: '100%',
      placeItems: 'center',
    },
  },
});

export const AsButtonAndLink = meta.story({
  render: (rest) => (
    <>
      <Tag asChild {...rest}>
        <button type='button'>Button</button>
      </Tag>{' '}
      <Tag asChild {...rest}>
        <a href='#none'>Link</a>
      </Tag>
    </>
  ),
});
