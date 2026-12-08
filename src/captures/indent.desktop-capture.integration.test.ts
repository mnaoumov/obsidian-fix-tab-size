/**
 * @file
 *
 * Records the README's hero film: a shopping list nested with `Tab` while `Indent visual width` is 8, each
 * level eight spaces deeper, then the width set to 2 and the same list nested two spaces a level.
 *
 * **A list, not bare indented lines.** Obsidian styles a plain line that opens on four or more spaces as an
 * indented code block, in source mode too, so a film of bare lines reads as code. A nested list item is
 * the everyday use of `Tab`, and it stays plain text at any depth.
 *
 * It writes PNG frames and a manifest into `demo-films/indent/` through `startFilm()`, and
 * `npm run capture:films` then encodes them into `images/films/` with `encode-demo-films`. The frames are
 * ignored by git; the GIF, the MP4 and the poster are committed.
 *
 * **The film ends on the frame it began with**, so the GIF does not jump when it repeats: the last step
 * puts the width, the note's text and the caret back and shoots again. `encode-demo-films --loop=fail`
 * refuses the film otherwise.
 *
 * **Every key is a trusted `pressKey`**, because what the plugin changes is what a real `Tab` INSERTS.
 * Each new item is followed by an assertion on its leading-space count, so a frame can never quietly show
 * the wrong width.
 *
 * Excluded from `npm run test:integration` by its file name, and routed by file to the
 * `capture-films:desktop` project in `scripts/vitest-config.ts`.
 */

import { startFilm } from '@mnaoumov/obsidian-dev-toolkit/demo-films/film-recorder';
import { join } from 'node:path';
import process from 'node:process';
import {
  applyObsidianTheme,
  captureObsidianScreenshot,
  evalInObsidian,
  pollInObsidian,
  readPngDimensions
} from 'obsidian-integration-testing';
import { getTemporaryVault } from 'obsidian-integration-testing/vitest-global-setup-plugin';
import {
  beforeAll,
  describe,
  expect,
  it
} from 'vitest';

/**
 * The README film shape: 1200x720 CSS pixels, shown at width 600.
 */
const WIDTH_IN_PIXELS = 1200;
const HEIGHT_IN_PIXELS = 720;

const FILMS_DIRECTORY = join(process.cwd(), 'demo-films');
const FILM_NAME = 'indent';

const NOTE_PATH = 'Shopping.md';

/**
 * The note the film types into. The inline title is the note's heading, so the text carries none of its
 * own. The caret starts at the end of the list's one item.
 */
const NOTE_CONTENT = 'Nest the list with Tab:\n\n- Groceries';

/**
 * Twice Obsidian's hardcoded four, so the difference is plain at README width.
 */
const WIDE_TAB_SIZE = 8;

/**
 * The second width, which shows the setting is read rather than one number swapped for another.
 */
const NARROW_TAB_SIZE = 2;

/**
 * A render settle: a poll can say the state behind a frame has arrived, never that its pixels have.
 */
const SETTLE_DELAY_IN_MILLISECONDS = 900;

const WAIT_TIMEOUT_IN_MILLISECONDS = 60_000;

beforeAll(async () => {
  const vault = getTemporaryVault();

  vault.populate({ [NOTE_PATH]: NOTE_CONTENT });
  await vault.syncToDevice();

  await applyObsidianTheme({ theme: 'dark', vaultPath: vaultPath() });

  await pollInObsidian({
    input: { notePath: NOTE_PATH },
    poll({ app, notePath }): boolean {
      return app.vault.getFileByPath(notePath) !== null;
    },
    async start({ app, lib: { useVaultConfig } }): Promise<void> {
      // The note is the subject, so both sidebars give the frame to it.
      app.workspace.leftSplit.collapse();
      app.workspace.rightSplit.collapse();

      // `Tab` has to insert SPACES for any of this to be visible: with `Indent using tabs` on it inserts one
      // tab character, which Obsidian already draws at the configured width.
      //
      // The capture vault is thrown away after the run, so the override is never restored.
      await useVaultConfig({ values: { useTab: false } });
    },
    timeoutInMilliseconds: WAIT_TIMEOUT_IN_MILLISECONDS,
    timeoutMessage: 'the staged note never appeared in the vault',
    until: (isPresent: boolean): boolean => isPresent,
    vaultPath: vaultPath()
  });

  // One fresh tab for the whole film: a tab keeps the notes it showed in its history, and a lit back arrow
  // alone fails the loop check.
  await evalInObsidian({
    async callback({ app, notePath }): Promise<void> {
      const note = app.vault.getFileByPath(notePath);
      if (!note) {
        throw new Error('The staged note is missing.');
      }

      // `source: true` forces RAW markdown, where the spaces themselves are on screen: Live Preview draws a
      // nested list item at its level, not at its space count.
      const leaf = app.workspace.getLeaf('tab');
      await leaf.setViewState({
        active: true,
        state: { file: note.path, mode: 'source', source: true },
        type: 'markdown'
      });
      for (const otherLeaf of app.workspace.getLeavesOfType('empty')) {
        otherLeaf.detach();
      }
    },
    input: { notePath: NOTE_PATH },
    vaultPath: vaultPath()
  });
});

