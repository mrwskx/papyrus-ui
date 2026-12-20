import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

// The component docs page structure, in docs/agents/code-style.md.
// Limitations is the one section a page leaves out when it has none.
const SECTIONS = [
  'When to Use',
  'Examples',
  'Guidelines',
  'Customization',
  'Limitations',
  'Accessibility',
  'API',
];

const root = path.resolve(process.cwd(), 'src/components');
const files = (await readdir(root, { recursive: true })).sort();
const pages = await Promise.all(
  files
    .filter(file => file.endsWith('.mdx'))
    .map(async file => ({
      file,
      source: await readFile(path.join(root, file), 'utf-8'),
    })),
);

describe('component docs pages', () => {
  it.each(pages)('$file has every section, in order', ({ source }) => {
    const headings = Array.from(
      source.matchAll(/^## (.+)$/gm),
      ([, heading]) => heading,
    );

    expect(headings).toEqual(
      SECTIONS.filter(
        section =>
          section !== 'Limitations' || headings.includes('Limitations'),
      ),
    );
  });

  it.each(pages)(
    '$file has a When to Use of one paragraph or one list',
    ({ source }) => {
      const blocks = source
        .split(/^## When to Use$/m)[1]
        .split(/^## /m)[0]
        .trim()
        .split(/\n{2,}/);
      const list = blocks.every(block => block.startsWith('- '));
      const paragraph = blocks.length === 1 && !/^(- |#)/m.test(blocks[0]);

      expect(list || paragraph ? 'one form' : 'mixed').toBe('one form');
    },
  );

  it('documents every story file on a page', () => {
    const imported = new Set(
      pages.flatMap(({ file, source }) =>
        Array.from(source.matchAll(/from '(\.[^']+\.stories)'/g), ([, spec]) =>
          path.join(path.dirname(file), `${spec}.tsx`),
        ),
      ),
    );

    expect(
      files.filter(
        file => file.endsWith('.stories.tsx') && !imported.has(file),
      ),
    ).toEqual([]);
  });
});
