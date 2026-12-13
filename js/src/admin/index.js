import app from 'flarum/admin/app';
import Extend from 'flarum/common/extenders';
import translate from '../common/translate';

const prefix = 'aurorum-document-preview.';
const t = (key) => translate(app, 'admin', key);
const settings = new Extend.Admin();

for (const provider of ['google', 'onedrive', 'sharepoint']) {
  settings.setting(() => ({ type: 'boolean', setting: prefix + provider, label: t(provider) }));
}

settings.setting(() => ({
  type: 'text',
  setting: prefix + 'nextcloud_hosts',
  label: t('nextcloud_hosts'),
  help: t('nextcloud_help'),
}));

export const extend = [settings];
