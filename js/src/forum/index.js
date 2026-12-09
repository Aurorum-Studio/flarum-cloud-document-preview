import app from 'flarum/forum/app';
import Modal from 'flarum/common/components/Modal';
import extractText from 'flarum/common/utils/extractText';
import { documentPreview } from './providers';

const messageBodies = '.CommentPost:not(.editing) .Post-body, .CedarSoup-messageBody';
const t = (key, params) => app.translator.trans('aurorum-document-preview.forum.' + key, params);

class DocumentPreviewModal extends Modal {
  className() { return 'AurorumDocumentPreview-modal Modal--large'; }
  title() { return this.attrs.title; }

  onremove(vnode) {
    super.onremove(vnode);
    this.attrs.trigger?.focus({ preventScroll: true });
  }

  content() {
    const { file, title } = this.attrs;
    return <div className="AurorumDocumentPreview-reader">
      <div className="AurorumDocumentPreview-toolbar">
        <span>{file.host}</span>
        <a className="Button" href={file.original} target="_blank" rel="noopener noreferrer">{t('open_original')}</a>
      </div>
      <iframe src={file.preview} sandbox={file.sandbox} referrerpolicy="no-referrer" title={title} />
    </div>;
  }
}

function aloneOnLine(link, direction) {
  let sibling = link[direction];
  while (sibling && sibling.nodeName !== 'BR') {
    if (sibling.nodeType !== Node.TEXT_NODE || sibling.textContent.trim()) return false;
    sibling = sibling[direction];
  }
  return true;
}

function makeCard(link, file) {
  const label = link.textContent.trim();
  const title = !label || /^(?:https?:\/\/|www\.)/i.test(label) ? file.provider : label;
  const card = document.createElement('span');
  card.className = 'AurorumDocumentPreview-card';

  const details = document.createElement('span');
  details.className = 'AurorumDocumentPreview-label';
  const name = document.createElement('strong');
  name.textContent = title;
  const source = document.createElement('small');
  source.textContent = file.host;
  details.append(name, source);

  const preview = document.createElement('button');
  preview.type = 'button';
  preview.className = 'Button';
  preview.textContent = extractText(t('preview'));
  preview.setAttribute('aria-label', extractText(t('preview_named', { document: title })));
  preview.addEventListener('click', () => app.modal.show(DocumentPreviewModal, { file, title, trigger: preview }));

  const original = document.createElement('a');
  original.className = 'Button';
  original.href = file.original;
  original.target = '_blank';
  original.rel = 'noopener noreferrer';
  original.textContent = extractText(t('open_original'));

  card.append(details, preview, original);
  return card;
}

function enhance(body, enabled) {
  for (const link of body.querySelectorAll(':scope > a[href], :scope > p > a[href]')) {
    if (link.classList.contains('AurorumDocumentPreview-source') || link.hasAttribute('download')) continue;
    if (!aloneOnLine(link, 'previousSibling') || !aloneOnLine(link, 'nextSibling')) continue;
    if (link.querySelector('img')) continue;
    const file = documentPreview(link.href, enabled, window.location.origin);
    if (!file) continue;

    link.classList.add('AurorumDocumentPreview-source');
    // Reuse the formatter's link as the source while the visible actions stay outside it.
    link.after(makeCard(link, file));
  }
}

function observeDocuments() {
  const enabled = {
    google: app.forum.attribute('aurorumDocumentPreviewGoogle'),
    onedrive: app.forum.attribute('aurorumDocumentPreviewOneDrive'),
    sharepoint: app.forum.attribute('aurorumDocumentPreviewSharePoint'),
    nextcloud: new Set(String(app.forum.attribute('aurorumDocumentPreviewNextcloudHosts') || '').toLowerCase()
      .split(/[\s,]+/).filter(Boolean)),
  };
  if (!enabled.google && !enabled.onedrive && !enabled.sharepoint && !enabled.nextcloud.size) return;

  const observer = new MutationObserver((mutations) => {
    const bodies = new Set();
    for (const mutation of mutations) {
      const parent = mutation.target.closest?.(messageBodies);
      if (parent) bodies.add(parent);
      for (const node of mutation.addedNodes) {
        if (node.nodeType !== Node.ELEMENT_NODE || node.classList.contains('AurorumDocumentPreview-card')) continue;
        if (node.matches(messageBodies)) bodies.add(node);
        node.querySelectorAll(messageBodies).forEach((body) => bodies.add(body));
      }
    }
    for (const body of bodies) {
      if (body.isConnected) enhance(body, enabled);
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });
  document.querySelectorAll(messageBodies).forEach((body) => enhance(body, enabled));
}

app.initializers.add('aurorum-document-preview', () => {
  app.beforeMount(observeDocuments);
});
