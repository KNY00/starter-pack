import { execFileSync } from 'node:child_process';
import fs from 'node:fs';

const CR = 0x0d;
const LF = 0x0a;
const BINARY_CHECK_BYTES = 8000;
const MAX_BUFFER = 50 * 1024 * 1024;

function isBinary(buffer) {
  return buffer.subarray(0, BINARY_CHECK_BYTES).includes(0);
}

function detectNonLf(buffer) {
  const crIndex = buffer.indexOf(CR);
  if (crIndex === -1) {
    return null;
  }
  return buffer[crIndex + 1] === LF ? 'CRLF' : 'CR';
}

function getStagedFiles() {
  const output = execFileSync(
    'git',
    ['diff', '--cached', '--name-only', '--diff-filter=ACMR', '-z'],
    { encoding: 'buffer', maxBuffer: MAX_BUFFER }
  );

  return output
    .toString('utf8')
    .split('\0')
    .filter((file) => file.length > 0);
}

function readStagedBlob(file) {
  try {
    return execFileSync('git', ['show', `:${file}`], {
      encoding: 'buffer',
      maxBuffer: MAX_BUFFER,
    });
  } catch {
    return null;
  }
}

function readWorkingTreeFile(file) {
  try {
    const stat = fs.lstatSync(file);
    if (!stat.isFile()) {
      return null;
    }
    return fs.readFileSync(file);
  } catch {
    return null;
  }
}

const stagedFiles = getStagedFiles();
const invalidFiles = [];

for (const file of stagedFiles) {
  const stagedContent = readStagedBlob(file);
  if (!stagedContent || isBinary(stagedContent)) {
    continue;
  }

  const stagedIssue = detectNonLf(stagedContent);
  if (stagedIssue) {
    invalidFiles.push({ file, eol: stagedIssue });
    continue;
  }

  const diskContent = readWorkingTreeFile(file);
  if (diskContent && !isBinary(diskContent)) {
    const diskIssue = detectNonLf(diskContent);
    if (diskIssue) {
      invalidFiles.push({ file, eol: diskIssue });
    }
  }
}

if (invalidFiles.length > 0) {
  process.stderr.write(
    "\nErreur : certains fichiers en cours de commit n'utilisent pas des fins de ligne LF :\n"
  );
  for (const { file, eol } of invalidFiles) {
    process.stderr.write(`  - ${file} (${eol} détecté, LF requis)\n`);
  }
  process.stderr.write('\nConvertissez ces fichiers en LF avant de commiter.\n\n');
  process.exit(1);
}
