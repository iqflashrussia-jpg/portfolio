/* Optional portfolio sliding mosaic. Remove the script tag to disable. */
(() => {
  'use strict';
  const init = () => {
    const grid = document.querySelector('.portfolio_container');
    if (!grid || !window.ResizeObserver || !Element.prototype.animate) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const tiles = [...grid.children].filter(a => a.matches('a') && a.querySelector('.thumbnails, .portfolio_shape_container, .portfolio_shape_container_dark'));
    if (tiles.length < 3) return;
    const face = a => a.querySelector('.thumbnails, .portfolio_shape_container, .portfolio_shape_container_dark');
    const holes = [];
    let slots = [], occupants = [], timer, active, lastTile, signature = '';
    let hovering = false, visible = true, keyboard = false;
    let pointer = null;
    let remaining = 0, chainHole = null;
    const chainTiles = new Set();
    const original = tiles.map(a => a.style.transform);
    const originalJustify = grid.style.justifyContent;
    function stop() { clearTimeout(timer); if (active) { active.cancel(); active = null; } }
    function reset() {
      stop();
      tiles.forEach((a,i) => a.style.transform = original[i]);
      holes.splice(0).forEach(h => h.remove());
      slots = []; occupants = []; lastTile = null;
      remaining = 0; chainHole = null; chainTiles.clear();
      grid.style.justifyContent = reduced.matches ? originalJustify : 'flex-start';
      if (reduced.matches) return;
      // Invisible flex items match the exact box of an existing logo.
      const sample = tiles.find(a => face(a).matches('.thumbnails'));
      if (!sample) return;
      function addHole(before) {
        const h = document.createElement('span');
        h.setAttribute('aria-hidden','true');
        h.style.visibility = 'hidden';
        const f = document.createElement('span');
        f.className = 'thumbnails';
        f.style.display = 'inline-block';
        h.append(f);
        grid.insertBefore(h, before);
        holes.push(h);
      }
      for (const fraction of [.34,.68]) addHole(tiles[Math.floor(tiles.length*fraction)]);
      const getItems = () => [...grid.children].filter(a => tiles.includes(a) || holes.includes(a));
      const rect = a => (holes.includes(a) ? a.firstElementChild : face(a)).getBoundingClientRect();
      // Count columns by horizontal wrap, not by face Y: inline images
      // and decorative flex faces can have slightly different baselines.
      let items = getItems();
      const wrap = items.findIndex((item, i) => i > 0 &&
        rect(item).left <= rect(items[i-1]).left + 1);
      const columns = wrap < 0 ? items.length : wrap;
      if (columns > 0 && wrap >= 0) {
        const total = Math.ceil(items.length / columns) * columns;
        const rows = total / columns;
        const count = total - tiles.length;
        // Spread holes across the middle, edges and bottom, keeping the
        // first row and bottom-right tile occupied where space permits.
        const candidates = [];
        const offer = (r,c) => {
          const i = r*columns+c;
          if (r >= 1 && r < rows && c >= 0 && c < columns &&
              i !== total-1 && !candidates.includes(i)) candidates.push(i);
        };
        offer(rows-1, Math.floor(columns/2));
        offer(Math.max(1,Math.floor(rows/3)), Math.floor(columns/3));
        offer(Math.max(1,Math.floor(rows*2/3)), columns-1);
        offer(Math.max(1,rows-2), 0);
        offer(rows-1, Math.floor(columns/4));
        offer(rows-1, Math.floor(columns*3/4));
        for (let r=1;r<rows;r++) {
          for (let c=0;c<columns;c++) offer(r,(c+r*3)%columns);
        }
        // Tiny grids may need a hole in the first row as well.
        for (let i=0;i<total-1;i++) if (!candidates.includes(i)) candidates.push(i);
        const empty = new Set(candidates.slice(0,count));
        holes.splice(0).forEach(h => h.remove());
        let tileIndex=0;
        for (let i=0;i<total;i++) {
          if (empty.has(i)) addHole(tiles[tileIndex] || null);
          else tileIndex++;
        }
        items = getItems();
      }
      slots = items.map(a => {
        const r = (holes.includes(a) ? a.firstElementChild : face(a)).getBoundingClientRect();
        return {x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height};
      });
      occupants = items.map(a => holes.includes(a) ? null : a);
      tiles.forEach(a => a._shuffleHome = slots[items.indexOf(a)]);
      schedule(3000);
    }
    function paused() {
      const r = grid.getBoundingClientRect();
      const over = pointer && pointer.x >= r.left && pointer.x < r.right && pointer.y >= r.top && pointer.y < r.bottom;
      return (pointer ? over : hovering) || !visible || document.hidden || reduced.matches || (keyboard && grid.contains(document.activeElement)) || !!document.querySelector('.fancybox__container');
    }
    function schedule(ms) { clearTimeout(timer); timer = setTimeout(move,ms); }
    function move() {
      if (paused() || !slots.length) { remaining=0; chainHole=null; chainTiles.clear(); schedule(800); return; }
      if (!remaining) { remaining=2+Math.floor(Math.random()*4); chainHole=null; chainTiles.clear(); }
      const choices = [];
      occupants.forEach((a,i) => {
        if (a || (chainHole !== null && i !== chainHole)) return;
        occupants.forEach((tile,j) => {
          if (!tile || chainTiles.has(tile)) return;
          const p=slots[i], q=slots[j], dx=Math.abs(p.x-q.x), dy=Math.abs(p.y-q.y);
          const horizontal = dy<1.5 && dx>=q.w-1 && dx<=q.w+9;
          const vertical = dx<1.5 && dy>=q.h-1 && dy<=q.h+12;
          if (horizontal || vertical) choices.push({i,j,tile});
        });
      });
      const fresh = choices.filter(c => c.tile !== lastTile);
      let pool = fresh.length ? fresh : choices;
      // Occasionally start a cascade in the bottom row when a hole reaches it.
      if (chainHole === null && Math.random()<.4 && pool.length) {
        const bottom = Math.max(...slots.map(s=>s.y));
        const lower = pool.filter(c=>Math.abs(slots[c.i].y-bottom)<2 || Math.abs(slots[c.j].y-bottom)<2);
        if (lower.length) pool=lower;
      }
      if (!pool.length) { remaining=0; chainHole=null; chainTiles.clear(); schedule(1500); return; }
      const {i,j,tile} = pool[Math.floor(Math.random()*pool.length)];
      const home=tile._shuffleHome;
      const transform = s => `translate(${s.x-home.x}px, ${s.y-home.y}px)`;
      const animation = tile.animate([{transform:transform(slots[j])},{transform:transform(slots[i])}], {duration:650,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
      active = animation;
      animation.onfinish = () => {
        if (active !== animation) return;
        tile.style.transform = transform(slots[i]);
        animation.cancel(); active=null;
        occupants[i]=tile; occupants[j]=null; lastTile=tile;
        chainTiles.add(tile); chainHole=j; remaining--;
        schedule(remaining ? 60 : 1000+Math.random()*1800);
      };
    }
    document.addEventListener('pointerdown', () => { keyboard=false; }, true);
    document.addEventListener('keydown', e => { if(e.key==='Tab' || e.key.startsWith('Arrow')) keyboard=true; }, true);
    document.addEventListener('pointermove', e => {
      if(e.pointerType==='mouse') pointer={x:e.clientX,y:e.clientY};
    }, {capture:true, passive:true});
    document.documentElement.addEventListener('pointerleave', () => { pointer=null; hovering=false; });
    grid.addEventListener('pointerenter', e => { if(e.pointerType==='mouse') hovering=true; });
    grid.addEventListener('pointerleave', () => { hovering=false; });
    const check = () => {
      const s = `${grid.clientWidth}:${face(tiles[0]).offsetWidth}:${face(tiles[0]).offsetHeight}`;
      if(s!==signature) { signature=s; reset(); }
    };
    const observer = new ResizeObserver(check);
    observer.observe(grid); observer.observe(face(tiles[0]));
    window.addEventListener('resize',check);
    reduced.addEventListener('change',reset);
    if ('IntersectionObserver' in window) new IntersectionObserver(([entry]) => {visible=entry.isIntersecting;}).observe(grid);
    check();
  };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true}); else init();
})();
