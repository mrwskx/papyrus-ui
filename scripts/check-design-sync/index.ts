import { exec } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { promisify } from 'node:util';

import {
  findDesignSyncGaps,
  DESIGN_FILES,
  THEME_FILE,
} from './check-design-sync.utils';

const execAsync = promisify(exec);

const [baseRef = 'origin/main'] = process.argv.slice(2);

async function run(cmd: string): Promise<string> {
  const { stdout } = await execAsync(cmd, { maxBuffer: 64 * 1024 * 1024 });
  return stdout;
}

// Diff against the merge base and the working tree, so the check reads the
// same locally, before a commit, as it does in CI.
const base = (await run(`git merge-base "${baseRef}" HEAD`)).trim();

const [baseCss, headCss, designDiff, designTexts, log] = await Promise.all([
  run(`git show "${base}:${THEME_FILE}"`).catch(() => ''),
  readFile(THEME_FILE, 'utf-8'),
  run(`git diff "${base}" -- ${DESIGN_FILES.join(' ')}`),
  Promise.all(DESIGN_FILES.map(file => readFile(file, 'utf-8'))),
  run(`git log --format=%B%x00 "${base}..HEAD"`),
]);

const { errors, warnings, waiver } = findDesignSyncGaps({
  baseCss,
  headCss,
  designDiff,
  designText: designTexts.join('\n'),
  messages: log.split('\0'),
});

// Workflow commands turn the lines into annotations on the PR's files.
const annotate = process.env.GITHUB_ACTIONS === 'true';
const report = (level: 'error' | 'warning', message: string) => {
  console.error(
    annotate ? `::${level} file=${THEME_FILE}::${message}` : message,
  );
};

for (const message of errors) report('error', message);
for (const message of warnings) report('warning', message);

if (waiver) console.log(`Design sync waived: ${waiver}`);

if (errors.length > 0) {
  throw new Error(
    `${errors.length.toFixed()} token(s) out of sync with ${DESIGN_FILES.join(' and ')}. ` +
      'Describe each in those files, or add a `Design-Sync: none -- <reason>` ' +
      'trailer to a commit on this branch.',
  );
}
