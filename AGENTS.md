# AGENTS.md

## Goals
- Avoid clarification loops by proposing a concrete interpretation when details are missing.
- Default to the language of the user's initial message unless they explicitly request a different language.
- Match the tone and formality of the user's initial message unless they explicitly ask for a change.
- Treat a language switch in the user's message as an explicit request to respond in that language.
- If a message is mixed-language, reply in the dominant language unless the user specifies otherwise.

## Purpose
This file defines practical instructions for working in the `@retailcrm/embed-ui` repository.

## Repository Structure
- This project is a Yarn Workspaces monorepo.
- Workspace glob: `packages/*`.
- Current workspace folders:
  - `v1-components`
  - `v1-contexts`
  - `v1-sandbox`
  - `v1-testing`
  - `v1-types`
- Workspace package names may differ from folder names, but commit scopes in this repository are based on workspace folder names.

## Local Environment Prerequisites
- Yarn version is `4.12.0` (see `packageManager` in `package.json` and `yarnPath` in `.yarnrc.yml`).
- Package manager mode is `node-modules` (see `.yarnrc.yml`).
- Local Yarn config is generated from `.yarnrc.dist.yml` using:
```bash
make .yarnrc.yml
```
- Root install:
```bash
yarn install
```

## Yarn, Dependencies, and Resolutions

- Use the repository's pinned Yarn version. Change direct dependencies in the workspace that owns them, update the shared `yarn.lock` with Yarn, and review the manifest and lockfile diffs together. Keep unrelated dependency churn out of the change.
- Use `yarn why -R <package>` to identify the affected consumers. Check their declared ranges and prefer a compatible upstream update, including an update to the parent package that introduces the transitive dependency.
- Treat root `resolutions` as temporary workarounds when an upstream fix cannot be adopted in the current change. An override outside a parent's declared range bypasses its compatibility contract and creates technical debt. The forced version can cause runtime errors or subtle behavior changes in paths the tests do not cover.
- Scope each override to the affected parent or exact requested range. Set a lower bound that excludes known vulnerable versions. Record the reason and removal condition in the change description, and remove unused rules or rules superseded by an upstream fix.
- Before forcing a version outside a declared range, verify the API and behavior each affected consumer relies on. Check exports, call signatures, options, and Node.js support, then exercise the relevant build, test, CLI, or release path. Verify compatibility independently of the lockfile and audit checks.
- Verify lockfile consistency with `yarn install --immutable --check-resolutions`. After security updates, rerun `yarn npm audit --all --recursive`. When release tooling or its dependencies change, verify the full intended diff with `yarn release:dry`.

## Running Checks

### Local Path (without Docker)
- Prepare Yarn config:
```bash
make .yarnrc.yml
```
- Install dependencies:
```bash
yarn install
```
- Build all workspaces:
```bash
yarn workspaces foreach -A --topological-dev run build
```
- Run lint:
```bash
yarn eslint
```
- Run basic tests with coverage:
```bash
yarn test
```
- Run typecheck tests:
```bash
yarn test:typecheck
```
- Run Vitest Browser tests:
```bash
yarn test:browser
```
- Run Playwright end-to-end tests for `v1-sandbox`:
```bash
yarn test:e2e
```

### Docker Path (Makefile)
- Install dependencies in container:
```bash
make node_modules
```
- Build all workspaces:
```bash
make build
```
- Run basic tests with coverage:
```bash
make tests
```
- Run typecheck tests:
```bash
make tests-typecheck
```
- Run Vitest Browser tests:
```bash
make tests-browser
```
- Run Playwright end-to-end tests for `v1-sandbox`:
```bash
make tests-e2e
```
- Pass custom Vitest CLI arguments via Makefile:
```bash
make tests cli="-t outOfRangeErrorText"
```

## Related Commands
- Build root package only:
```bash
yarn build
```
- Build root code artifacts only:
```bash
yarn build:code
```
- Build root meta artifacts only:
```bash
yarn build:meta
```
- Build Storybook for `v1-components`:
```bash
yarn workspace @retailcrm/embed-ui-v1-components run storybook:build
```

## Commit Workflow
- Before creating commits, you must read `.agents/skills/commit-workflow/SKILL.md` and follow its rules.

## Skills
- Repository-local skills are available under `.agents/skills/`.
- If a skill conflicts with this file, follow `AGENTS.md`.
- Current local skills:
  - `.agents/skills/commit-workflow/SKILL.md`
  - `.agents/skills/local-ci-simulation/SKILL.md`
  - `.agents/skills/sync-remote-host-registry/SKILL.md`
  - `.agents/skills/test-workflow/SKILL.md`
  - `.agents/skills/yarn-lock-conflict-resolution/SKILL.md`

## Notes
- Do not assume legacy rules from other repositories (especially `omnica`) apply here.
- Keep imports grouped by type-only, external, internal alias, and relative blocks, separated from each other and alphabetized within each block: this improves scanability and reduces merge conflicts when multiple PRs add imports to the same file.
- In code examples outside ESLint's coverage, show type-only imports as separate `import type` declarations and keep value imports separate. Do not use inline forms such as `import { type Foo }` in examples.
- When resolving lint issues, prefer running `eslint` with `--fix` first to avoid manual import reshuffling and unnecessary reading of repository-specific lint rules.
- If Rollup fails with a missing optional native package such as `@rollup/rollup-*-*`, refresh dependencies in the same environment where the command will run. Use `yarn install` before local host commands, and `make node_modules` before Docker/Compose commands. This repository intentionally uses discipline over cross-platform optional dependency preinstallation.
- If repository policy is unclear, ask a short clarifying question before making irreversible actions.
