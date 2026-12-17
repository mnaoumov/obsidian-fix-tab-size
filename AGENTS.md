# AGENTS.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Filing an issue (for AI agents and humans)

Open issues through the [issue forms](https://github.com/mnaoumov/obsidian-fix-tab-size/issues/new/choose), not as blank issues.

Filing from the CLI or the API (`gh issue create --body`, or an AI agent filing for you) skips the form, and `gh issue create --template` cannot load an issue form. In that case, open the matching form in [`.github/ISSUE_TEMPLATE/`](https://github.com/mnaoumov/obsidian-fix-tab-size/tree/HEAD/.github/ISSUE_TEMPLATE), copy every field as a `### <label>` heading in the form's order, and fill in each one. Always state the plugin version, the Obsidian version and your operating system.

## Overview

`Fix Tab Size` is an Obsidian plugin that makes one indent insert as many spaces as the vault's **Indent visual width** (`tabSize`), replacing the four-space indent unit Obsidian hardcodes on its spaces branch. It acts only while **Indent using tabs** (`useTab`) is off; with tabs on Obsidian already draws a tab at the configured width, so the plugin is inert by design. It is built on `@mnaoumov/obsidian-lib` at runtime, and on `@mnaoumov/obsidian-dev-toolkit` and `@mnaoumov/typescript-dev-toolkit` for its tooling.

## Commands

| Task              | Command                    |
|-------------------|----------------------------|
| TypeScript check  | `npm run build:compile`    |
| Build             | `npm run build`            |
| Dev (watch)       | `npm run dev`              |
| Lint              | `npm run lint`             |
| Lint (fix)        | `npm run lint:fix`         |
| Format            | `npm run format`           |
| Format (check)    | `npm run format:check`     |
| Spellcheck        | `npm run spellcheck`       |
| Markdown lint     | `npm run lint:md`          |
| Markdown lint fix | `npm run lint:md:fix`      |
| Unit tests        | `npm test`                 |
| Coverage          | `npm run test:coverage`    |
| Integration tests | `npm run test:integration` |
| Branch gate       | `npm run gate`             |
| Commit (wizard)   | `npm run commit`           |
| Release (local)   | `npm run release`          |

## Releasing

- **A release is cut by `.github/workflows/release.yml`**, a `workflow_dispatch` caller of `@mnaoumov/obsidian-dev-toolkit`'s `obsidian-plugin-release.yml` in bump mode: `gh workflow run release.yml -f bump=<major|minor|patch|x.y.z>`, with `-f dry-run=true` to stop after the release script's dry run. It runs the gate and the desktop integration suite (on Linux, where the toolkit downloads Obsidian) on the head of `main`, pushes the tag, publishes and attests the release, and only then fast-forwards `main`. The local entry is `npm run release` (the script was `version` until 2026-12-17).
- **The bump answers for every commit since the last tag.** The release script refuses a `patch` when a `feat` is unreleased, so pick the bump from the whole range, not from the change at hand.
- **`@mnaoumov/obsidian-lib` is held at `~13.2.0` and `obsidian-integration-testing` at `~18.4.0`** until `@mnaoumov/obsidian-dev-toolkit` peer-accepts `@mnaoumov/obsidian-lib` 14. `pinned-versions.json` carries the release condition of each hold.

## Architecture

- **Root config files** are thin re-exports — actual logic lives in `scripts/` (`eslint.config.mts` → `scripts/eslint-config.ts`, etc.).
- **`src/`** — plugin source:
  - `main.ts` — Obsidian entry point; enables `@obsidian-typings` typings and default-exports the `Plugin` class.
  - `plugin.ts` — `Plugin` extends `@mnaoumov/obsidian-lib`'s `PluginBase`; `onloadImpl` adds a `FixTabSizeComponent` child.
  - `fix-tab-size-component.ts` — `FixTabSizeComponent` extends `ComponentEx`; listens for the `layout-change` workspace event and, once a `MarkdownView` exists, installs the patch component (one-shot via `isPatched`) and calls `editMode.updateOptions()` on all markdown views.
  - `patches/markdown-edit-view-get-dynamic-extensions-patch-component.ts` — `MarkdownEditViewGetDynamicExtensionsPatchComponent` extends `MonkeyAroundComponent`; monkey-patches `getDynamicExtensions` on the markdown edit view prototype to replace the hardcoded 4-space tab extension with the vault's configured `tabSize` (when `useTab` is off).
- **`main` field** points to `src/main.ts` (Obsidian plugin source entry; built artifact is `dist/build/main.js`, not published to `npm`).

## The documentation site is the demo vault

`https://mnaoumov.dev/obsidian-fix-tab-size/` is built from `demo-vault/` by `npm run docs:build` (`buildPluginDocsSite` from `@mnaoumov/obsidian-dev-toolkit/docs-site/plugin-docs-site`, configured in `scripts/docs-site-config.ts`), and deployed by `.github/workflows/build-pages.yml` on each release or a dispatch on `main`. A numbered vault-root note becomes `guides/<slug>/` with its number dropped (`01 Fix tab size.md` is `guides/fix-tab-size/`), `00 Start.md` is the home page, and other notes are pages under `vault/`. Renaming a numbered note therefore moves its URL, which the README links to. The generated pages under `docs/src/content/docs/` are gitignored. The site does not publish anything under `_assets/`, so a note's images live in `demo-vault/attachments/`.

## Demo film

`npm run capture:films` records the README's hero film with `src/captures/indent.desktop-capture.integration.test.ts` (the `capture-films:desktop` project) and encodes it into `images/films/indent.{gif,mp4,png}`. Run `npm run build` first, because the suite refuses a build older than the source. The suite nests a list rather than indenting bare lines, because Obsidian styles a line opening on four or more spaces as an indented code block, and it opens its note with `source: true`, so the spaces themselves are on screen. The screenshot project names its own file, `screenshots.desktop-capture.integration.test.ts`, so a screenshot refresh never re-records the film.

## Screenshots

`npm run capture:screenshots` writes the store listing's frames to `images/screenshots/`. The desktop suite sets the dark theme through `obsidian-integration-testing`'s `applyObsidianTheme` (>= 17.3.0), never a bare `app.changeTheme`. That one only schedules the config save, and a config reload landing first drops the theme, so every frame can come out light and overwrite the committed ones. `applyObsidianTheme` saves at once, and `captureObsidianScreenshot` then refuses a frame that has left the theme. The Android suite does not need it: no host watcher feeds config events on a device.