describe('desktop demo film', () => {
  it('indent - Tab inserts the width you set', async () => {
    await resetNote(WIDE_TAB_SIZE);

    const film = await startFilm({ filmsFolder: FILMS_DIRECTORY, name: FILM_NAME, theme: 'dark' });

    await film.shot(await shoot(), { caption: `Indent visual width: ${String(WIDE_TAB_SIZE)}`, hold: 1.5 });

    expect(await addNestedItem('Fruit')).toBe(WIDE_TAB_SIZE);
    await film.shot(await shoot(), { caption: `Tab inserts ${String(WIDE_TAB_SIZE)} spaces, not 4`, hold: 1.5 });

    expect(await addNestedItem('Apples')).toBe(WIDE_TAB_SIZE * 2);
    await film.shot(await shoot(), { caption: `Each level ${String(WIDE_TAB_SIZE)} deeper`, hold: 1.5 });

    await resetNote(NARROW_TAB_SIZE);
    await film.shot(await shoot(), { caption: `Indent visual width: ${String(NARROW_TAB_SIZE)}`, hold: 1.2 });

    expect(await addNestedItem('Fruit')).toBe(NARROW_TAB_SIZE);
    expect(await addNestedItem('Apples')).toBe(NARROW_TAB_SIZE * 2);
    await film.shot(await shoot(), { caption: `Now each level is ${String(NARROW_TAB_SIZE)} deeper`, hold: 2 });

    await resetNote(WIDE_TAB_SIZE);
    await film.shot(await shoot(), { caption: `Indent visual width: ${String(WIDE_TAB_SIZE)}`, hold: 0.5 });

    const manifest = await film.finish();
    expect(manifest.frames).toHaveLength(6);
  });
});

/**
 * Presses `Enter` at the end of the last list item, which opens a sibling item at the same depth, then
 * presses `Tab` once to nest it a level deeper, and types its text.
 *
 * @param label - The new item's text.
 * @returns The new item's leading-space count, read from the editor.
 */
async function addNestedItem(label: string): Promise<number> {
  const indent = await evalInObsidian({
    async callback({ app, label: text, lib: { pressKey, typeIntoEditor } }): Promise<number> {
      const KEY_SETTLE_DELAY_IN_MILLISECONDS = 250;

      const editor = app.workspace.activeEditor?.editor;
      if (!editor) {
        throw new Error('The staged note has no editor.');
      }

      editor.focus();
      const lastLine = editor.lastLine();
      editor.setCursor({ ch: editor.getLine(lastLine).length, line: lastLine });
      await pressKey({ key: 'Enter' });
      await sleep(KEY_SETTLE_DELAY_IN_MILLISECONDS);
      await pressKey({ key: 'Tab' });
      await sleep(KEY_SETTLE_DELAY_IN_MILLISECONDS);
      await typeIntoEditor({ editor, text });

      const line = editor.getLine(editor.lastLine());
      return line.length - line.trimStart().length;
    },
    input: { label },
    vaultPath: vaultPath()
  });

  await settle();
  return indent;
}

/**
 * Sets the indent width, puts the note's text back, and parks the caret at the end of its last line.
 *
 * @param tabSize - The `Indent visual width` to set.
 */
async function resetNote(tabSize: number): Promise<void> {
  await pollInObsidian({
    input: { noteContent: NOTE_CONTENT, tabSize },
    poll({ app }): string {
      return app.workspace.activeEditor?.editor?.getValue() ?? '';
    },
    async start({ app, lib: { getVaultConfigOverride, useVaultConfig }, noteContent, tabSize: size }): Promise<void> {
      // Installing a second override restores the first, so the new one carries the earlier values too.
      await useVaultConfig({ values: { ...getVaultConfigOverride()?.values, tabSize: size } });

      const editor = app.workspace.activeEditor?.editor;
      if (!editor) {
        throw new Error('The staged note has no editor.');
      }

      editor.setValue(noteContent);
      const lastLine = editor.lastLine();
      editor.setCursor({ ch: editor.getLine(lastLine).length, line: lastLine });
      editor.focus();
    },
    timeoutInMilliseconds: WAIT_TIMEOUT_IN_MILLISECONDS,
    timeoutMessage: 'the staged note never showed its text',
    until: (value: string): boolean => value === NOTE_CONTENT,
    vaultPath: vaultPath()
  });

  await settle();
}

async function settle(): Promise<void> {
  await evalInObsidian({
    async callback({ settleDelayInMilliseconds }): Promise<void> {
      await sleep(settleDelayInMilliseconds);
    },
    input: { settleDelayInMilliseconds: SETTLE_DELAY_IN_MILLISECONDS },
    vaultPath: vaultPath()
  });
}

async function shoot(): Promise<Uint8Array> {
  const bytes = await captureObsidianScreenshot({
    heightInPixels: HEIGHT_IN_PIXELS,
    vaultPath: vaultPath(),
    widthInPixels: WIDTH_IN_PIXELS
  });

  expect(readPngDimensions(bytes)).toStrictEqual({
    heightInPixels: HEIGHT_IN_PIXELS,
    widthInPixels: WIDTH_IN_PIXELS
  });

  return bytes;
}

function vaultPath(): string {
  return getTemporaryVault().path;
}
