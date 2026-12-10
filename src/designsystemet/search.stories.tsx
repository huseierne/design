// Copied from Designsystemet v1.25.0 (MIT, see LICENSE) by
// scripts/copy-designsystemet-stories.mjs. Do not edit: run `yarn copy:ds-stories`.
import { useState } from 'react';
import preview from '../../.storybook/preview';

import { Button, Divider, Field, Label, Paragraph } from '../react';

import { Search } from '../react';

const meta = preview.meta({
  title: 'Design system/Designsystemet/Search',
  component: Search,
});

export const Preview = meta.story({
  render: (args) => (
    <Search {...args}>
      <Search.Input aria-label='Søk' type='text' />
      <Search.Clear />
      <Search.Button />
    </Search>
  ),
});

export const Controlled = meta.story(() => {
  const [value, setValue] = useState('');
  return (
    <>
      <Search>
        <Search.Input
          type='text'
          aria-label='Søk'
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <Search.Clear />
        <Search.Button />
      </Search>

      <Divider style={{ marginTop: 'var(--ds-size-4)' }} />

      <Paragraph style={{ margin: 'var(--ds-size-2) 0' }}>
        Du har skrevet inn: {value}
      </Paragraph>
      <Button onClick={() => setValue('Pizza')}>Jeg vil ha Pizza</Button>
    </>
  );
});

export const Variants = meta.story(() => (
  <>
    <Search>
      <Search.Input aria-label='Søk' />
      <Search.Clear />
    </Search>

    <Divider style={{ marginTop: 'var(--ds-size-4)' }} />

    <Search>
      <Search.Input aria-label='Søk' type='text' />
      <Search.Clear />
      <Search.Button />
    </Search>

    <Divider style={{ marginTop: 'var(--ds-size-4)' }} />

    <Search>
      <Search.Input aria-label='Søk' type='text' />
      <Search.Clear />
      <Search.Button variant='secondary' />
    </Search>
  </>
));

export const WithLabel = meta.story(() => (
  <Field>
    <Label>Søk etter katter</Label>
    <Search>
      <Search.Input name='cat-search' type='text' />
      <Search.Clear />
      <Search.Button />
    </Search>
  </Field>
));

export const Form = meta.story(() => {
  const [value, setValue] = useState<string>();
  const [submittedValue, setSubmittedValue] = useState<string>();

  return (
    <>
      <form
        onSubmit={(e) => {
          // Prevent navigation from Storybook
          e.preventDefault();
          setSubmittedValue(value);
        }}
      >
        <Search>
          <Search.Input
            type='text'
            aria-label='Søk'
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <Search.Clear />
          <Search.Button />
        </Search>
      </form>

      <Paragraph data-size='md' style={{ marginTop: 'var(--ds-size-2)' }}>
        Submitted value: {submittedValue}
      </Paragraph>
    </>
  );
});

export const DeprecatedMarkup = meta.story({
  render: () => (
    <div className='ds-search'>
      <input
        className='ds-input'
        type='search'
        placeholder=''
        aria-label='Søk'
      />
      <button
        className='ds-button'
        data-icon='true'
        data-variant='tertiary'
        type='reset'
        aria-label='Tøm'
      ></button>
      <button className='ds-button' type='submit'>
        Søk
      </button>
    </div>
  ),
});
