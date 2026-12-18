// DOM content loaded
document.addEventListener("DOMContentLoaded", function() {  

// portfolio

let portfolioShapeArr = gsap.utils.toArray(".portfolio_shape");

function getRandomInt(max) {
return Math.floor(Math.random() * (max + 1));
}

var randomShape = 0;
var shape = portfolioShapeArr[0];

let shapeRotation = gsap.timeline();

var getRandom = function() {
randomShape = getRandomInt(11);
shape = portfolioShapeArr[randomShape];
shapeRotation.to(shape, {rotation: '+=90', duration: 1, ease: 'power1.inOut', onComplete: () => getRandom()});
}

getRandom();


});

// SourceCraft: render local HTML5 banners as inline iframe documents.
(() => {
    const pending = new WeakMap();
    const root = new URL('portfolio/', document.baseURI);

    function loadBanner(frame) {
        if (!frame.matches('iframe.fancybox__iframe')) return;
        const src = frame.getAttribute('src');
        if (!src) return;
        const url = new URL(src, document.baseURI);
        if (url.origin !== root.origin || !url.pathname.startsWith(root.pathname)
            || !/\.html?$/i.test(url.pathname)) return;
        if (pending.get(frame) === url.href) return;
        pending.set(frame, url.href);
        fetch(url.href, { mode: 'same-origin' })
            .then(response => {
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                return response.text();
            })
            .then(html => {
                if (!frame.isConnected || frame.getAttribute('src') !== src) return;
                const base = document.createElement('base');
                base.href = new URL('.', url).href;
                const tag = base.outerHTML;
                const head = /<head\b[^>]*>/i;
                frame.srcdoc = head.test(html)
                    ? html.replace(head, match => match + tag)
                    : html.replace(/^(\s*<!doctype[^>]*>)/i, '$1') === html
                        ? tag + html
                        : html.replace(/^(\s*<!doctype[^>]*>)/i, '$1' + tag);
            })
            .catch(error => console.error('Banner loading failed:', url.href, error));
    }

    function scan(node) {
        if (node.nodeType !== 1) return;
        if (node.matches('iframe')) loadBanner(node);
        node.querySelectorAll('iframe.fancybox__iframe').forEach(loadBanner);
    }

    const observer = new MutationObserver(records => {
        for (const record of records) {
            if (record.type === 'attributes') loadBanner(record.target);
            else record.addedNodes.forEach(scan);
        }
    });
    observer.observe(document.documentElement, {
        childList: true, subtree: true, attributes: true, attributeFilter: ['src']
    });
    scan(document.documentElement);
})();
