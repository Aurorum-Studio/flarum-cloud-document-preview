# Cloud Document Preview for Flarum

Turn cloud document links in Flarum posts and replies into cards. Readers can preview a document without leaving the discussion or open it on the original site.

## Install

Requires Flarum 2.0.2 or later in the 2.x series and PHP 8.3 or later.

Run this command from your Flarum directory.

```sh
composer require aurorum/flarum-cloud-document-preview
```

You can also install `aurorum/flarum-cloud-document-preview` through Flarum's Extension Manager. Enable **Cloud Document Preview** in the admin panel after installing it.

## Use

1. Paste a supported link on its own line in a post or reply. To name the card, put a Markdown link such as `[Meeting notes](https://docs.google.com/document/d/FILE_ID/edit)` on its own line.
2. Select **Preview** to view the document in the discussion, or **Open original** to visit the source. The provider's sharing permissions still apply.

## Supported links

| Provider | Links |
| --- | --- |
| Google Docs, Sheets, Slides and Drive | Shared documents, published documents and direct Drive file links |
| OneDrive | Personal OneDrive embed links |
| SharePoint | Links with `action=embedview` |
| Nextcloud | Public share links on configured hosts |

Google, OneDrive and SharePoint are enabled by default. To enable Nextcloud previews, enter the server hostnames in **Nextcloud hosts** in the extension's settings, separated by commas.

MIT License. See the [maintenance guide](AI-README.md) for development and local testing.

This extension includes AI-generated code.
