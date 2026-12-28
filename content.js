(() => {
  const sheet = new CSSStyleSheet();
  function apply(value) {
    const {enabled,current,others} = normalize(value);
    const sheets = document.adoptedStyleSheets;
    if (!enabled) {
      const i = sheets.indexOf(sheet);
      if (i >= 0) sheets.splice(i,1);
      return;
    }
    const style = color => `background-color:${color} !important; color:${ink(color)} !important; text-shadow:none !important;`;
    sheet.replaceSync(`
      *::search-text { ${style(others)} }
      *::search-text:current { ${style(current)} }
    `);
    if (!sheets.includes(sheet)) sheets.push(sheet);
  }
  let changed = false;
  chrome.storage.local.onChanged.addListener(changes => {
    if (changes.prefs) {
      changed = true;
      apply(changes.prefs.newValue);
    }
  });
  chrome.storage.local.get('prefs').then(({prefs}) => {
    if (!changed) apply(prefs);
  });
})();
