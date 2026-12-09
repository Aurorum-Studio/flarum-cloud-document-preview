<?php

declare(strict_types=1);

use Flarum\Extend;

return [
    (new Extend\Frontend('forum'))
        ->js(__DIR__.'/js/dist/forum.js')
        ->css(__DIR__.'/resources/forum.less'),
    (new Extend\Frontend('admin'))
        ->js(__DIR__.'/js/dist/admin.js'),
    new Extend\Locales(__DIR__.'/resources/locale'),
    (new Extend\Settings())
        ->default('aurorum-document-preview.google', '1')
        ->default('aurorum-document-preview.onedrive', '1')
        ->default('aurorum-document-preview.sharepoint', '1')
        ->default('aurorum-document-preview.nextcloud_hosts', '')
        ->serializeToForum('aurorumDocumentPreviewGoogle', 'aurorum-document-preview.google', 'boolval')
        ->serializeToForum('aurorumDocumentPreviewOneDrive', 'aurorum-document-preview.onedrive', 'boolval')
        ->serializeToForum('aurorumDocumentPreviewSharePoint', 'aurorum-document-preview.sharepoint', 'boolval')
        ->serializeToForum('aurorumDocumentPreviewNextcloudHosts', 'aurorum-document-preview.nextcloud_hosts'),
];
