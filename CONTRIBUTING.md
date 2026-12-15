# Contributing

## Before you make a component

Stop at the first yes:

1. **Does Designsystemet have it?** Use it as is. It's already in `@huseierne/design/react`.
2. **Does it only need a different look or variant?** Extend it with CSS on its `ds-*` class, using its component tokens (`--dsc-*`).
3. **Is it missing?** Create it, like [`logo`](src/logo/). If other organisations could use it, [suggest it to Designsystemet](https://github.com/digdir/designsystemet/issues) first.

Something only one application needs belongs in that application.

## Add a component

1. Create `src/<name>/<name>.module.css`, wrapped in `@layer huseierne.components`, and import it at the bottom of `src/styles.module.css`.
2. Add its class names to `styles` in `src/index.ts`.
3. Write HTML stories in `<name>.web.stories.tsx`, one per variant and state.
4. For React: add `<name>.react.tsx`, export it from `src/react.ts`, and write `<name>.react.stories.tsx`.

`src/logo/` is the example to copy.

## Rules

- **CSS first.** Every component must work as plain HTML. React wrappers only set class names and data attributes.
- **Class names start with the component name** in kebab-case (`.search`, `.search-input`). They become `huseierne-search-input` and are public API.
- **Variants and states are data or ARIA attributes** (`data-variant`, `aria-pressed`), turned into props in React.
- **Use tokens** (`--ds-color-*`, `--ds-size-*`), not fixed values, so dark mode and sizes work.
- **React wrappers** pass on all props of their element, merge `className` with `clsx`, and have JSDoc with `@default`.
- **Don't edit `src/designsystemet/` or `designsystemet/`.** They're copied or generated: run `yarn copy:ds-stories` or `yarn build:theme`.

## Workflow

1. Create a branch from `main`, and work in Storybook with `yarn dev`.
2. Run `yarn lint:fix`, `yarn types` and `yarn test`.
3. Open a pull request that says what changes for applications. A developer and a designer review it.

## Accessibility

Designsystemet's components are tested; yours are your responsibility. Check the Accessibility panel in Storybook, use a keyboard, check light and dark mode and 400 % zoom, and try a screen reader.

## Breaking changes

Need a new major version: removing or renaming a class, component, prop, prop value, token or theme color; changing the markup a component needs; updating Designsystemet to a new major version.
