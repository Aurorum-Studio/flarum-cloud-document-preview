export function documentPreview(href, enabled, ownOrigin) {
  let original;
  try {
    original = new URL(href);
  } catch {
    return null;
  }
  if (original.protocol !== 'https:' || original.origin === ownOrigin || original.username || original.password) return null;

  const host = original.host;
  const path = original.pathname;
  const preview = new URL(original.href);
  let provider;
  let sandbox = 'allow-scripts allow-same-origin';

  if (host === 'docs.google.com' && enabled.google) {
    const doc = path.match(/^\/(document|spreadsheets|presentation)(?:\/u\/\d+)?\/d\/([\w-]+)(?:\/(?:edit|view|preview|present))?\/?$/);
    const published = path.match(/^\/(document|spreadsheets|presentation)\/d\/(?:e\/)?[\w-]+\/(?:pub|pubhtml|embed)\/?$/);
    if (doc) {
      preview.pathname = '/' + doc[1] + '/d/' + doc[2] + '/preview';
    } else if (published) {
      preview.searchParams.set('embedded', 'true');
    } else {
      return null;
    }
    provider = { document: 'Google Docs', spreadsheets: 'Google Sheets', presentation: 'Google Slides' }[(doc || published)[1]];
  } else if (host === 'drive.google.com' && enabled.google) {
    const file = path.match(/^\/file\/d\/([\w-]+)(?:\/(?:view|preview))?\/?$/);
    if (!file) return null;
    preview.pathname = '/file/d/' + file[1] + '/preview';
    provider = 'Google Drive';
  } else if (host === 'onedrive.live.com' && enabled.onedrive && /^\/embed\/?$/.test(path)) {
    provider = 'OneDrive';
  } else if (host.endsWith('.sharepoint.com') && enabled.sharepoint && original.searchParams.get('action') === 'embedview') {
    provider = 'SharePoint';
  } else if (enabled.nextcloud.has(host) && /\/s\/[a-zA-Z0-9]{8,}\/?$/.test(path)) {
    provider = 'Nextcloud';
    sandbox = 'allow-scripts';
  } else {
    return null;
  }

  return { original: original.href, preview: preview.href, host, provider, sandbox };
}
