# Top of the Desk

Open a new tab in Obsidian and you’ll see your desk. You can put a draft next to the PDF you keep reopening, even if they’re in different folders.

![A draft beside a stack of notes, a reading list and today’s note](images/01-desk-light.png)

## Get started

In Obsidian 1.14.4 or later on desktop, go to **Settings → Community plugins → Browse**. Search for **Top of the Desk**, then install and enable it.

Click the desk icon in the ribbon or run **Top of the Desk: Open desk** from the command palette. To change when it opens automatically, go to **Settings → Top of the Desk → Open desk**.

Drag a file or folder from the Files sidebar, or choose **Add to desk** and search for it. To add a website, paste its address into the search box and press Enter.

If an item is already on the desk, selecting it shows you where it is. **Remove from desk** leaves the file in its original folder.

## Arrange your desk

Drag an item by its heading to move it. Drop one note onto another to make a stack. Click the stack to browse the notes.

![A stack open on the desk with a preview of each note](images/03-note-stack.png)

Click a note’s title to preview it or the arrow to open it. To open files in the desk tab, turn off **Settings → Top of the Desk → Navigation → Open files in a new tab**. Use **Back** to return.

You can browse a Base, play audio and preview images on the desk. Canvases, PDFs and websites appear as links.

**Edit** shows all the actions for an item, including **Resize** when available. Choose and reorder shortcuts in **Settings → Top of the Desk → Toolbar**.

## Write on the desk

Write in your daily note or jot something down in **Scratchpad**. Both are Markdown files in your vault. To turn a paragraph into a separate note, select it in Scratchpad and choose **Create note**. The original text stays in Scratchpad.

**Writing activity** shows your net word count for each day, starting when you add it to the desk.

## Pick up where you left off

Open another note to check a detail and **Last worked on** still points to your draft. It tracks edits to notes on the desk, including those in stacks and folders.

**Recently opened** lists the files, folders and websites you opened today and in the previous six days.

![The desk in dark mode](images/02-desk-dark.png)

The desk follows Obsidian’s theme and accent colour. The screenshots use the [demo vault](demo/README.md) with sample writing totals and history.

[Full guide](docs/GUIDE.md) · [More screenshots](docs/SCREENSHOTS.md)

## Privacy

The plugin saves your layout in `data.json`. Obsidian stores recent history, writing totals and draft recovery data locally for each vault. Websites open in Web viewer. The plugin doesn’t fetch website previews or use an external service. [Storage and privacy](docs/PRIVACY.md)

## Manual installation

Download `main.js`, `manifest.json` and `styles.css` from the [latest release](https://github.com/justgregb/obsidian-top-of-the-desk/releases/latest). Put them in `.obsidian/plugins/top-of-the-desk/` inside your vault, then enable the plugin. To update, replace only those three files and reload the plugin. Keep `data.json` for your settings.

We tested file navigation in 0.9.69 on macOS with Obsidian 1.16.2. We haven’t tested Windows or Linux. The plugin is desktop only.

## Development

```sh
npm ci
npm run bundle
```

See the [development notes](docs/DEVELOPMENT.md) for build commands and tests, and the [release checklist](docs/RELEASE-CHECKLIST.md) for results.

## License

[MIT License](LICENSE) · [Third-party notices for the embedded editor](THIRD-PARTY-NOTICES.md)
