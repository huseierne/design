# Contributing

This is a starting point for how your team works on the design system. Change it to fit how you work.

## Before you make a component

Ask these questions in order, and stop at the first yes:

1. **Does Designsystemet have it?** Use it as is, like `Button`: `src/react.ts` passes on all of Designsystemet's React components.
2. **Is it a Designsystemet component with a different look or an extra variant?** Extend it: add CSS on its `ds-*` class. None of the components does this yet.
3. **Is it something Designsystemet does not have?** Create it, like [`logo`](src/logo/logo.module.css). Build it from Designsystemet's components where you can. If other organisations could use it too, [suggest it to Designsystemet](https://github.com/digdir/designsystemet/issues) first.

A component belongs in the design system when it is used, or will be used, by more than one application. Something only one application needs is better kept in that application.

## Workflow

1. Create a branch from `main`.
2. Make the change. Run `yarn dev` to work in Storybook.
3. Run `yarn lint:fix` and `yarn types`.
4. Open a pull request. Describe what has changed for those who use the design system.
5. A developer and a designer review the pull request. The checks in GitHub Actions must pass.

## Code conventions

### Styling

- Make the CSS first. The component must work with plain HTML, without a framework.
- One folder per component, with the CSS in `<name>.module.css`, wrapped in `@layer huseierne.components`.
- Start every class name with the name of the component in kebab-case (`.search`, `.search-input`). All files end up in the same CSS Module, and the names become public API as `huseierne-search-input`.
- Add every class that applications need to `styles` in `src/index.ts`.
- Use data attributes for variants and states (`data-variant='secondary'`), and ARIA attributes where they exist (`aria-pressed`, `aria-current`).
- Use tokens (`--ds-color-*`, `--ds-size-*`) and not fixed values, so the component follows the theme, the color scheme and the size mode.
- To change a Designsystemet component, set its component tokens (`--dsc-*`) before you overwrite its properties.
- Respect `prefers-reduced-motion` when you animate.

### Wrappers

- A wrapper puts class names from `styles` on HTML, and nothing more. Looks and behaviour belong in the CSS, so they are the same for everyone.
- Name the files after the framework: `<name>.react.tsx`.
- Turn variants into props that set the data attribute (`variant` sets `data-variant`).
- Give the wrappers of a component the same names, props and defaults in every framework.
- Prefer several small components over one with many props.

React:

- Accept all props of the element you render, and pass them on to it.
- Merge `className` with `clsx`, so those who use the component can add their own.
- Write JSDoc with `@default` on your own props. Storybook shows it in the props table.


### Stories

- One story per variant and state in `<name>.web.stories.tsx`, with plain HTML.
- One story file per React component, `<name>.react.stories.tsx`, to show and try the props.
- Title them `Design system/Components/<Name>/HTML` and `Design system/Components/<Name>/React`.
- Look at the Accessibility panel in Storybook for every story.
- `src/designsystemet/` has Designsystemet's own stories, under "Design system › Designsystemet" in Storybook, so every component of Designsystemet is shown and tested in our theme. They are copied from [Designsystemet's repository](https://github.com/digdir/designsystemet) (MIT) for the installed version of `@digdir/designsystemet-react`. Do not edit them: after updating Designsystemet, run `yarn copy:ds-stories`, then `yarn test`. Biome and TypeScript skip the folder; the stories use the `preview.meta()` format, and the rules above are for ours.

## Accessibility

Components from Designsystemet are tested for accessibility. Components you create are your responsibility:

- Use the right HTML element before you reach for ARIA.
- Check that everything works with a keyboard, and that focus is visible.
- Test in light and dark color scheme, in all size modes, and zoomed to 400 %.
- Automatic checks find some of the problems, not all. Test with a screen reader as well.

## Versions

Follow [semantic versioning](https://semver.org). These are breaking changes for those who use the design system, and need a new major version:

- Removing or renaming a class in `styles`, a component, a directive, a prop or a value of a prop
- Removing or renaming a token or a color in the theme
- Changing the markup a component needs, or the markup a wrapper renders, in a way that can break an application
- Updating Designsystemet to a new major version
