import type { Meta, StoryObj } from '@storybook/react-vite';
import type { CSSProperties } from 'react';
import { Logo } from './logo.react';

const meta = {
  title: 'Design system/Components/Logo/React',
  component: Logo,
} satisfies Meta<typeof Logo>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The house blocks above the wordmark. */
export const Default: Story = {};

/** The house blocks beside the wordmark, where the full logo is too tall. */
export const Horizontal: Story = {
  args: { variant: 'horizontal' },
};

/** The wordmark alone, for narrow spaces. */
export const Wordmark: Story = {
  args: { variant: 'wordmark' },
};

/** Set `--huseierne-logo-height` to change the size, here 40px. */
export const Small: Story = {
  args: {
    style: { '--huseierne-logo-height': 'var(--ds-size-10)' } as CSSProperties,
  },
};
