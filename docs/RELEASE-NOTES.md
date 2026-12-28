# Top of the Desk 0.9.68

Daily note no longer scans every Markdown file when it can’t find today’s note. It checks the configured path and folder, including differences in capitalization. If you haven’t created today’s note yet, the desk remembers that result until the expected path changes or a file or folder is created, renamed or deleted.

**Add to desk** still uses the vault’s file and folder index so you can search across the vault. The vault enumeration recommendation may still appear.

Requires desktop Obsidian 1.14.4 or later. To update manually, replace `main.js`, `manifest.json` and `styles.css`, then reload the plugin. Keep your existing `data.json`.
