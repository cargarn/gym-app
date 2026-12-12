import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const tag = process.argv[2] ?? process.env.RELEASE_TAG;
const version = tag?.replace(/^v/, '');

if (!tag || !/^\d+\.\d+\.\d+(?:[-+][0-9A-Za-z.+-]+)?$/.test(version)) {
  throw new Error(
    'Provide a semantic version tag, for example 1.2.3 or v1.2.3.',
  );
}

execFileSync('git', ['rev-parse', '--verify', `${tag}^{commit}`], {
  stdio: 'ignore',
});

const changelogPath = 'CHANGELOG.md';
const existingChangelog = existsSync(changelogPath)
  ? readFileSync(changelogPath, 'utf8')
  : '# Changelog\n';
const hasChangelogEntry = existingChangelog
  .split(/\r?\n/)
  .some((line) => line.startsWith(`## ${tag} - `));

const previousTagResult = spawnSync(
  'git',
  ['describe', '--tags', '--abbrev=0', `${tag}^`],
  { encoding: 'utf8' },
);

if (previousTagResult.error) {
  throw previousTagResult.error;
}

const previousTag =
  previousTagResult.status === 0 ? previousTagResult.stdout.trim() : null;
const commitRange = previousTag ? `${previousTag}..${tag}` : tag;
const commitLog = execFileSync(
  'git',
  ['log', '--format=%s (%h)', commitRange],
  { encoding: 'utf8' },
).trim();
const changes = commitLog
  ? commitLog
      .split('\n')
      .map((commit) => `- ${commit}`)
      .join('\n')
  : '- No commits in this release.';
const releaseDate = execFileSync('git', ['log', '-1', '--format=%cs', tag], {
  encoding: 'utf8',
}).trim();
const releaseNotes = `## ${tag} - ${releaseDate}\n\n${changes}`;

if (hasChangelogEntry) {
  console.log(`Changelog already contains ${tag}.`);
} else {
  const existingContent = existingChangelog
    .replace(/^# Changelog\r?\n?/, '')
    .trimStart();
  const updatedChangelog = [
    '# Changelog',
    '',
    releaseNotes,
    ...(existingContent ? ['', existingContent] : []),
    '',
  ].join('\n');

  writeFileSync(changelogPath, updatedChangelog);
  console.log(`Added ${tag} to ${changelogPath}.`);
}

const packageJsonPath = 'package.json';
const packageJson = JSON.parse(readFileSync(packageJsonPath, 'utf8'));

if (packageJson.version !== version) {
  packageJson.version = version;
  writeFileSync(packageJsonPath, `${JSON.stringify(packageJson, null, 2)}\n`);
  console.log(`Updated package.json version to ${version}.`);
}

if (process.env.RELEASE_NOTES_FILE) {
  writeFileSync(process.env.RELEASE_NOTES_FILE, `${releaseNotes}\n`);
}
