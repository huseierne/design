import type { Decorator } from '@storybook/react-vite';
import type { CSSProperties } from 'react';

type CustomStyles = CSSProperties & {
  /** Only on the documentation page */
  docs?: CSSProperties;
  /** Only when the story is shown alone */
  story?: CSSProperties;
};

/**
 * The layout of the stories copied from Designsystemet (`src/designsystemet`):
 * they set it with `parameters.customStyles`, such as `display: 'flex'` to show
 * the variants of a component side by side. Stories without it are unchanged.
 */
export const customStyles: Decorator = (Story, { parameters, viewMode }) => {
  if (!parameters.customStyles) return <Story />;
  const { docs, story, ...style } = parameters.customStyles as CustomStyles;
  return (
    <div
      style={{
        boxSizing: 'border-box',
        padding: '1rem',
        ...style,
        ...(viewMode === 'docs' && docs),
        ...(viewMode === 'story' && story),
      }}
    >
      <Story />
    </div>
  );
};
