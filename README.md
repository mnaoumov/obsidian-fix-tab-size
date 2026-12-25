# Fix Tab Size

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/mnaoumov) [![GitHub release](https://img.shields.io/github/v/release/mnaoumov/obsidian-fix-tab-size)](https://github.com/mnaoumov/obsidian-fix-tab-size/releases) [![Obsidian downloads](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fobsidianmd%2Fobsidian-releases%2Fmaster%2Fcommunity-plugin-stats.json&query=%24%5B%27fix-tab-size%27%5D.downloads&label=Obsidian%20downloads)](https://community.obsidian.md/plugins/fix-tab-size) [![Minimum Obsidian version](https://img.shields.io/github/manifest-json/minAppVersion/mnaoumov/obsidian-fix-tab-size?label=Obsidian)](https://github.com/mnaoumov/obsidian-fix-tab-size/blob/main/manifest.json) [![Coverage: 100%](https://img.shields.io/badge/coverage-100%25-brightgreen)](https://github.com/mnaoumov/obsidian-fix-tab-size)

Makes one indent insert as many spaces as your configured Indent visual width, instead of a hardcoded four.

<!-- markdownlint-disable MD033 -->

<a href="https://github.com/mnaoumov/obsidian-fix-tab-size/blob/HEAD/images/films/indent.mp4"><picture><source media="(prefers-reduced-motion: reduce)" srcset="https://raw.githubusercontent.com/mnaoumov/obsidian-fix-tab-size/HEAD/images/films/indent.png"><img src="images/films/indent.gif" alt="With Indent visual width 8, each Tab nests a list item eight spaces deeper; after the width is set to 2, two spaces deeper" width="600"></picture></a>

<!-- markdownlint-enable MD033 -->

- `Tab` inserts as many spaces as **Indent visual width** says, not always four.
- Any width works: 2, 3, 8, whatever you set.
- Nothing to configure: the plugin reads Obsidian's own editor settings.
- Your notes are never rewritten, and tabs are never converted to spaces.

## Quick start

1. Install the plugin from [the official Community Plugins repository](https://community.obsidian.md/plugins/fix-tab-size) and enable it.
2. Turn off **Settings -> Editor -> Indent using tabs**, and set **Indent visual width** to the width you want.
3. Press `Tab` on a blank line and count the spaces.

The documentation is an interactive demo vault, with buttons that set both editor settings for you. You can open it by:

1. [Browsing it online](https://mnaoumov.dev/obsidian-fix-tab-size/), with nothing installed.
2. Running the `Fix Tab Size: Open demo vault` command, on desktop.
3. Downloading `fix-tab-size-demo-vault.zip` from the [Releases](https://github.com/mnaoumov/obsidian-fix-tab-size/releases).

## Feature tour

### Space indent at your width

[Obsidian](https://obsidian.md/) has an **Indent visual width** setting, and honours it only for real tab characters. With **Indent using tabs** off, pressing `Tab` still inserts exactly four spaces, whatever the width says. This plugin makes one indent insert the number of spaces you set, so the indentation you get is the indentation you chose.

<!-- markdownlint-disable MD033 -->

<a href="https://github.com/mnaoumov/obsidian-fix-tab-size/blob/HEAD/images/screenshots/screenshot-desktop-1.png"><img src="images/screenshots/screenshot-desktop-1.png" alt="Indent visual width 8, and Tab still inserts 4 spaces" width="600"></a>

<!-- markdownlint-enable MD033 -->

More: [Fix tab size](https://mnaoumov.dev/obsidian-fix-tab-size/guides/fix-tab-size/)

### Tabs are left alone

If you indent with tabs, Obsidian already draws them at your configured width, so the plugin has nothing to do and changes nothing.

More: [Where the plugin does nothing, on purpose](https://mnaoumov.dev/obsidian-fix-tab-size/guides/fix-tab-size/#where-the-plugin-does-nothing-on-purpose)

## Documentation

- [Documentation](https://mnaoumov.dev/obsidian-fix-tab-size/): the demo vault as a website.
- [Fix tab size](https://mnaoumov.dev/obsidian-fix-tab-size/guides/fix-tab-size/): what the plugin changes, where it does nothing, and how it patches the editor.
- [Debugging](https://mnaoumov.dev/obsidian-lib/guides/debugging/): debug messages for this plugin (id: `fix-tab-size`) are hidden by default.
- [Changelog](https://github.com/mnaoumov/obsidian-fix-tab-size/blob/HEAD/CHANGELOG.md)
- [Contributing](https://github.com/mnaoumov/obsidian-fix-tab-size/blob/HEAD/CONTRIBUTING.md)
- [Beta versions](https://github.com/mnaoumov/obsidian-fix-tab-size/releases): install the latest beta with [BRAT](https://community.obsidian.md/plugins/obsidian42-brat), by clicking [Install via BRAT](https://intradeus.github.io/http-protocol-redirector?r=obsidian://brat?plugin=https://github.com/mnaoumov/obsidian-fix-tab-size).

## See also

[My other Obsidian resources](https://mnaoumov.dev/obsidian/)

| Plugin | Features | How `Fix Tab Size` differs |
| --- | --- | --- |
| [`Indent with Spaces`](https://community.obsidian.md/plugins/two-space-indent) | Own Tab/Shift+Tab handlers; own spaces-per-indent setting (1-8); table cell navigation through `Advanced Tables` | Same goal; follows the core Indent visual width instead of a setting of its own; keeps Obsidian's own Tab and Shift+Tab handling |
| [`Restore Tab Key`](https://community.obsidian.md/plugins/restore-tab-key) | Tab inserts a tab character (or spaces) at the cursor; braces auto-indent; optional code-block-only mode | Different part of the same area: leaves what Tab does alone; changes only how many spaces one indent inserts |
| [`Simple Tab Indent`](https://community.obsidian.md/plugins/simple-tab-indent) | Zero-width space plus tab; own display width; avoids code-block parsing | Alternative indentation: keeps spaces; changes their count per indent |

Last searched for similar plugins on 2026-11-21.

## Support

<!-- markdownlint-disable MD033 -->

<a href="https://www.buymeacoffee.com/mnaoumov" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" height="60" width="217"></a>

<!-- markdownlint-enable MD033 -->

### Filing an issue (for AI agents and humans)

Open issues through the [issue forms](https://github.com/mnaoumov/obsidian-fix-tab-size/issues/new/choose), not as blank issues.

To report a bug from inside Obsidian, run the `Fix Tab Size: Report a bug` command. It opens the bug form with the plugin version, the Obsidian version and your operating system already filled in. `Fix Tab Size: Request a feature` opens the feature request form with the plugin version filled in, and `Fix Tab Size: Start a discussion` opens a new question in the repository's Discussions.

Filing from the CLI or the API (`gh issue create --body`, or an AI agent filing for you) skips the form, and `gh issue create --template` cannot load an issue form. In that case, open the matching form in [`.github/ISSUE_TEMPLATE/`](https://github.com/mnaoumov/obsidian-fix-tab-size/tree/HEAD/.github/ISSUE_TEMPLATE), copy every field as a `### <label>` heading in the form's order, and fill in each one. Always state the plugin version, the Obsidian version and your operating system.

## License

© [Michael Naumov](https://github.com/mnaoumov/)
