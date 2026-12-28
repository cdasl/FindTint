const defaults = {enabled:true, current:'#6543E6', others:'#8DEAD3'};
function normalize(value) {
  const prefs = {...defaults, enabled:value?.enabled !== false};
  for (const key of ['current','others']) {
    const color = value?.[key];
    if (typeof color === 'string' && /^#[0-9a-f]{6}$/i.test(color))
      prefs[key] = color.toUpperCase();
  }
  return prefs;
}
function ink(hex) {
  const [r,g,b] = hex.slice(1).match(/../g).map(pair => {
    const v = parseInt(pair,16)/255;
    return v <= .04045 ? v/12.92 : ((v+.055)/1.055)**2.4;
  });
  return .2126*r+.7152*g+.0722*b > .17913 ? '#000' : '#fff';
}
