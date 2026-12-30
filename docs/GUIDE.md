# Top of the Desk

You can use the desk as your start page in Obsidian. Keep a draft beside your reading list and write in today’s note without leaving the desk.

Version **0.9.69** · Requires desktop Obsidian **1.14.4 or later**. Tested on macOS with Obsidian **1.16.2**. Mobile is excluded. Windows and Linux were not tested.

## Get started

Run **Top of the Desk: Open desk** from the command palette or click the desk icon in the ribbon. To open the desk automatically, go to **Settings → Top of the Desk → Open desk** and turn on **On startup**, **In new tabs** or both.

Click the title to rename the desk. Leave it blank to hide it. To bring it back, choose **Add to desk → Restore desk title**.

The top row has shortcuts to create a note, Base or canvas, find a file and open Web viewer. You’ll see the shortcuts for the core plugins you’ve enabled. **Add to desk** is always at the end of the row.

## Add files, folders and websites

| Source | On the desk |
| --- | --- |
| Note | Click the title to preview the note or the arrow to open it. An excerpt and the folder path appear below the title. |
| Folder | A cover or a browsable list. Notes stay in their original folders. |
| Base | A native Base view, with an optional heading and toolbar. |
| Canvas | A compact link that opens the canvas. |
| PDF | A compact link with a PDF document icon. |
| Audio | A compact player with play/pause, seeking, time, and mute. |
| Image | A fitted preview with adjustable width and height. |
| URL | A compact link that opens Web viewer. The site name appears only when it adds context. |

Choose **Add to desk** and search for a file or folder. Before you type, you’ll see up to eight recent items, followed by Actions and the rest of the list. Select a file to add it with its current name and default view. You can change the name or choose a different Base view in **Edit**.

You can also drag a file or folder from Files or Bookmarks, use the button beside a **Recently opened** entry or run **Add current file to desk** from the command palette.

To add a website, paste an HTTP or HTTPS address into the search box and press Enter, or choose a page from your Web viewer history.

If you see **On desk**, choosing that result takes you to the existing item, even inside a stack. The locator icon does the same thing. The outward arrow opens the original file. Adding a file or removing it from the desk leaves it in its original folder.

The desk fits one, two or four columns depending on the width of your window. Click **Resize** (the diagonal arrows) to choose an item’s width and height on a grid. Canvases, PDFs, audio and links to websites have a fixed size. Two of these fit in the space of a half-height item, including the gap. Two half-height items fit in the space of a standard one.

## Open files in the desk tab

Turn off **Settings → Top of the Desk → Navigation → Open files in a new tab** to open files in the desk tab. Use **Back** to return to the desk. The setting is on by default. If you already changed **Open notes in a new tab**, your choice carries over.

This works for notes, Bases, canvases, PDFs, images and audio. It also lets Obsidian reuse the active desk tab when you follow a link in an embedded Base or choose a file in Quick switcher.

Pinned desks stay open. Cmd-click on macOS, Ctrl-click on Windows or Linux, or middle-click to open a separate tab. Clicking a note title still previews it. **Last worked on** still reuses an existing note tab when available. **Open desk → In new tabs** independently controls what appears when you create a blank tab.

## Arrange and group

Hover over an item or focus it with the keyboard to reveal its toolbar. On touch, use the ellipsis button for actions. In **Settings → Top of the Desk → Toolbar**, click icons to choose shortcuts and drag to reorder them. Hidden shortcuts stay dimmed so you can enable them again. Hover or focus an icon for its name, scope, and current state. For keyboard reordering, focus an icon and use the Left and Right arrow keys. Choices apply across the desk, and only relevant controls appear.

**Edit** (horizontal sliders) follows its toggle like every other shortcut. Leave only Edit selected to keep all actions inside it, or turn every icon off to hide the toolbar completely. Right-click an item’s heading or background and choose **Edit** to access its settings and actions. With an item focused, **Shift+F10** or the context-menu key opens the same menu. Heading dragging still works with the toolbar hidden. **Reset** restores Resize, Edit, Add notes, and the default order.

**Edit** contains every available action in your chosen toolbar order, including Move and Resize. **Hide heading** and **Hide Base toolbar** are toggle buttons alongside the other controls; a highlighted button means that option is enabled. Source, appearance, and resize changes stay in the form until **Save**, which applies them together; **Cancel** discards them. Opening Add notes preserves the Edit form. Save or cancel pending edits before moving, unstacking, or removing an item. Unstack and removal are immediate actions with Undo. Edit preferences apply only to the desk.

