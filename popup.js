const $ = selector => document.querySelector(selector);
const toggle = $('#enabled');
const statusLine = $('[role=status]');
const pairs = [['current','#active'],['others','#rest']];
function render(prefs) {
  toggle.checked = prefs.enabled;
  for (const [key,preview] of pairs) {
    const color = prefs[key];
    const input = $('#'+key);
    if (input.value.toUpperCase() !== color) input.value = color;
    $('output[for='+key+']').value = color;
    $(preview).style.backgroundColor = color;
    $(preview).style.color = ink(color);
  }
  statusLine.textContent = !prefs.enabled ? '自定义配色已关闭' :
    prefs.current === prefs.others ? '两种颜色相同' : '更改自动保存';
}
async function save(prefs) {
  render(prefs);
  try { await chrome.storage.local.set({prefs}); }
  catch { statusLine.textContent = '保存失败，请重试'; }
}
chrome.storage.local.get('prefs').then(({prefs}) => {
  render(normalize(prefs));
  document.addEventListener('input', () => save(normalize({
    enabled:toggle.checked, current:$('#current').value, others:$('#others').value
  })));
  $('button').onclick = () => save({...defaults});
});
