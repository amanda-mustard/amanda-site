// Amanda Mustard Illustration: portfolio grid, filters, lightbox, books shelf, contact form.
(function () {
  const CATS = ['All', 'Editorial', 'Books', 'People', 'Animals', 'Lettering', 'Landscapes', 'Interiors', 'Pattern', 'Murals'];
  const FEATURED = 12; // how many pieces "All" shows before "Show all"

  const chipsEl = document.querySelector('.chips');
  const gridEl = document.querySelector('.grid');
  const moreBtn = document.querySelector('.show-all');
  const lb = document.querySelector('.lightbox');
  const lbImg = lb.querySelector('.lb-img');
  const lbMeta = lb.querySelector('.lb-meta');

  let pieces = [], cat = 'All', showAll = false, shown = [], open = -1, lastFocus = null;

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function renderChips() {
    chipsEl.innerHTML = CATS.map((c) =>
      `<button class="gb chip" type="button" aria-pressed="${c === cat}" data-cat="${esc(c)}">${esc(c)}</button>`).join('');
  }

  function renderGrid() {
    const pool = cat === 'All' ? pieces : pieces.filter((p) => (p.categories || []).includes(cat));
    shown = cat === 'All' && !showAll ? pool.slice(0, FEATURED) : pool;
    gridEl.innerHTML = shown.map((p, i) =>
      `<button class="tile" type="button" data-i="${i}" aria-label="View larger: ${esc(p.alt)}">` +
      `<img src="${esc(p.image)}" alt="${esc(p.alt)}" loading="${i < 6 ? 'eager' : 'lazy'}" decoding="async"` +
      (p.width ? ` width="${p.width}" height="${p.height}"` : '') + `></button>`).join('');
    const hasMore = cat === 'All' && !showAll && pool.length > FEATURED;
    moreBtn.hidden = !hasMore;
    moreBtn.textContent = `Show all ${pool.length} pieces`;
  }

  chipsEl.addEventListener('click', (e) => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    cat = b.dataset.cat;
    renderChips(); renderGrid();
  });
  moreBtn.addEventListener('click', () => { showAll = true; renderGrid(); });

  // lightbox
  function show(i) {
    open = (i + shown.length) % shown.length;
    const p = shown[open];
    lbImg.src = p.image; lbImg.alt = p.alt;
    lbMeta.textContent = `${(p.categories || []).join(' / ')} · ${open + 1} of ${shown.length}`;
  }
  function openLb(i) {
    lastFocus = document.activeElement;
    show(i); lb.hidden = false; document.body.style.overflow = 'hidden';
    lb.querySelector('.lb-close').focus();
  }
  function closeLb() {
    lb.hidden = true; document.body.style.overflow = ''; open = -1;
    if (lastFocus) lastFocus.focus();
  }
  gridEl.addEventListener('click', (e) => {
    const t = e.target.closest('.tile');
    if (t) openLb(Number(t.dataset.i));
  });
  lb.querySelector('.lb-close').addEventListener('click', closeLb);
  lb.querySelector('.lb-backdrop').addEventListener('click', closeLb);
  lb.querySelector('.lb-prev').addEventListener('click', () => show(open - 1));
  lb.querySelector('.lb-next').addEventListener('click', () => show(open + 1));
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowLeft') show(open - 1);
    else if (e.key === 'ArrowRight') show(open + 1);
    else if (e.key === 'Tab') { // keep focus inside the viewer
      const f = [...lb.querySelectorAll('.lb-btn')];
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
  // swipe in the viewer on phones
  let x0 = null;
  lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) show(open + (dx < 0 ? 1 : -1));
  });

  // books
  function renderBooks(books) {
    const shelf = document.querySelector('.shelf');
    shelf.insertAdjacentHTML('beforeend', books.map((b) =>
      `<a class="bk" href="${esc(b.link)}" target="_blank" rel="noopener">` +
      `<span class="bk-stand"><img class="bk-cover" src="${esc(b.cover)}" alt="${esc(b.cover_alt || 'Cover of ' + b.title)}" loading="lazy"></span>` +
      `<span class="bk-title">${esc(b.title)}</span>` +
      (b.description ? `<span class="bk-sub">${esc(b.description)}</span>` : '') +
      `<span class="bk-link">View book →</span></a>`).join(''));
  }

  renderChips();
  fetch('/content/portfolio.json').then((r) => r.json()).then((d) => { pieces = d.pieces || []; renderGrid(); });
  fetch('/content/books.json').then((r) => r.json()).then((d) => renderBooks(d.books || []));

  // contact form: send without leaving the page
  const form = document.querySelector('.cf');
  const status = form.querySelector('.form-status');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type=submit]');
    btn.disabled = true; status.textContent = 'Sending…';
    try {
      const res = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form) });
      const data = await res.json();
      if (data.success) { form.reset(); status.textContent = "Thanks! Your message is on its way. I'll get back to you soon."; }
      else status.textContent = 'Something went wrong. Please try again, or message me on Instagram.';
    } catch (err) {
      status.textContent = 'Something went wrong. Please try again, or message me on Instagram.';
    }
    btn.disabled = false;
  });

  document.querySelectorAll('.year').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
