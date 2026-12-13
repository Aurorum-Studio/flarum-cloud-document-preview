# Cloud Document Preview for Flarum

> Turn cloud document links in Flarum posts and replies into cards. Readers can preview a document without leaving the discussion or open it on the original site.

## Install

Requires Flarum 2.0.2 or later in the 2.x series and PHP 8.3 or later.

Run this command from your Flarum directory.

```sh
composer require aurorum/flarum-cloud-document-preview
```

You can also install `aurorum/flarum-cloud-document-preview` through Flarum's Extension Manager. Enable **Cloud Document Preview** in the admin panel after installing it.

## Use
1. It should be very easy and intuitive to use this extension, you simply need to paste a supported link on its own line in a post or reply. To name the card, put a Markdown link such as `[Meeting notes](https://docs.google.com/document/d/FILE_ID/edit)` on its own line.
2. Select **Preview** to view the document in the discussion, or **Open original** to visit the source. The provider's sharing permissions still apply.

## Demo:
More images/live demo coming soon! Here are some screenshots of what you can expect:

<img width="300" alt="图片" src="https://github.com/user-attachments/assets/be99bfd9-987e-48a0-906f-4f122efde752" />
<img width="300" alt="图片" src="https://github.com/user-attachments/assets/57489b5b-0615-481b-a14a-2d0b5c73b307" />

## Supported links

| Provider | Links |
| --- | --- |
| Google Docs, Sheets, Slides and Drive | Shared documents, published documents and direct Drive file links |
| OneDrive | Personal OneDrive embed links |
| SharePoint | Links with `action=embedview` |
| Nextcloud | Public share links on configured hosts |

Google, OneDrive and SharePoint are enabled by default. To enable Nextcloud previews, enter the server hostnames in **Nextcloud hosts** in the extension's settings, separated by commas.

## Try More!
Hey, if you like this project, you probably want to try more of my projects! They are all FREE!

Here are some I made recently:

1. [Video Downloader Extension for Firefox](https://streambridge.aurorum.co/)
   - [Get it on Firefox Add-ons](https://addons.mozilla.org/firefox/addon/streambridge-video-downloader/)

## Notice:
- Please use v0.1.3 or newer versions. Older versions are not compatible with newer ones and may cause errors.
- This project includes some AI-generated code, if you're against AI-generated code, you might want to try some new things!
