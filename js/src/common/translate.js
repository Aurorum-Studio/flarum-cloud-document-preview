const extension = 'aurorum-document-preview';
const catalogs = new Map(Object.entries(DOCUMENT_PREVIEW_CATALOGS));
const english = catalogs.get('en');

const aliases = new Map(Object.entries({
  in: 'id',
  iw: 'he',
  no: 'nb',
  tl: 'fil',
  zh: 'zh-hans',
  'zh-hk': 'zh-hant',
  'zh-mo': 'zh-hant',
  'zh-tw': 'zh-hant',
}));

function catalogFor(locale) {
  const subtags = locale.toLowerCase().replaceAll('_', '-').split('-');
  while (subtags.length) {
    const tag = subtags.join('-');
    const catalog = catalogs.get(aliases.get(tag) ?? tag);
    if (catalog) return catalog;
    subtags.pop();
  }
  return english;
}

function interpolate(message, params) {
  return message.replace(/\{(\w+)\}/g, (placeholder, name) => params[name] ?? placeholder);
}

export default function translate(app, section, key, params = {}) {
  const id = `${extension}.${section}.${key}`;
  const text = app.translator.trans(id, params, true);
  const defaultMessage = english[section][key];
  const catalog = catalogFor(app.translator.getLocale());
  const localMessage = catalog[section]?.[key] ?? defaultMessage;

  // Flarum may supply the default English text for an older or regional locale asset.
  if (text && text !== id && (localMessage === defaultMessage || text !== interpolate(defaultMessage, params))) return text;

  return interpolate(localMessage, params);
}
