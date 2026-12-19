/* White Horn Travels — renders content from data.js + media.js and wires up interactions */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const D = window.SITE, M = window.MEDIA || { sets: {}, videos: [] };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const money = p => p ? '$' + p.toLocaleString('en-US') : 'On request';
  const diffLabel = { easy: 'Easy', moderate: 'Moderate', hard: 'Hard', 'very-hard': 'Very hard' };
  const catLabel = { trek: 'Trek', sightseeing: 'Scenic tour', culture: 'Cultural tour', climb: 'Climbing', yak: 'Yak safari', wildlife: 'Wildlife photography', seasonal: 'Seasonal', extra: 'Tour', vol: 'Nature volunteer trip' };

  /* ---------- media helpers ---------- */
  const setList = sets => (Array.isArray(sets) ? sets : String(sets || '').split(',')).map(s => s.trim()).filter(Boolean);
  // interleave sets so a slideshow mixes places instead of showing one set, then the next
  const interleave = sets => {
    const lists = setList(sets).map(s => (M.sets[s] || []).slice());
    const out = []; let added = true;
    while (added) { added = false; lists.forEach(l => { const p = l.shift(); if (p) { if (!out.includes(p)) out.push(p); added = true; } }); }
    return out.length ? out : (M.sets.fallback || ['assets/img/k2-face.jpg']);
  };
  const slidesHTML = (sets, max = 5) => `<div class="slides" data-list="${interleave(sets).slice(0, max).join('|')}"></div>`;

  /* ---------- slideshow: crossfade every few seconds, only while visible ---------- */
  const shows = new Map();
  const sio = new IntersectionObserver(es => es.forEach(en => {
    const s = shows.get(en.target); if (!s) return;
    s.vis = en.isIntersecting;
    if (s.vis && s.n > 1 && !reduce && !s.t) {
      const im = $$('img', s.el)[1]; if (im && im.dataset.src) { im.src = im.dataset.src; im.removeAttribute('data-src'); }
      s.t = setInterval(() => !document.hidden && step(s), s.ms);
    } else if (!s.vis && s.t) { clearInterval(s.t); s.t = 0; }
  }), { rootMargin: '100px' });
  function initSlides(root = document) {
    $$('.slides:not([data-ready])', root).forEach(el => {
      el.dataset.ready = 1;
      const list = el.dataset.list ? el.dataset.list.split('|') : interleave(el.dataset.sets || '').slice(0, 6);
      el.innerHTML = list.map((src, i) => `<img ${i === 0 ? `src="${src}" class="on"` : `data-src="${src}"`} alt="" loading="lazy" decoding="async">`).join('')
        + (list.length > 1 ? `<span class="dots" aria-hidden="true">${list.map((_, i) => `<i${i ? '' : ' class="on"'}></i>`).join('')}</span>` : '');
      shows.set(el, { el, i: 0, n: list.length, ms: +el.dataset.interval || 2800 + Math.random() * 1400, t: 0, vis: false });
      sio.observe(el);
    });
  }
  const step = s => {
    const imgs = $$('img', s.el), dots = $$('.dots i', s.el);
    if (s.busy) return;
    const next = (s.i + 1) % s.n, img = imgs[next];
    const go = () => { s.busy = false; s.i = next; imgs.forEach((im, j) => im.classList.toggle('on', j === next)); dots.forEach((d, j) => d.classList.toggle('on', j === next)); };
    if (img.dataset.src) { s.busy = true; img.loading = 'eager'; img.src = img.dataset.src; img.removeAttribute('data-src'); (img.decode ? img.decode() : Promise.resolve()).then(go, go); } else go();
  };

  /* ---------- videos: pick a matching stock clip, load when near, play when visible ---------- */
  const findVideo = keys => {
    for (const k of keys.split('|')) { const v = (M.videos || []).find(v => v.file.split('/').pop() === k + '.mp4') || (M.videos || []).find(v => (v.file + ' ' + (v.tags || '')).toLowerCase().includes(k)); if (v) return v; }
    return null;
  };
  const vio = new IntersectionObserver(es => es.forEach(en => {
    const v = en.target;
    if (en.isIntersecting) { if (!v.getAttribute('src') && v.dataset.chosen) v.src = v.dataset.chosen; if (!reduce) v.play().catch(() => {}); }
    else v.pause();
  }), { rootMargin: '200px' });
  const heroPick = findVideo('hunza-autumn-kkh-aerial|hunza-altit-aerial');
  const heroV = $('.hero-bg');
  if (heroPick && heroV) { heroV.innerHTML = `<source src="${heroPick.file}" type="video/mp4">`; if (heroPick.poster) heroV.poster = heroPick.poster; heroV.load(); }

  /* ---------- data helpers ---------- */
  const ALL = [...D.packages, ...(D.extras || []), ...(D.volunteer || [])];
  const byId = id => ALL.find(t => t.id === id);
  const esc = s => String(s).replace(/"/g, '&quot;');
  const vtag = v => v ? `<video class="tile-video" data-video="${v}" muted loop playsinline preload="none" aria-hidden="true"></video>` : '';
  const pill = id => { const t = byId(id); return t ? `<button class="pk-pill" data-id="${t.id}">${t.name} · ${t.days}d <b>from ${money(t.price)}</b></button>` : ''; };

  /* ---------- cards ---------- */
  // a bookable package: whole card opens details; "Enquire" jumps to the form with the trip chosen
  const jcard = t => `
    <article class="jc" data-id="${t.id}" tabindex="0" aria-label="${esc(t.name)}, ${t.days} days, from ${money(t.price)}">
      <div class="jc-media">${slidesHTML(t.media, 4)}<div class="tags"><span class="chip">${t.days} days</span>${t.diff ? `<span class="chip dark">${diffLabel[t.diff]}</span>` : ''}</div>${t.vol ? '<span class="chip vol">Volunteer</span>' : ''}</div>
      <div class="jc-body">
        <h4>${t.name}</h4><p>${t.short}</p>
        <div class="jc-when">☀️ ${t.when}</div>
        <div class="jc-foot"><div class="price"><small>from</small>${money(t.price)}</div>
          <div class="jc-btns"><span class="lnk">Details</span><a href="#contact" class="btn-mini" data-enquire="${esc(t.name)}">Enquire</a></div></div>
      </div>
    </article>`;
  // an information card (culture, place, season): opens a short info sheet
  const icard = (kind, i, title, sub, media, video, extra = '') => `
    <article class="jc jc-info" data-info="${kind}:${i}" tabindex="0" aria-label="${esc(title)}">
      <div class="jc-media">${slidesHTML(media, 4)}${vtag(video)}</div>
      <div class="jc-body"><span class="kind">${{ culture: 'Culture', place: 'Place we visit', season: 'Season', custom: 'Your own project' }[kind]}</span><h4>${title}</h4><p>${sub}</p>${extra}
        <div class="jc-foot"><span class="lnk">Read more</span><a href="#contact" class="btn-mini" data-enquire="${esc(kind === 'custom' ? 'Research / documentary project' : title)}">Ask us</a></div></div>
    </article>`;

  const tabItems = key => {
    const P = c => D.packages.filter(t => t.cat === c);
    switch (key) {
      case 'sightseeing': return P('sightseeing').map(jcard).join('') + D.destinations.map((d, i) => icard('place', i, d.name, d.line, d.media, d.video)).join('');
      case 'culture': return D.culture.map((c, i) => icard('culture', i, c.title.replace(/ — .*/, ''), c.sub, c.media, c.video)).join('') + P('culture').map(jcard).join('');
      case 'yak': return P('yak').map(jcard).join('') + ['wakhi-culture-upper-hunza', 'wildlife-shimshal-pamir', 'shimshal-pass-trek'].map(byId).filter(Boolean).map(jcard).join('');
      case 'research': return (D.volunteer || []).map(jcard).join('') + icard('custom', 0, 'Research & documentary support', 'Glaciers, pastoral life, biodiversity or a film: tell us your project and we arrange access, guides and logistics.', ['shimshal-pass', 'baltoro-concordia', 'upper-hunza-wakhi']);
      case 'seasons': return D.seasons.map((s, i) => icard('season', i, `${s.icon} ${s.name.replace(/ — .*/, '')}`, s.months, s.media)).join('') + P('seasonal').map(jcard).join('');
      case 'extra': return (D.extras || []).map(jcard).join('');
      default: return P(key).map(jcard).join('');
    }
  };
  const minPrice = key => {
    const pool = { sightseeing: ['sightseeing'], seasons: ['seasonal'] }[key] || [key];
    const list = key === 'extra' ? D.extras : key === 'research' ? D.volunteer : D.packages.filter(t => pool.includes(t.cat));
    const ps = (list || []).map(t => t.price).filter(Boolean); return ps.length ? Math.min(...ps) : 0;
  };

  /* ---------- hero finder + explorer tabs ---------- */
  const TABS = D.tabs, tabsEl = $('#jxTabs'), panel = $('#jxPanel');
  $('#finder').innerHTML = TABS.filter(t => t.key !== 'seasons').map(t => `<a href="#j-${t.key}" class="fnd"><span class="ic">${t.icon}</span><b>${t.label}</b><small>${minPrice(t.key) ? 'from ' + money(minPrice(t.key)) : ''}</small></a>`).join('');
  tabsEl.innerHTML = TABS.map((t, i) => `<button role="tab" id="tab-${t.key}" data-tab="${t.key}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}"><span>${t.icon}</span>${t.label}</button>`).join('');
  const releaseShows = root => $$('.slides', root).forEach(el => { const s = shows.get(el); if (s) { clearInterval(s.t); shows.delete(el); sio.unobserve(el); } });
  const wireVideos = root => $$('video[data-video]', root).forEach(v => {
    if (v.classList.contains('tile-video') && matchMedia('(max-width:560px)').matches) return;
    const pick = findVideo(v.dataset.video); if (!pick) return;
    v.dataset.chosen = pick.file; if (pick.poster) v.poster = pick.poster;
    v.addEventListener('playing', () => v.classList.add('playing'));
    vio.observe(v);
  });
  let current = '';
  const showTab = (key, focus) => {
    const t = TABS.find(x => x.key === key) || TABS[0]; if (t.key === current) return; current = t.key;
    $$('button', tabsEl).forEach(b => { const on = b.dataset.tab === t.key; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; if (on) { tabsEl.scrollTo({ left: b.offsetLeft - (tabsEl.clientWidth - b.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' }); focus && b.focus({ preventScroll: true }); } });
    panel.setAttribute('aria-labelledby', 'tab-' + t.key);
    releaseShows(panel); $$('video', panel).forEach(v => vio.unobserve(v));
    panel.innerHTML = `
      <div class="jx-body">
        <aside class="jx-aside">
          ${slidesHTML(t.media, 4)}
          <div class="jx-text">
            <span class="jx-letter">${t.letter}</span><h3>${t.title}</h3><p>${t.text}</p>
            ${t.ticks ? `<ul class="ticks">${t.ticks.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
            ${t.chips ? `<div class="jx-chips">${t.chips.map(x => `<span>${x}</span>`).join('')}</div>` : ''}
            ${t.note ? `<p class="jx-note">${t.note}</p>` : ''}
            <div class="jx-cta"><a href="#contact" class="btn btn-lime" data-enquire-cat="${esc(t.label)}">Get a free quote <span class="arr">→</span></a><a class="btn-round" href="https://wa.me/${D.whatsapp}?text=${encodeURIComponent('Hello White Horn Travels, I am interested in: ' + t.label)}" target="_blank" rel="noopener" aria-label="Ask on WhatsApp">💬</a></div>
          </div>
        </aside>
        <div class="rail-wrap"><div class="rail jx-rail">${tabItems(t.key)}</div>
          <button class="rail-btn prev" aria-label="Scroll left">‹</button><button class="rail-btn next" aria-label="Scroll right">›</button></div>
      </div>`;
    const rail = $('.jx-rail', panel);
    $$('.rail-btn', panel).forEach(b => b.onclick = () => rail.scrollBy({ left: (b.classList.contains('prev') ? -1 : 1) * rail.clientWidth * .8, behavior: 'smooth' }));
    const upd = () => { $('.prev', panel).disabled = rail.scrollLeft < 8; $('.next', panel).disabled = rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8; };
    rail.addEventListener('scroll', upd, { passive: true }); requestAnimationFrame(upd);
    initSlides(panel); wireVideos(panel);
    if (!reduce) { panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap'); }
  };
  tabsEl.addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) showTab(b.dataset.tab); });
  tabsEl.addEventListener('keydown', e => {
    const i = TABS.findIndex(t => t.key === current), d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
    e.preventDefault(); showTab(TABS[(i + d + TABS.length) % TABS.length].key, true);
  });
  // any link to #j-<tab> (hero finder, nav, footer) opens that tab
  const toJourneys = (smooth = !reduce) => scrollTo({ top: $('#journeys').getBoundingClientRect().top + scrollY - (innerWidth > 860 ? 70 : 10), behavior: smooth ? 'smooth' : 'auto' });
  const goTab = key => { showTab(key); toJourneys(); };
  document.addEventListener('click', e => { const a = e.target.closest('a[href^="#j-"]'); if (a) { e.preventDefault(); goTab(a.getAttribute('href').slice(3)); history.replaceState(null, '', a.getAttribute('href')); } });
  showTab(location.hash.startsWith('#j-') ? location.hash.slice(3) : 'trek');
  if (location.hash.startsWith('#j-')) setTimeout(() => toJourneys(false), 50);

  /* ---------- about: own photos, segmented text, why ---------- */
  $('#ownSlides').dataset.list = D.gallery.map(g => `assets/img/${g.img}.jpg`).join('|');
  $('#why7').innerHTML = D.why.map(w => `<div class="w7"><span>${w.icon}</span><div><b>${w.t}</b><small>${w.d}</small></div></div>`).join('');
  $$('.seg').forEach(seg => seg.addEventListener('click', e => {
    const b = e.target.closest('[data-seg]'); if (!b) return;
    const box = seg.nextElementSibling;
    $$('button', seg).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-selected', x === b); });
    $$('.seg-pane', box).forEach(p => p.classList.toggle('on', p.dataset.pane === b.dataset.seg));
  }));

  /* ---------- FAQ / info / form select ---------- */
  $('#infoCards').innerHTML = D.info.map(s => `<div class="info-row"><span>${s.icon}</span><div><b>${s.t}</b><p>${s.d}</p></div></div>`).join('');
  $('#faq').innerHTML = D.faq.map((f, i) => `<details${i === 0 ? ' open' : ''}><summary>${f.q}</summary><p>${f.a}</p></details>`).join('');
  const groups = [['Trekking', 'trek'], ['Sightseeing', 'sightseeing'], ['Culture & heritage', 'culture'], ['Climbing', 'climb'], ['Yak safari', 'yak'], ['Wildlife photography', 'wildlife'], ['Seasonal', 'seasonal']];
  $('#tripSelect').insertAdjacentHTML('beforeend', groups.map(([l, c]) => `<optgroup label="${l}">${D.packages.filter(t => t.cat === c).map(t => `<option>${t.name}</option>`).join('')}</optgroup>`).join('')
    + `<optgroup label="More journeys">${(D.extras || []).map(t => `<option>${t.name}</option>`).join('')}</optgroup><optgroup label="Nature volunteer trips">${(D.volunteer || []).map(t => `<option>${t.name}</option>`).join('')}</optgroup><option>Research / documentary project</option><option>A custom trip</option>`);

  initSlides();
  wireVideos(document);

  /* ---------- modal ---------- */
  const modal = $('#modal'), box = $('#modalBox');
  let lastFocus;
  const open = id => {
    const t = byId(id); if (!t) return;
    lastFocus = document.activeElement;
    box.innerHTML = `
      <div class="modal-hero">${slidesHTML(t.media, 6)}
        <div class="t"><span class="chip">${catLabel[t.vol ? 'vol' : t.cat] || 'Journey'}</span><h3 id="mTitle" style="margin-top:10px">${t.name}</h3></div></div>
      <button class="modal-close" aria-label="Close">×</button>
      <div class="modal-body">
        <p class="lead" style="margin-bottom:22px">${t.pitch || t.short}</p>
        <div class="kv">
          <div><small>Length</small><b>${t.days} days</b></div>
          <div><small>Best time</small><b>${t.when}</b></div>
          <div><small>Difficulty</small><b>${diffLabel[t.diff] || '—'}</b></div>
          <div><small>${t.alt ? 'Highest point' : 'Group'}</small><b>${t.alt || ('Up to ' + (t.group || 12))}</b></div>
        </div>
        ${t.places && t.places.length ? `<div class="places-chips">${t.places.map(p => `<span>📍 ${p}</span>`).join('')}</div>` : ''}
        ${t.diffNote ? `<p class="muted" style="font-size:.9rem;margin-bottom:18px">🥾 ${t.diffNote}</p>` : ''}
        <h4>${t.vol ? 'What you’ll actually do' : 'Day by day'}</h4>
        <ul class="itin">${(t.itin || []).map((d, i) => `<li style="--i:${i}">${d.replace(/^([^:]+):/, '<b>$1:</b>')}</li>`).join('')}</ul>
        ${t.data ? `<div class="data-note" style="margin:0 0 24px;padding:22px 24px"><div class="big" style="font-size:1.6rem">Your records</div><p>${t.data}</p></div>` : ''}
        <div class="incl">
          <div class="yes"><h4>Included</h4><ul>${(t.incl || D.defaults.incl).map(x => `<li>${x}</li>`).join('')}</ul></div>
          <div class="no"><h4>Not included</h4><ul>${(t.excl || D.defaults.excl).map(x => `<li>${x}</li>`).join('')}</ul></div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;margin-top:28px;padding-top:22px;border-top:1px solid var(--line)">
          <div class="price" style="font-size:1.5rem;font-weight:800">from ${money(t.price)} <small style="font-size:.8rem;color:var(--mute);font-weight:500">per person · ${t.priceNote || 'indicative, 2+ people sharing'}</small></div>
          <div style="display:flex;gap:10px;flex-wrap:wrap"><a href="https://wa.me/${D.whatsapp}?text=${encodeURIComponent('Hello White Horn Travels, I am interested in: ' + t.name)}" target="_blank" rel="noopener" class="btn btn-wa">💬 WhatsApp</a><a href="#contact" class="btn btn-lime" data-enquire="${t.name}">Enquire <span class="arr">→</span></a></div>
        </div>
        <p class="note">Prices are a guide and change with group size, season and hotel choice. Write to us for an exact quote.</p>
      </div>`;
    show();
  };
  const show = () => { initSlides(box); wireVideos(box); modal.classList.add('open'); document.body.style.overflow = 'hidden'; $('.modal-close', box).focus(); };
  // short info sheet for a culture, a place, a season or a custom project, always ending in a way to book
  const openInfo = ref => {
    const [kind, i] = ref.split(':'), x = { culture: D.culture, place: D.destinations, season: D.seasons }[kind]?.[+i];
    lastFocus = document.activeElement;
    const title = kind === 'custom' ? 'Research & documentary support' : x.title || x.name;
    const pk = kind === 'custom' ? [] : x.pk || (kind === 'place' ? D.packages.filter(t => (t.places || []).join(' ').toLowerCase().includes(x.name.split(' ')[0].toLowerCase())).map(t => t.id) : []);
    box.innerHTML = `
      <div class="modal-hero">${slidesHTML(kind === 'custom' ? ['shimshal-pass', 'baltoro-concordia', 'upper-hunza-wakhi'] : x.media, 6)}
        <div class="t"><span class="chip">${{ culture: 'Culture & heritage', place: 'Place we visit', season: x?.months, custom: 'Research & exploration' }[kind]}</span><h3 id="mTitle" style="margin-top:10px">${title}</h3></div></div>
      <button class="modal-close" aria-label="Close">×</button>
      <div class="modal-body">
        ${kind === 'custom' ? `<p class="lead">We support researchers, students, photographers, documentary filmmakers and explorers. Our local knowledge and connections open the way to remote communities and landscapes. Specialist support and permits depend on each project.</p>
          <div class="jx-chips light">${D.tabs.find(t => t.key === 'research').chips.map(c => `<span>${c}</span>`).join('')}<span>🧭 Remote exploration</span></div>`
        : `<p class="lead" style="margin-bottom:18px">${x.text || x.line}</p>
          ${x.sub ? `<p class="muted" style="margin-bottom:18px">${x.sub}</p>` : ''}
          ${x.places ? `<div class="places-chips">${x.places.map(p => `<span>📍 ${p}</span>`).join('')}</div>` : ''}
          ${x.exp ? `<h4>What you'll experience</h4><ul class="ticks two" style="margin-bottom:20px">${x.exp.map(e => `<li>${e}</li>`).join('')}</ul>` : ''}
          ${x.special ? `<p class="special">${x.special}</p>` : ''}`}
        ${pk.length ? `<h4 style="margin-top:22px">Journeys that include this</h4><div class="pk-inline">${pk.map(pill).join('')}</div>` : ''}
        <div class="m-actions"><a href="https://wa.me/${D.whatsapp}?text=${encodeURIComponent('Hello White Horn Travels, I am interested in: ' + title)}" target="_blank" rel="noopener" class="btn btn-wa">💬 WhatsApp</a><a href="#contact" class="btn btn-lime" data-enquire="${esc(kind === 'custom' ? 'Research / documentary project' : title)}">Ask us about this <span class="arr">→</span></a></div>
      </div>`;
    show();
  };
  const close = () => {
    if (!modal.classList.contains('open') || modal.classList.contains('closing')) return;
    const done = () => {
      modal.classList.remove('open', 'closing'); box.style.transform = ''; document.body.style.overflow = '';
      releaseShows(box); $$('video', box).forEach(v => vio.unobserve(v));
      lastFocus && lastFocus.focus();
    };
    if (reduce) return done();
    modal.classList.add('closing'); setTimeout(done, 240);
  };
  let dragY = null, dy = 0;
  box.addEventListener('pointerdown', e => { if (innerWidth > 860 || !e.target.closest('.modal-hero') || e.target.closest('.modal-close')) return; dragY = e.clientY; dy = 0; box.classList.add('dragging'); box.setPointerCapture(e.pointerId); });
  box.addEventListener('pointermove', e => { if (dragY === null) return; dy = Math.max(0, e.clientY - dragY); box.style.transform = `translateY(${dy}px)`; });
  const endDrag = () => { if (dragY === null) return; dragY = null; box.classList.remove('dragging'); if (dy > 110) close(); else { box.style.transition = 'transform .35s cubic-bezier(.23,1,.32,1)'; box.style.transform = ''; setTimeout(() => box.style.transition = '', 360); } };
  box.addEventListener('pointerup', endDrag); box.addEventListener('pointercancel', endDrag);
  // "Enquire": pick the trip in the form, glide to it and put the cursor in the first field
  const form = $('#enqForm'), sel = $('#tripSelect');
  const enquire = (trip, cat) => {
    if (trip) { if (![...sel.options].some(o => o.value === trip)) sel.add(new Option(trip, trip)); sel.value = trip; }
    else if (cat) { sel.value = ''; if (!form.msg.value) form.msg.value = `I'm interested in: ${cat}. `; }
    $('#contact').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
    setTimeout(() => form.name.focus({ preventScroll: true }), reduce ? 0 : 600);
  };
  document.addEventListener('click', e => {
    const enq = e.target.closest('[data-enquire],[data-enquire-cat]');
    if (enq) { e.preventDefault(); close(); enquire(enq.dataset.enquire, enq.dataset.enquireCat); return; }
    if (e.target.closest('.modal-close') || e.target === modal) { close(); return; }
    const c = e.target.closest('[data-id]'); if (c) { e.preventDefault(); open(c.dataset.id); return; }
    const inf = e.target.closest('[data-info]'); if (inf) { e.preventDefault(); openInfo(inf.dataset.info); }
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal.classList.contains('open')) close();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.jc')) { e.preventDefault(); e.target.dataset.id ? open(e.target.dataset.id) : openInfo(e.target.dataset.info); }
  });

  /* ---------- nav + sticky CTA + reveal safety net ---------- */
  const nav = $('#nav'), mb = $('#menuBtn'), links = $('#navLinks'), mCta = $('#mCta'), contact = $('#contact'), fab = $('#waFab');
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('scrolled', y > 40);
    if (!links.classList.contains('open')) nav.classList.toggle('away', y > 500 && y > lastY + 4 ? true : y < lastY - 4 ? false : nav.classList.contains('away'));
    lastY = y;
    const c = contact.getBoundingClientRect();
    const want = y > innerHeight * .6 && !(c.top < innerHeight * .7 && c.bottom > 0) && !links.classList.contains('open');
    mCta.classList.toggle('show', want); fab.classList.toggle('show', want);
    if (!onScroll.t) onScroll.t = setTimeout(() => { onScroll.t = 0; $$('.rv:not(.in)').forEach(e => { if (e.getBoundingClientRect().top < innerHeight - 40) e.classList.add('in'); }); }, 250);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  mb.onclick = () => { const o = links.classList.toggle('open'); mb.setAttribute('aria-expanded', o); mb.textContent = o ? '×' : '☰'; };
  links.addEventListener('click', e => { if (e.target.tagName === 'A') { links.classList.remove('open'); mb.textContent = '☰'; mb.setAttribute('aria-expanded', false); } });

  /* ---------- form: opens the visitor's email app ---------- */
  $('#enqForm').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, msg = $('#formMsg');
    msg.classList.remove('ok');
    if (!f.name.value.trim() || !f.email.checkValidity() || !f.email.value) {
      msg.textContent = 'Please add your name and a valid email.';
      const bad = !f.name.value.trim() ? f.name : f.email;
      bad.classList.remove('shake'); void bad.offsetWidth; bad.classList.add('shake'); bad.focus();
      return;
    }
    const body = `Name: ${f.name.value}\nEmail: ${f.email.value}\nWhatsApp: ${f.phone.value}\nJourney: ${f.trip.value || 'Not sure yet'}\nWhen: ${f.month.value}\nTravellers: ${f.people.value}\n\n${f.msg.value}`;
    location.href = `mailto:${D.contactEmail}?subject=${encodeURIComponent('Journey enquiry: ' + (f.trip.value || 'General'))}&body=${encodeURIComponent(body)}`;
    msg.textContent = 'Thank you! Your email app should open with your message ready to send.'; msg.classList.add('ok');
  });

  /* ---------- reveal on scroll (staggered; swipe rows reveal together) ---------- */
  const io = new IntersectionObserver(es => es.filter(en => en.isIntersecting).forEach((en, i) => {
    en.target.style.setProperty('--d', Math.min(i, 6) * 70 + 'ms');
    en.target.classList.add('in'); io.unobserve(en.target);
    const row = en.target.parentElement;
    if (row && getComputedStyle(row).overflowX === 'auto') [...row.children].filter(c => c.classList.contains('rv') && !c.classList.contains('in')).forEach((c, j) => { c.style.setProperty('--d', (j + 1) * 70 + 'ms'); c.classList.add('in'); io.unobserve(c); });
  }), { threshold: .12, rootMargin: '0px 0px -40px' });
  $$('.rv').forEach(e => io.observe(e));

  /* ---------- count-up numbers ---------- */
  const cio = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; cio.unobserve(en.target);
    const el = en.target, txt = el.textContent, m = txt.match(/[\d,]+/); if (!m || reduce) return;
    const end = +m[0].replace(/,/g, ''), pre = txt.slice(0, m.index), suf = txt.slice(m.index + m[0].length), t0 = performance.now(), dur = 1400;
    const tick = now => { const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 4); el.textContent = pre + Math.round(end * e).toLocaleString('en-US') + suf; if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .6 });
  $$('.hero-facts strong, .ab-stats strong').forEach(c => cio.observe(c));

  /* ---------- FAQ ---------- */
  $$('.faq details').forEach(d => d.addEventListener('toggle', () => { if (d.open && !reduce) { d.classList.remove('opening'); void d.offsetWidth; d.classList.add('opening'); } }));

  /* ---------- hero video: pause offscreen ---------- */
  const hv = $$('.hero video');
  if (reduce) hv.forEach(v => { v.removeAttribute('autoplay'); v.pause(); });
  else new IntersectionObserver(([en]) => hv.forEach(v => en.isIntersecting ? v.play().catch(() => {}) : v.pause())).observe($('.hero'));
})();
