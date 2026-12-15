# Huseierne Design

Huseierne's design system, built on [Designsystemet](https://designsystemet.no). The package is `@huseierne/design`, and the Storybook is at https://huseierne.github.io/design/.

- **CSS** with stable class names, so it works with any framework or plain HTML
- **React** components in `@huseierne/design/react`: all of Designsystemet's, plus our own
- **A theme** generated from `designsystemet.config.json`
- **Storybook** as documentation, growing into Huseierne's brand guide

## Get started

You need Node.js 22.12 or newer, with `corepack enable` run once.

```bash
yarn install
```

```bash
yarn dev
```

Storybook opens at http://localhost:6006.

| Script                        | What it does                                         |
| ----------------------------- | ---------------------------------------------------- |
| `yarn dev`                    | Start Storybook                                      |
| `yarn build`                  | Build the library to `dist/`                         |
| `yarn dev:lib`                | Rebuild `dist/` on every save, and start Storybook   |
| `yarn build:theme`            | Generate the theme from `designsystemet.config.json` |
| `yarn test`                   | Run the story tests, with accessibility checks       |
| `yarn types`                  | Check types                                          |
| `yarn lint` / `yarn lint:fix` | Lint and format                                      |

## Use it in an application

The package is not published. Add this repo as a git submodule (for example in `design/`) and depend on it:

```json
"@huseierne/design": "portal:../design"
```

The application uses the built `dist/`, so run `yarn build` in `design/` first. To see changes live, run `yarn dev:lib` there.

Then:

- Import the stylesheet once. It includes Designsystemet's CSS and the theme, so don't also import `@digdir/designsystemet-css`.

  ```js
  import '@huseierne/design/style.css';
  ```
- Import components from `@huseierne/design/react` and never from `@digdir/designsystemet-react`, so there is only one copy of Designsystemet.

  ```tsx
  import { Button, Logo } from '@huseierne/design/react';
  ```
- Without React, write the classes by hand (`class="ds-button"`) or use `styles` from `@huseierne/design`.
- Load the theme's font yourself, see [the setup guide](https://designsystemet.no/en/fundamentals/code/setup).

## Change the theme

Set the colors, border radius and font in `designsystemet.config.json` (the [theme builder](https://theme.designsystemet.no) helps), then run `yarn build:theme`.

## Deployment

Every push to `main` publishes Storybook to GitHub Pages, through `.github/workflows/storybook.yml`.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

The code is [MIT](LICENSE). The Huseierne name and logo are not covered by the license.
