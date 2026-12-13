const { readdirSync, readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const { DefinePlugin } = require('webpack');
const config = require('flarum-webpack-config')();
const { parse } = require('yaml');

const localeDir = resolve(__dirname, '../resources/locale');

function loadCatalogs() {
  const catalogs = readdirSync(localeDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name.endsWith('.yml'))
    .map(({ name }) => [
      name.slice(0, -4).toLowerCase(),
      parse(readFileSync(resolve(localeDir, name), 'utf8'))['aurorum-document-preview'],
    ]);

  return JSON.stringify(Object.fromEntries(catalogs));
}

config.plugins.push(new DefinePlugin({
  DOCUMENT_PREVIEW_CATALOGS: DefinePlugin.runtimeValue(loadCatalogs, { contextDependencies: [localeDir] }),
}));

module.exports = { ...config, devtool: false };
