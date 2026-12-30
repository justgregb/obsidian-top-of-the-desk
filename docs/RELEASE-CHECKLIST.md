# Release verification

## 0.9.69 — File navigation and performance

The renamed **Open files in a new tab** setting keeps the existing preference key. With the setting off, the desk accepts native navigation from Quick switcher and embedded Bases. The setting is independent of the new-tab home preference.

On macOS with Obsidian 1.16.2, the demo vault passed 65 navigation checks covering both modes, Back, pinned tabs, split views, modifier clicks and middle-clicks. Both preferences survived a plugin reload. The same build passed 52 integration, 24 interface, 110 toolbar, 22 performance, 10 interaction and layout, 13 tooltip, 6 Web viewer and 9 Daily note checks. Including both reload checks, that makes 313 checks in Obsidian. All 61 automated tests also passed.

In the demo vault, ten unchanged desk refreshes went from 1,360 DOM mutations to zero. Ten synchronous stack switches produced one settings write, down from ten. Renaming an unrelated note preserved cached previews and skipped settings and history writes. A separate unit test with 10,000 synthetic history entries confirmed that ten switches between cached web pages needed no additional database reads.

## 0.9.68 — Daily note lookup

The Daily note change passed nine checks in an isolated demo vault on macOS with Obsidian 1.16.2. The checks covered exact paths, differences in capitalization, missing notes, creation and renaming. No lookup called `getMarkdownFiles()`, `getFiles()` or `getAllLoadedFiles()`. The automated suite includes 59 tests.

## 0.9.67 — Open notes in the desk tab

The new **Navigation** setting defaults to opening notes in a new tab. Turn it off to reuse the desk tab. Pinned desks stay open.

The feature build passed 32 navigation checks in a separate demo vault on macOS with Obsidian 1.16.2. These covered both settings, Back, split views, pinned desks, modifier clicks and middle-clicks. Both values survived a plugin reload. The same build passed 52 integration, 24 interface and 110 toolbar checks. The automated suite now contains 57 tests.

## 0.9.66 — Toolbar preferences and performance

Adds configurable toolbar visibility and order, a more compact Edit dialog, and tracking for revisited web tabs. All controls, including Edit, can be hidden. Right-click and keyboard access keep Edit available.

The release passes 56 automated tests, source and CSS lint, typechecking, build, and packaging. Focused native Obsidian checks passed for 110 toolbar interactions and 13 hover/keyboard tooltip scenarios. Toolbar preference changes avoid source, switcher, layout, and file-choice refreshes; unchanged updates produce no toolbar DOM mutations. Reports are generated in `dist/verification/toolbar-ui.json` and `dist/verification/tooltip-ui.json`.

## 0.9.53 — Description correction

Updates the manifest and shared release copy so the description no longer starts with the plugin name. Packaging now rejects that wording and mismatched package/manifest descriptions. The runtime code and stylesheet are unchanged from 0.9.52; only the bundle’s version banner changes. Local lint, all 38 automated tests, typechecking, build, and packaging are checked for this patch. The recorded 0.9.52 desktop checks remain the behavioral baseline.

## 0.9.52 — Obsidian review fixes

Prepared on 2026-10-19 against GitHub's 0.9.51 source. Desktop testing used macOS and Obsidian 1.14.4 in a separate fictional demo vault. No personal plugin preferences or note contents are included.

- Source lint uses the official `eslint-plugin-obsidianmd` recommended configuration and fails on warnings. The sentence-case rule retains canonical product, core-plugin, command, and keyboard-key names.
- CSS checks parse the stylesheet and reject relational `:has()` selectors, `!important`, `clip-path`, and `column-gap`. Grid gaps and classic visually-hidden clipping preserve the existing layout.
- Automated tests cover storage and conflict recovery, settings migration, source validation, layout, seven-day history, malformed input, control-character sanitization, and cached vault discovery.
- Obsidian integration covers source additions, stacks, Undo, writing, external-edit recovery, audio, and reload persistence. Focused review checks cover native settings, hidden controls, Base marker gutters, compact content, status-bar restoration, and stable geometry when switching writing tools.
- Interaction checks cover heading dragging, keyboard Move, Undo, dialogs, and overlap/overflow at 1400, 900, and 500 CSS pixels, with light/dark screenshots.

Current results are recorded in `verification/0.9.52.json`. Windows, Linux, screen-reader navigation, and separate pop-out windows have not been exercised in this pass. Native embedded editor and Web viewer adapters still depend on internal Obsidian interfaces.

## Publishing

1. Push the verified source to `main` and confirm the Check workflow passes.
2. Push tag `0.9.69` on that source commit, without a `v` prefix.
3. The Prepare release workflow validates the version, installs locked dependencies, lints, tests, builds, verifies the committed bundle, and packages the three runtime files.
4. GitHub Actions generates provenance attestations for those exact assets and creates a **draft** release containing only `main.js`, `manifest.json`, and `styles.css`.
5. Verify the draft assets and attestations, then publish it. Do not replace files from an already published tag; use a new version for changes.

Attestations are created by GitHub Actions, not by a local build. After downloading a release asset, verify it with `gh attestation verify main.js --repo justgregb/obsidian-top-of-the-desk` (repeat for the other assets).

Local SHA-256 checksums remain in `dist/0.9.69-SHA256SUMS.txt`, outside the asset directory. They are not uploaded to releases. Previous releases retain their historical assets and verification records.

The vault-enumeration recommendation still applies to the shared file and folder picker. Daily note uses a targeted path lookup. See [Storage and privacy](PRIVACY.md). It is not a claim that the plugin sends file paths elsewhere.

Historical 0.9.51 results remain in `verification/0.9.51.json`.
