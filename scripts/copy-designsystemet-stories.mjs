/**
 * Copies Designsystemet's own component stories into `src/designsystemet`, so
 * Storybook shows every component of Designsystemet in the theme of Huseierne.
 *
 * Run it with `yarn copy:ds-stories` after updating Designsystemet: it takes the
 * stories of the installed version of `@digdir/designsystemet-react` from
 * https://github.com/digdir/designsystemet (MIT) and replaces the folder.
 *
 * The stories import their components from `src/react.ts`, which loads the
 * theme. Deprecated components ("Avviklet") are left out.
 */
import { execFileSync } from 'node:child_process';
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const root = join(import.meta.dirname, '..');
const out = join(root, 'src/designsystemet');

const { version } = JSON.parse(
  readFileSync(
    join(root, 'node_modules/@digdir/designsystemet-react/package.json'),
    'utf8',
  ),
);
const header = `// Copied from Designsystemet v${version} (MIT, see LICENSE) by
// scripts/copy-designsystemet-stories.mjs. Do not edit: run \`yarn copy:ds-stories\`.\n`;

// Fetch only the stories of that version
const repo = mkdtempSync(join(tmpdir(), 'designsystemet-'));
const git = (...args) =>
  execFileSync('git', ['-c', 'advice.detachedHead=false', ...args], {
    stdio: ['ignore', 'ignore', 'inherit'],
  });
try {
  git(
    'clone',
    '--quiet',
    '--depth=1',
    `--branch=v${version}`,
    '--filter=blob:none',
    '--sparse',
    'https://github.com/digdir/designsystemet.git',
    repo,
  );
  git(
    '-C',
    repo,
    'sparse-checkout',
    'set',
    'packages/react/src/components',
    'packages/react/stories',
  );

  rmSync(out, { recursive: true, force: true });
  mkdirSync(out, { recursive: true });

  const components = join(repo, 'packages/react/src/components');
  const copied = [];
  for (const dir of readdirSync(components, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    for (const file of readdirSync(join(components, dir.name))) {
      if (!/^[\w-]+\.stories\.tsx$/.test(file)) continue;
      const source = readFileSync(join(components, dir.name, file), 'utf8');
      if (/title: '(Avviklet)\//.test(source)) continue;

      const story = source
        .replace(/title: '[^/']+\//, "title: 'Design system/Designsystemet/")
        .replace(/from '(\.{1,2}\/[^']*)'/g, (_, path) => {
          if (path.endsWith('/.storybook/preview'))
            return "from '../../.storybook/preview'";
          if (path.endsWith('/stories/constants')) return "from './constants'";
          // The component and its siblings: all exported by src/react.ts
          return "from '../react'";
        });
      const name = file.toLowerCase();
      writeFileSync(join(out, name), header + story);
      copied.push(name);
    }
  }

  // Their colors for "every color" stories, with the colors of our theme
  const ourColors = readFileSync(
    join(root, 'designsystemet/types.d.ts'),
    'utf8',
  )
    .match(/interface ColorDefinitions \{([^}]*)\}/)?.[1]
    .match(/\w+(?=:)/g);
  const constants = readFileSync(
    join(repo, 'packages/react/stories/constants.tsx'),
    'utf8',
  );
  const themeColors = /export const themeColors = \[[\s\S]*?\];/;
  if (!ourColors || !themeColors.test(constants))
    throw new Error(
      'constants.tsx or our types.d.ts changed: update the script',
    );
  writeFileSync(
    join(out, 'constants.tsx'),
    header +
      constants
        .replace(/^import themeConfig from .*\n/m, '')
        .replace(
          themeColors,
          `export const themeColors = ${JSON.stringify(ourColors)};`,
        ),
  );
  copyFileSync(join(repo, 'LICENSE'), join(out, 'LICENSE'));

  console.log(
    `Copied ${copied.length} stories of Designsystemet v${version} to src/designsystemet`,
  );
} finally {
  rmSync(repo, { recursive: true, force: true });
}
