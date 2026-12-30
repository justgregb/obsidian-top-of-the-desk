(async () => {
  const marker = JSON.parse(await app.vault.adapter.read('.demo/marker.json'));
  if (marker.id !== 'top-of-the-desk-release-demo' || app.vault.getName() !== 'Top of the Desk Release QA') throw Error('Use the isolated release QA vault.');
  const plugin = app.plugins.plugins['top-of-the-desk'], workspace = app.workspace, checks = [];
  const original = plugin.settings.openNotesInNewTab, home = plugin.settings.openOnNewTab;
  const writing = plugin.settings.widgets.writing.activeMember;
  const wait = async (test, label) => {
    for (let i=0; i<100; i++) { if (test()) return; await new Promise(resolve => setTimeout(resolve, 40)); }
    throw Error('Timed out waiting for ' + label);
  };
  const settle = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  const check = (ok, label) => { if (!ok) throw Error(label); checks.push(label); };
  const desk = () => workspace.getLeavesOfType('top-of-the-desk-home')[0];
  const leaves = () => { const tabs=[]; workspace.iterateRootLeaves(leaf => { tabs.push(leaf); }); return tabs; };
  const set = async enabled => {
    plugin.openSettings('top-of-the-desk');
    const toggle = () => [...app.setting.activeTab.containerEl.querySelectorAll('.setting-item')]
      .find(row => row.querySelector('.setting-item-name')?.textContent === 'Open files in a new tab')?.querySelector('.checkbox-container');
    await wait(toggle, 'navigation toggle');
    if (toggle().classList.contains('is-enabled') !== enabled) toggle().click();
    await wait(() => plugin.settings.openNotesInNewTab === enabled, 'toggle change');
    await plugin.whenSaved();
    check(desk().view.navigation === !enabled, 'Live navigation follows toggle ' + enabled);
    const saved = await plugin.loadData();
    check(saved.openNotesInNewTab === enabled && plugin.settings.openOnNewTab === home, 'Saved setting ' + enabled + ' independently of new-tab home');
    app.setting.close(); await settle();
  };
  const click = (selector, options = {}) => {
    const button = document.querySelector(selector);
    if (!button) throw Error('Missing ' + selector);
    button.dispatchEvent(new MouseEvent(options.button === 1 ? 'auxclick' : 'click', { bubbles:true, cancelable:true, ...options }));
  };
  const open = async (label, action, path, same) => {
    const origin = desk(), before = leaves();
    await workspace.revealLeaf(origin); await settle();
    await action();
    const match = () => leaves().find(l => l.view.file?.path === path && (l === origin || !before.includes(l)));
    await wait(match, label);
    const target = match();
    // The PDF view gets its file before the first page and navigation history are ready.
    if (path.endsWith('.pdf')) await wait(() => target.view.contentEl.querySelector('.page canvas'), 'PDF render');
    check(same ? (target === origin && leaves().length === before.length) :
      (!before.includes(target) && leaves().length === before.length+1 && desk() === origin), label);
    if (same) {
      await workspace.revealLeaf(target); await settle();
      app.commands.executeCommandById('app:go-back');
      await wait(() => desk() === origin && origin.view.contentEl.querySelector('.tod-open-note'), 'Back after ' + label);
      check(desk() === origin, 'Back restores desk after ' + label);
    } else { target.detach(); await workspace.revealLeaf(origin); }
    await settle();
  };
  const morning = 'Projects/A quieter morning.md', blue = 'Field notes/The blue hour.md';
  const arrow = '[data-widget="item-morning"] .tod-open-note';
  const title = '[data-widget="item-morning"] .tod-card-title';
  const stack = () => { click('[data-focus-key="toggle:observations"]'); click('.tod-stack-popover [data-focus-key="open:' + blue + '"]'); };
  const folder = () => { click('[data-focus-key="folder:field-notes"]'); click('.tod-folder-popover .tod-folder-link[data-path="' + blue + '"]'); };
  const preview = () => { click(title); click('.tod-note-popover [aria-label="Open"]'); };
  const scratch = '[data-widget="scratchpad"] .tod-widget-title', daily = '[data-widget="daily"] .tod-widget-title';
  const source = id => '[data-widget="' + id + '"] .tod-widget-title';
  const baseLink = '.tod-base-host .internal-link[data-href="Library/Making time to read.md"]';
  const embeddedNote = async () => {
    await wait(() => document.querySelector(baseLink), 'embedded Base link');
    click(baseLink);
  };
  const switcher = async () => {
    workspace.setActiveLeaf(desk(), { focus:true });
    app.commands.executeCommandById('switcher:open');
    await wait(() => document.querySelector('.prompt-input'), 'Quick switcher');
    const input = document.querySelector('.prompt-input');
    input.value = 'A quieter morning';
    input.dispatchEvent(new Event('input',{bubbles:true}));
    const result = () => [...document.querySelectorAll('.prompt-results .suggestion-item')]
      .find(row => row.textContent.includes('A quieter morning'));
    await wait(result, 'Quick switcher result');
    result().click();
  };
  const modifier = /Mac/.test(navigator.platform) ? {metaKey:true} : {ctrlKey:true};
  const showEditor = async id => {
    plugin.selectStackWidget('writing',id);
    await settle();
    const el = document.querySelector('[data-widget="' + id + '"] .tod-widget-title');
    if (!el?.getClientRects().length) throw Error('Writing tool hidden: ' + id);
  };
  let origin, pinned, other;
  try {
    app.setting.close(); await plugin.openDesk(); await settle();
    origin = desk(); pinned = !!origin.getViewState().pinned; origin.setPinned(false);
    check(origin.view.navigation === !original, 'Existing preference sets native navigation on open');
    await plugin.daily.sync();
    for (const enabled of [true,false]) {
      if (enabled === plugin.settings.openNotesInNewTab) await set(!enabled);
      await set(enabled);
      const mode = enabled ? 'new tab' : 'same tab';
      for (const id of ['reading','ideas','coast','guide','audio']) {
        const widget = plugin.settings.widgets[id];
        await open(widget.type + ' in ' + mode, () => click(source(id)), widget.path, !enabled);
      }
      await open('Embedded Base link in ' + mode, embeddedNote, 'Library/Making time to read.md', !enabled);
      await open('Quick switcher in ' + mode, switcher, morning, !enabled);
      await open('Recent canvas in ' + mode, () => click('[data-focus-key="recent:Ideas in progress.canvas"]'), 'Ideas in progress.canvas', !enabled);
      await open('Card arrow in ' + mode, () => click(arrow), morning, !enabled);
      await open('Preview action in ' + mode, preview, morning, !enabled);
      await open('Stack in ' + mode, stack, blue, !enabled);
      await open('Folder in ' + mode, folder, blue, !enabled);
      await open('Recent in ' + mode, () => click('[data-focus-key="recent:' + morning + '"]'), morning, !enabled);
      await showEditor('daily');
      await open('Daily note in ' + mode, () => click(daily), plugin.daily.path, !enabled);
      await showEditor('scratchpad');
      await open('Scratchpad in ' + mode, () => click(scratch), plugin.settings.scratchPath, !enabled);
    }
    await open('Modified click opens a tab', () => click(title, modifier), morning, false);
    await open('Middle-click opens a tab', () => click(arrow, {button:1}), morning, false);
    await showEditor('daily');
    await open('Daily modified click opens a tab', () => click(daily, modifier), plugin.daily.path, false);
    await showEditor('scratchpad');
    await open('Scratchpad middle-click opens a tab', () => click(scratch, {button:1}), plugin.settings.scratchPath, false);
    await open('Modified Base click opens a tab', () => click(source('reading'), modifier), 'Reading list.base', false);
    await open('Canvas middle-click opens a tab', () => click(source('ideas'), {button:1}), 'Ideas in progress.canvas', false);
    origin.setPinned(true);
    await open('Pinned desk survives opening a Base', () => click(source('reading')), 'Reading list.base', false);
    await open('Pinned desk survives embedded link', embeddedNote, 'Library/Making time to read.md', false);
    await open('Pinned desk survives Quick switcher', switcher, morning, false);
    await open('Pinned desk stays open', () => click(arrow), morning, false);
    origin.setPinned(false);
    other = workspace.getLeaf('split');
    await other.openFile(app.vault.getFileByPath(blue)); await settle();
    await open('Desk in split reuses its own tab', () => click(arrow), morning, true);
    await open('Canvas in split reuses its own tab', () => click(source('ideas')), 'Ideas in progress.canvas', true);
    check(other.view.file?.path === blue, 'Adjacent split keeps its note');
    other.detach(); other = null;
    await workspace.revealLeaf(origin); await settle();
    return { passed: checks.length, checks };
  } catch (e) { return {error:String(e), checks, stack:e.stack}; }
  finally {
    other?.detach();
    if (writing) plugin.selectStackWidget('writing',writing);
    if (origin && desk() === origin) origin.setPinned(pinned);
    app.setting.close();
    plugin.settings.openNotesInNewTab = original; plugin.changed({widgets:[],content:false}); await plugin.whenSaved();
  }
})()