Drag a heading to reposition an item. For keyboard movement, choose **Move** from the toolbar or Edit, then use the arrow keys. Each arrow moves the item one step; Escape or Tab exits placement. You can also click a destination on the desk.

Drop one note onto another to create a note stack. Stacks require at least two notes; a stack with one remaining note becomes an individual note. Click a stack or folder cover to browse it, then choose a note to open. Use **New note stack** in Add to desk to select notes without dragging. Selections stay checked as you filter; **Show more** reveals the next set of results.

Other items and writing tools can share a stack. Choose **New stack**, or drag compatible items together. The icons at the bottom identify the members. Click an icon, swipe across the switcher, or use Left/Right when it has keyboard focus. Home and End choose the first and last member. Switching preserves mounted editors, playback, and scroll positions. Linked headings share a single-line frame; long names and date labels shorten with an ellipsis.

In **Edit**, **Hide heading** controls the title and icon together where the content can stand on its own. Turn it off to show the heading again. Canvases, PDFs, audio, and URLs always retain their heading and do not offer this control. In a stack, **Hide headings** applies only to members with optional headings. Editing a mixed stack changes the active item’s source details; **Unstack** and **Remove from desk** act on the whole stack. **Remove from desk**, shown with an archive-box icon, leaves the original source untouched. Restore removed items through **Add to desk → Removed from desk**. Moving, stacking, resizing, and removal offer Undo.

## Writing tools

- **Scratchpad** edits a regular Markdown note. The file is created only when needed. Select text to create a separate note and add it to the desk.
- **Daily note** follows Obsidian’s Daily notes folder, date format, and template. Choose **Create today’s note** to get started.
- **Recently opened** includes the same eight source types. Every entry follows one rule: **Today** or **Earlier**, covering today and the previous six local calendar days. Up to 100 distinct entries are shown. Web pages come from Obsidian’s local Web viewer history. Returning to an open website or bringing its Obsidian window forward updates its last-viewed time. Closing an untouched background tab does not. Folder history records browsing or revealing a folder through the desk; expanding a sidebar folder alone does not count.
- **Writing activity** records net word changes: words added minus words removed. Tracking begins when the tool is first added. It does not reconstruct earlier activity or count synced changes as writing.

**Last worked on** marks the most recently edited eligible note. Its action resumes the original note, reusing an open tab where possible. Opening or previewing a note does not mark it as edited.

## Storage and recovery

Desk layout, source references, removed items, and appearance preferences live in the plugin’s `data.json`. Recent file/folder history, up to 100 website revisit timestamps, writing totals, last-worked state, and draft recovery use vault-scoped local Obsidian storage. Folder search and scroll memory last for the current plugin session.

Notes stay ordinary Markdown files. Scratchpad and Daily note editing preserve frontmatter and line endings, and check for external changes before saving. If a conflict occurs, **Save draft as new note** keeps both versions. An unsaved daily draft retains its original date and source across midnight.

The plugin does not fetch URL previews or use an external service. Images and audio load local vault resources; Base embeds retain Obsidian’s own behavior. Websites open in Web viewer. Clearing Web viewer history removes its pages from Recently opened; disabling Web viewer hides them. Other browsers’ histories are not read.

Supported audio extensions: `mp3`, `wav`, `m4a`, `3gp`, `flac`, `ogg`, `oga`, `opus`. Supported image extensions: `bmp`, `png`, `jpg`, `jpeg`, `gif`, `svg`, `webp`, `avif`.

## Install and update

Open **Settings → Community plugins → Browse**, search for **Top of the Desk**, then install and enable it.

For a manual installation, put `main.js`, `manifest.json` and `styles.css` from the [latest release](https://github.com/justgregb/obsidian-top-of-the-desk/releases/latest) in `.obsidian/plugins/top-of-the-desk/`, then enable the plugin in Obsidian’s Community plugins settings. To update, replace those three files and reload the plugin. Keep your existing `data.json`.

This version retains settings schema 10. Older desks migrate automatically, preserving source references and responsive positions. Keep a copy of the previous runtime files and `data.json` before updating; restoring both is necessary when rolling back a schema migration.
