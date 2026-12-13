# Document Preview for Flarum

Display standalone document links as cards in Flarum discussions and replies.

A link on its own line qualifies for a card when its provider is enabled and the extension recognizes its URL. Links inside sentences stay inline. Choose **Preview** to load the external viewer, or **Open original** to visit the document. The viewer uses the sharing permissions of the original document.

## Supported links

| Provider | Preview URLs |
| --- | --- |
| Google Docs, Sheets, Slides and Drive | Document share links, published document links and direct Drive file links |
| OneDrive | Official personal OneDrive embed links |
| SharePoint | Links that include `action=embedview` |
| Nextcloud | Public share URLs on hosts listed by the administrator |

Some providers require a sign-in or block embedding. The preview dialog includes **Open original** for those cases.

## Languages

The card, preview dialog and admin settings follow the active Flarum language. Enable the corresponding Flarum language pack to make that language available on your site. The extension includes 47 locale variants:

`ar`, `bg`, `bn`, `ca`, `cs`, `da`, `de`, `el`, `en`, `es`, `fa`, `fi`, `fil`, `fr`, `gu`, `he`, `hi`, `hr`, `hu`, `id`, `it`, `ja`, `ko`, `mr`, `ms`, `nb`, `nl`, `pa`, `pl`, `pt`, `pt-BR`, `ro`, `ru`, `sk`, `sr`, `sr-Latn`, `sv`, `sw`, `ta`, `te`, `th`, `tr`, `uk`, `ur`, `vi`, `zh-Hans`, `zh-Hant`.

## Local installation

Requires Flarum 2.0.2 or newer in the 2.x series and PHP 8.3 or newer. The ZIP includes the compiled JavaScript.

Add the extracted directory to the Flarum site's Composer repositories and install the development version:

```sh
composer config repositories.document-preview path /path/to/aurorum-document-preview
composer require aurorum/document-preview:@dev
php flarum cache:clear
```

Enable **Document Preview** in the admin panel. Provider switches and the Nextcloud host list are in the extension's settings. Google, OneDrive and SharePoint are enabled by default. Enter exact Nextcloud hostnames separated by commas, such as `cloud.example.org`.

For an existing path-repository installation, extract the new release over the same source directory. If Composer copied the extension into `vendor`, run `composer reinstall aurorum/document-preview` to refresh that copy. Run `php flarum cache:clear` and reload the page.

## Development

Run `npm ci` and `npm run build` inside `js`. The extension operates on links that Flarum has already rendered, so older posts can show cards without being edited.

MIT License.
