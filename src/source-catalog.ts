import { TFile, TFolder, type Vault } from 'obsidian';
import { fileSourceType, type SourceType } from './source-types';
import { compareNames } from './ui';

/** Shared file choices. Appearance changes never enumerate or sort the vault. */
export class SourceCatalog {
  revision = 0;
  private lastLookup?: { path: string; file: TFile | null };
  private files?: (TFile | TFolder)[];
  private types = new Map<SourceType, (TFile | TFolder)[]>();
  constructor(private vault: Vault) {}
  invalidate(): void { this.revision++; this.files = undefined; this.lastLookup = undefined; this.types.clear(); }
  note(path: string): TFile | null {
    const exact = this.vault.getFileByPath(path);
    if (exact) return exact;
    // Daily notes polls even before today's file exists. Cache just that lookup.
    if (this.lastLookup?.path === path) return this.lastLookup.file;
    const file = this.noteIgnoringCase(path);
    this.lastLookup = { path, file };
    return file;
  }
  private noteIgnoringCase(path: string): TFile | null {
    const parts = path.split('/');
    const name = parts.pop()!.toLowerCase();
    let folder = parts.length ? this.vault.getFolderByPath(parts.join('/')) : this.vault.getRoot();
    if (!folder) {
      // Only follow the configured path when a folder's capitalization differs.
      folder = this.vault.getRoot();
      for (const part of parts) {
        const key = part.toLowerCase();
        const match: TFolder | undefined = folder.children.find((child): child is TFolder => child instanceof TFolder && child.name.toLowerCase() === key);
        if (!match) return null;
        folder = match;
      }
    }
    return folder.children.find((child): child is TFile => child instanceof TFile && child.name.toLowerCase() === name) ?? null;
  }
  all(): (TFile | TFolder)[] {
    if (!this.files) {
      const root = this.vault.getRoot();
      this.files = [root, ...this.vault.getAllLoadedFiles().filter(file => file !== root)]
        .filter((file): file is TFile | TFolder => file instanceof TFolder || file instanceof TFile && !!fileSourceType(file.extension))
        .sort((a, b) => compareNames(a instanceof TFile ? a.basename : a.name, b instanceof TFile ? b.basename : b.name) || compareNames(a.path, b.path));
    }
    return this.files;
  }
  ofType(type: SourceType): (TFile | TFolder)[] {
    let files = this.types.get(type);
    if (!files) {
      files = this.all().filter(file => (file instanceof TFolder ? 'folder' : fileSourceType(file.extension)) === type)
        .sort((a, b) => compareNames(a.path, b.path));
      this.types.set(type, files);
    }
    return files;
  }
}
