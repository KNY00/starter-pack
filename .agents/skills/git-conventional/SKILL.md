---
name: git-conventional
description: >-
  Guides writing and validating Git commit messages using Conventional Commits
  and the 50/72 formatting rule. Use this skill whenever creating a Git commit,
  amending a commit message, drafting commit messages from staged changes, or
  reviewing commit messages for compliance.
---

# Git Conventional Commits (50/72 Rule)

Write clear, consistent Git commit messages that strictly follow the
[Conventional Commits 1.0.0](https://www.conventionalcommits.org/) specification
and the **50/72 formatting rule**.

## Commit Structure

```text
<type>[optional (scope)][optional !]: <description>

[optional body wrapped at 72 characters]

[optional footer(s)]
```

## Conventional Commit Types

- `feat`: A new feature for the user (correlates with SemVer `MINOR`)
- `fix`: A bug fix (correlates with SemVer `PATCH`)
- `docs`: Documentation-only changes
- `style`: Formatting, whitespace, or lint-style changes with no logic impact
- `refactor`: Code restructuring that neither fixes a bug nor adds a feature
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `build`: Build system, bundler, or dependency changes
- `ci`: CI/CD pipeline or workflow changes
- `chore`: Maintenance tasks that do not modify `src` or test files
- `revert`: Reverts a previous commit

## Rules (50/72 + Conventional Commits)

1. **Header (<= 50 characters)**:
   - Keep the entire first line (`<type>(<scope>): <description>`) at **50 characters or fewer**
     (hard limit: 72 characters only when a long scope makes <= 50 impractical).
   - Start `<description>` with a **lowercase** letter.
   - Use the **imperative mood** ("add", "fix", "remove" — not "added", "fixes", "removing").
   - Do **not** end the header with a period (`.`).
   - Keep `scope` optional, short, and lowercase (e.g., `auth`, `lint`, `husky`).
2. **Blank Line**:
   - Always separate the header from the body with **one blank line**.
   - Separate the body from footers with **one blank line**.
3. **Body (<= 72 characters per line)**:
   - Wrap every body line at **72 characters or fewer**.
   - Explain **what** changed and **why**, not line-by-line implementation details.
   - Skip the body for trivial, self-explanatory changes.
   - Exceptions: long URLs or verbatim identifiers that break if wrapped.
4. **Breaking Changes & Footers**:
   - Mark breaking changes with `!` before `:` in the header (e.g., `feat(api)!: drop v1 endpoints`)
     and/or add a `BREAKING CHANGE: <description>` footer.
   - Use Git trailer format for footers (e.g., `Closes: #123`, `Refs: #45`, `Co-authored-by: ...`).

## Workflow

1. Inspect staged changes:
   ```sh
   git diff --cached --stat
   git diff --cached
   ```
2. Verify the staged diff represents a single logical change; suggest splitting unrelated changes
   into separate commits.
3. Choose the matching `type`, optional `scope`, and breaking-change marker.
4. Draft the commit message following the 50/72 rules above.
5. Validate the message before running `git commit`:
   - Header matches `^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\([a-z0-9._/-]+\))?!?: [a-z].*[^.]$`
   - Header length <= 50 characters
   - Line 2 is blank if a body or footer is present
   - All body lines <= 72 characters
6. Commit the changes and verify the recorded message:
   ```sh
   git log -1 --pretty=full
   ```

## Examples

### Simple Commit

```text
chore(husky): add eslint and prettier checks
```

### Commit with Body and Footer

```text
fix(hooks): enforce LF line endings on Windows

Git on Windows with core.autocrlf=true converts CRLF to LF in the index,
which previously hid CRLF files on disk during pre-commit checks.

Inspect both the staged Git blob and the working tree file, while still
skipping binary files.

Closes: #14
```

### Breaking Change

```text
feat(config)!: migrate ESLint to flat config

Replace legacy .eslintrc configuration with eslint.config.mjs to support
ESLint 10+.

BREAKING CHANGE: ESLint versions below 9 are no longer supported.
```
