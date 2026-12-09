# Document Preview for Flarum

Display standalone document links as cards in Flarum discussions and replies. The same cards appear in Aurorum Teams channels and direct messages when Teams is installed.

A link on its own line qualifies for a card when its provider is enabled and the extension recognizes its URL. Links inside sentences stay inline. Choose **Preview** to load the external viewer, or **Open original** to visit the document. The viewer uses the sharing permissions of the original document.

## Supported links

| Provider | Preview URLs |
| --- | --- |
| Google Docs, Sheets, Slides and Drive | Document share links, published document links and direct Drive file links |
| OneDrive | Official personal OneDrive embed links |
| SharePoint | Links that include `action=embedview` |
| Nextcloud | Public share URLs on hosts listed by the administrator |

Some providers require a sign-in or block embedding. The preview dialog includes **Open original** for those cases.

## Local installation

Requires Flarum 2.0.2 or newer in the 2.x series and PHP 8.3 or newer. The ZIP includes the compiled JavaScript.

Add the extracted directory to the Flarum site's Composer repositories and install the development version:

```sh
composer config repositories.document-preview path /path/to/aurorum-document-preview
composer require aurorum/document-preview:@dev
php flarum cache:clear
```

Enable **Document Preview** in the admin panel. Provider switches and the Nextcloud host list are in the extension's settings. Google, OneDrive and SharePoint are enabled by default. Enter exact Nextcloud hostnames separated by commas, such as `cloud.example.org`.

## Development

Run `npm ci` and `npm run build` inside `js`. The extension operates on links that Flarum has already rendered, so older posts can show cards without being edited.

MIT License.
