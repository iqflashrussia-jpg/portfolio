(() => {
  'use strict';
  const paths = new Set(Array.from(document.querySelectorAll('a[data-type="iframe"][data-width="100%"][data-height="100%"]'), a => new URL(a.dataset.src || a.href, document.baseURI).pathname));
  const outer = document.createElement('style');
  outer.textContent = '.portfolio-fullscreen-transparent, .portfolio-fullscreen-transparent iframe { background: transparent !important; background-color: transparent !important; }';
  document.head.appendChild(outer);
  function update(frame) {
    if (!(frame instanceof HTMLIFrameElement)) return;
    let url;
    try { url = new URL(frame.getAttribute('data-banner-src') || frame.getAttribute('src') || 'about:blank', document.baseURI); } catch (_) { return; }
    const active = url.origin === location.origin && paths.has(url.pathname);
    const content = frame.closest('.fancybox__content');
    frame.classList.toggle('portfolio-fullscreen-transparent', active);
    if (content) content.classList.toggle('portfolio-fullscreen-transparent', active);
    if (!active) return;
    try {
      const doc = frame.contentDocument;
      if (!doc || !doc.head || !frame.hasAttribute('data-banner-src') && doc.location.pathname !== url.pathname) return;
      if (doc.getElementById('portfolio-fullscreen-transparent-style')) return;
      const style = doc.createElement('style');
      style.id = 'portfolio-fullscreen-transparent-style';
      style.textContent = 'html, body, canvas, #animation_container, #dom_overlay_container { background-color: transparent !important; }';
      doc.head.appendChild(style);
    } catch (error) { console.warn('Fullscreen transparency:', error); }
  }
  document.addEventListener('load', event => update(event.target), true);
  new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'attributes') update(record.target);
      for (const node of record.addedNodes) {
        if (node.nodeType !== 1) continue;
        update(node);
        node.querySelectorAll('iframe').forEach(update);
      }
    }
  }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['src', 'data-banner-src'] });
  document.querySelectorAll('iframe').forEach(update);
})();
