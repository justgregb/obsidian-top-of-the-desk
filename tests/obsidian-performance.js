(async () => {
  const marker = JSON.parse(await app.vault.adapter.read('.demo/marker.json'));
  if (marker.id !== 'top-of-the-desk-release-demo' || app.vault.getName() !== 'Top of the Desk Release QA') throw Error('Use the isolated release QA vault.');
  const plugin = app.plugins.plugins['top-of-the-desk'];
  app.setting.close(); await plugin.openDesk();
  const view = app.workspace.getLeavesOfType('top-of-the-desk-home')[0].view;
  const delay = ms => new Promise(resolve => setTimeout(resolve, ms));
  const stats = {}, cleanups = [], checks = [];
  const check = (ok, name) => { if (!ok) throw Error(name); checks.push(name); };
  const measure = (name, update) => {
    update();
    const observer = new MutationObserver(() => {});
    observer.observe(view.contentEl, {subtree:true, attributes:true, childList:true, characterData:true});
    const start = performance.now();
    for (let i=0; i<10; i++) update();
    const ms = performance.now()-start, mutations = observer.takeRecords();
    observer.disconnect();
    const byType = {};
    for (const m of mutations) {
      const key = m.attributeName || m.type;
      byType[key] = (byType[key] || 0) + 1;
    }
    stats[name] = {ms, mutations:mutations.length, byType};
  };
  const original = plugin.settings.widgets.writing.activeMember;
  let temporary;
  let writes = 0, layouts = 0, signatures = 0, historyWrites = 0;
  const count = (object,name,record) => {
    const fn = object[name];
    object[name] = function(...args) { record(...args); return fn.apply(this,args); };
    cleanups.push(() => { object[name] = fn; });
  };
  try {
    await delay(350);
    const base = view.contentEl.querySelector('.tod-base-host'), audio = view.contentEl.querySelector('audio');
    measure('refresh', () => view.update());
    measure('recents', () => view.update({widgets:['recents']}));
    measure('note', () => view.update({widgets:['item-morning']}));
    for (const key of ['refresh','recents','note']) check(stats[key].mutations===0, 'Unchanged '+key+' leaves the DOM untouched');
    count(plugin,'saveData',()=>writes++);
    count(plugin,'choiceSignature',()=>signatures++);
    count(view.widgetGrid,'render',()=>layouts++);
    count(app,'saveLocalStorage',key=>{if(key==='top-of-the-desk:recents')historyWrites++;});
    plugin.selectStackWidget('writing','daily');
    plugin.selectStackWidget('writing','scratchpad');
    await plugin.whenSaved();
    const scratch = view.scratchEditor.input, daily = view.dailyEditor.input;
    writes=signatures=layouts=0;
    for (let i=0;i<10;i++) plugin.selectStackWidget('writing',i%2?'scratchpad':'daily');
    await plugin.whenSaved();
    stats.switches = {writes, signatures, layouts};
    check(writes===1 && signatures===0 && layouts===0,'Ten synchronous switches share one save and skip layout and search rebuilds');
    check(scratch===view.scratchEditor.input && daily===view.dailyEditor.input,'Stack switches retain both editors');
    check((await plugin.loadData()).widgets.writing.activeMember==='scratchpad','Latest selection saved');
    const save = plugin.saveData, snapshots = [];
    let release;
    const hold = new Promise(resolve => { release = resolve; });
    plugin.saveData = async function(data) {
      snapshots.push(data);
      if (snapshots.length===1) await hold;
      return save.call(this,data);
    };
    try {
      plugin.selectStackWidget('writing','daily');
      const pending = plugin.whenSaved();
      await Promise.resolve();
      for (let i=0;i<9;i++) plugin.selectStackWidget('writing',i%2?'daily':'scratchpad');
      check(snapshots.length===1 && snapshots[0].widgets.writing.activeMember==='daily','In-flight settings remain isolated');
      release();
      await pending;
      check(snapshots.length===2 && (await plugin.loadData()).widgets.writing.activeMember==='scratchpad','Waiting on a slow save includes one final write with the latest settings');
    } finally { release(); plugin.saveData = save; await plugin.whenSaved(); }
    const stem = 'Unrelated performance fixture ' + Date.now();
    temporary = await app.vault.create(stem+'.md','Synthetic performance test');
    await delay(350); await plugin.whenSaved();
    const preview = app.vault.getFileByPath('Projects/Leave room for the unexpected.md');
    await plugin.preview(preview);
    const cached = plugin.previewCache.get(preview.path);
    const projects = preview.parent, notes = plugin.folderNotes(projects);
    const root = app.vault.getRoot(), allNotes = plugin.folderNotes(root);
    check(cached && allNotes.includes(temporary),'Fixture primed the preview and folder caches');
    writes=signatures=layouts=historyWrites=0;
    await app.vault.rename(temporary, stem+' renamed.md');
    await delay(350); await plugin.whenSaved();
    stats.rename = {writes,signatures,layouts,historyWrites,previewRetained:plugin.previewCache.get(preview.path)===cached};
    check(!writes && !signatures && !layouts && !historyWrites, 'Unrelated rename skips settings, search, layout and history writes');
    check(stats.rename.previewRetained && plugin.folderNotes(projects)===notes, 'Unrelated previews and folder lists are retained');
    await app.vault.rename(temporary, projects.path+'/'+stem+'.md');
    await delay(350);
    check(plugin.folderNotes(projects).includes(temporary) && plugin.folderNotes(root)!==allNotes, 'Moving a note invalidates the destination and its ancestors');
    await plugin.preview(temporary);
    const previousPath = temporary.path;
    await app.vault.rename(temporary, stem+'.md');
    await delay(350);
    check(!plugin.folderNotes(projects).includes(temporary) && !plugin.previewCache.has(previousPath), 'Moving a note out refreshes its previous folder and releases the old preview');
    await app.vault.trash(temporary,true);
    check(!plugin.folderNotes(root).includes(temporary),'Deleting a note invalidates the parent list');
    temporary = null;
    check(base && base===view.contentEl.querySelector('.tod-base-host') && audio && audio===view.contentEl.querySelector('audio'),'Existing Base and audio stay mounted');
    const switcher = view.widgets.get('writing').switcher;
    const stack = plugin.settings.widgets.writing;
    const {members, activeMember} = stack;
    try {
      stack.members = ['daily','scratchpad','reading','coast','audio','guide','ideas'];
      const buttons = [...switcher.buttons];
      for (const index of [0,3,6,2]) {
        stack.activeMember = stack.members[index];
        switcher.render();
        const start = Math.max(0, Math.min(index-2, stack.members.length-5));
        check(buttons.every((button,i) => button===switcher.buttons[i] && !button.hidden &&
          button.dataset.member===stack.members[start+i] && (button.tabIndex===0)===(start+i===index) &&
          button.hasAttribute('aria-current')===(start+i===index)), 'Long stack keeps buttons and exposes the correct selection at '+(index+1));
      }
    } finally { stack.members = members; stack.activeMember = activeMember; switcher.render(); }
    const folder = plugin.settings.widgets['item-field-notes'], presentation = folder.presentation;
    const browse = plugin.collectionBrowseState.get(folder.itemId);
    try {
      folder.presentation = 'list'; view.update();
      const browser = view.widgets.get('item-field-notes').source;
      browser.search.set('performance'); browser.render(folder);
      const sorted = browser.sortedNotes;
      temporary = await app.vault.create(stem+'.md','Folder list check');
      await delay(350); view.update();
      check(sorted && browser.sortedNotes===sorted,'Unrelated file creation preserves sorted folder search results');
      await app.vault.rename(temporary,folder.path+'/'+stem+'.md');
      await delay(350);
      check(browser.sortedNotes!==sorted && browser.listing.includes(temporary),'Folder search picks up a moved note');
      await app.vault.trash(temporary,true);
      await delay(350);
      check(!browser.listing.includes(temporary),'Folder search drops a deleted note');
      temporary = null;
    } finally {
      folder.presentation = presentation; view.update();
      if (browse) plugin.collectionBrowseState.set(folder.itemId,browse);
      else plugin.collectionBrowseState.delete(folder.itemId);
    }
    return {stats,checks,passed:checks.length};
  } catch (e) {return {error:String(e),stack:e.stack,checks,stats};}
  finally {
    for(const restore of cleanups) restore();
    plugin.selectStackWidget('writing',original);
    await plugin.whenSaved();
    if(temporary) await app.vault.trash(temporary,true);
  }
})()
