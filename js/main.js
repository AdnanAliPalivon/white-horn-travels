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

  /* ---------- package cards ---------- */
  const ALL = [...D.packages, ...(D.extras || []), ...(D.volunteer || [])];
  const byId = id => ALL.find(t => t.id === id);
  const tcard = t => `
    <button class="tcard" data-id="${t.id}" aria-label="${t.name}, ${t.days} days, from ${money(t.price)}">
      ${slidesHTML(t.media, 4)}
      <div class="tags"><span class="chip">${t.days} days</span><span class="chip dark">${diffLabel[t.diff] || ''}</span></div>
      <div class="body"><h4>${t.name}</h4><div class="more">${t.short}</div><div class="row"><span>${t.when}</span><b>from ${money(t.price)}</b></div></div>
    </button>`;
  $$('.pk-rail').forEach(el => {
    const cat = el.dataset.cat;
    el.innerHTML = (cat === 'extra' ? D.extras : D.packages.filter(t => t.cat === cat)).map(tcard).join('');
    ['prev', 'next'].forEach(dir => {
      const b = document.createElement('button');
      b.className = `rail-btn ${dir}`; b.setAttribute('aria-label', dir === 'prev' ? 'Scroll left' : 'Scroll right'); b.textContent = dir === 'prev' ? '‹' : '›';
      b.onclick = () => el.scrollBy({ left: (dir === 'prev' ? -1 : 1) * el.clientWidth * .8, behavior: 'smooth' });
      el.parentElement.appendChild(b);
    });
  });
  const lcard = t => `
    <article class="vcard rv">
      <div class="top">${slidesHTML(t.media, 4)}<span class="icon" aria-hidden="true">${t.icon || '🏔'}</span></div>
      <div class="content">
        <h4>${t.name}</h4><div class="sub">${t.where || (t.places || []).join(' · ')}</div><p>${t.short}</p>
        <div class="facts"><span>🗓 ${t.days} days</span><span>☀️ ${t.when}</span><span>🥾 ${diffLabel[t.diff] || ''}</span>${t.group ? `<span>👥 Up to ${t.group}</span>` : ''}</div>
        <div class="foot"><div class="price">from ${money(t.price)} <small>/ person</small></div>
          <button class="btn btn-dark" data-id="${t.id}" style="padding-left:16px;font-size:.82rem">Details <span class="arr" style="width:32px;height:32px">→</span></button></div>
      </div>
    </article>`;
  $('#wildTrips').innerHTML = D.packages.filter(t => t.cat === 'wildlife').map(lcard).join('');
  $('#vtrips').innerHTML = (D.volunteer || []).map(lcard).join('');
  const pill = id => { const t = byId(id); return t ? `<button class="pk-pill" data-id="${t.id}">${t.name} · ${t.days}d <b>from ${money(t.price)}</b></button>` : ''; };
  $$('.pk-mini').forEach(el => el.innerHTML = D.packages.filter(t => t.cat === el.dataset.cat).map(t =>
    `<button class="pk-row" data-id="${t.id}"><span><b>${t.name}</b><small>${t.days} days · ${t.when} · ${diffLabel[t.diff] || ''}</small></span><span class="p">from ${money(t.price)}</span></button>`).join(''));

  const vtag = v => v ? `<video class="tile-video" data-video="${v}" muted loop playsinline preload="none" aria-hidden="true"></video>` : '';
  /* ---------- experiences / destinations / culture / seasons ---------- */
  $('#expGrid').innerHTML = D.experiences.map(e => `
    <a class="exp rv" href="${e.href}">${slidesHTML(e.media, 5)}<span class="go" aria-hidden="true">↗</span>
      <div class="t"><small>${e.letter}</small><h3>${e.title}</h3><p>${e.text}</p></div></a>`).join('');
  $('#destGrid').innerHTML = D.destinations.map(p => `
    <div class="dcard rv ${p.size || ''}">${slidesHTML(p.media, 4)}${vtag(p.video)}<div class="t"><b>${p.name}</b><span>${p.line}</span></div></div>`).join('');
  $('#cultureList').innerHTML = D.culture.map((c, i) => `
    <article class="cblock rv" id="${c.id}">
      <div class="cmedia">${slidesHTML(c.media, 6)}${vtag(c.video)}</div>
      <div class="cbody">
        <div class="num">0${i + 1}</div><h3>${c.title}</h3><div class="sub">${c.sub}</div><p>${c.text}</p>
        <div class="places-chips">${c.places.map(p => `<span>📍 ${p}</span>`).join('')}</div>
        ${c.exp ? `<ul class="ticks">${c.exp.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}
        ${c.special ? `<p class="special">${c.special}</p>` : ''}
        <div class="pk-inline">${(c.pk || []).map(pill).join('')}</div>
      </div>
    </article>`).join('');
  $('#seasonGrid').innerHTML = D.seasons.map(s => `
    <article class="scard rv">${slidesHTML(s.media, 4)}<div class="t"><small>${s.months}</small><h3>${s.icon} ${s.name}</h3><p>${s.text}</p>${(s.pk || []).map(pill).join('')}</div></article>`).join('');

  /* ---------- why / info / faq / gallery / form select ---------- */
  const why = D.why.map((w, i) => `<div class="why-item c${(i % 6) + 1} rv"><span class="ic">${w.icon}</span><div><h4>${w.t}</h4><p>${w.d}</p></div></div>`);
  const half = Math.ceil(why.length / 2);
  $('#why1').innerHTML = why.slice(0, half).join(''); $('#why2').innerHTML = why.slice(half).join('');
  $('#infoCards').innerHTML = D.info.map(s => `<div class="info-card"><h4>${s.icon} ${s.t}</h4><p>${s.d}</p></div>`).join('');
  $('#faq').insertAdjacentHTML('beforeend', D.faq.map((f, i) => `<details${i === 0 ? ' open' : ''}><summary>${f.q}</summary><p>${f.a}</p></details>`).join(''));
  $('#gallery').innerHTML = D.gallery.map(g => `<figure class="rv"><img src="assets/img/${g.img}.jpg" alt="${g.cap}" loading="lazy"><figcaption>${g.cap}</figcaption></figure>`).join('');
  const groups = [['Trekking', 'trek'], ['Sightseeing', 'sightseeing'], ['Culture & heritage', 'culture'], ['Climbing', 'climb'], ['Yak safari', 'yak'], ['Wildlife photography', 'wildlife'], ['Seasonal', 'seasonal']];
  $('#tripSelect').insertAdjacentHTML('beforeend', groups.map(([l, c]) => `<optgroup label="${l}">${D.packages.filter(t => t.cat === c).map(t => `<option>${t.name}</option>`).join('')}</optgroup>`).join('')
    + `<optgroup label="More journeys">${(D.extras || []).map(t => `<option>${t.name}</option>`).join('')}</optgroup><optgroup label="Nature volunteer trips">${(D.volunteer || []).map(t => `<option>${t.name}</option>`).join('')}</optgroup><option>Research / documentary project</option>`);

  initSlides();
  $$('video[data-video]').forEach(v => {
    if (v.classList.contains('tile-video') && matchMedia('(max-width:560px)').matches) return;
    const pick = findVideo(v.dataset.video); if (!pick) return;
    v.dataset.chosen = pick.file; if (pick.poster) v.poster = pick.poster;
    v.addEventListener('playing', () => v.classList.add('playing'));
    vio.observe(v);
  });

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
    initSlides(box);
    modal.classList.add('open'); document.body.style.overflow = 'hidden';
    $('.modal-close', box).focus();
  };
  const close = () => {
    if (!modal.classList.contains('open') || modal.classList.contains('closing')) return;
    const done = () => {
      modal.classList.remove('open', 'closing'); box.style.transform = ''; document.body.style.overflow = '';
      $$('.slides', box).forEach(el => { const s = shows.get(el); if (s) { clearInterval(s.t); shows.delete(el); sio.unobserve(el); } });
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
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-id]'); if (c) { e.preventDefault(); open(c.dataset.id); return; }
    if (e.target.closest('.modal-close') || e.target === modal) close();
    const enq = e.target.closest('[data-enquire]');
    if (enq) { close(); $('#tripSelect').value = enq.dataset.enquire; }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });

  /* ---------- nav + sticky CTA + reveal safety net ---------- */
  const nav = $('#nav'), mb = $('#menuBtn'), links = $('#navLinks'), mCta = $('#mCta'), contact = $('#contact');
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('scrolled', y > 40);
    if (!links.classList.contains('open')) nav.classList.toggle('away', y > 500 && y > lastY + 4 ? true : y < lastY - 4 ? false : nav.classList.contains('away'));
    lastY = y;
    const c = contact.getBoundingClientRect();
    mCta.classList.toggle('show', y > innerHeight * .8 && !(c.top < innerHeight && c.bottom > 0) && !links.classList.contains('open'));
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

  /* ---------- static images fade in ---------- */
  $$('.story-media img, .why-photo img, .gallery img').forEach(img => {
    img.classList.add('fade'); const on = () => img.classList.add('ld');
    img.complete && img.naturalWidth ? on() : img.addEventListener('load', on, { once: true });
    img.addEventListener('error', on, { once: true });
  });

  /* ---------- count-up numbers ---------- */
  const cio = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; cio.unobserve(en.target);
    const el = en.target, txt = el.textContent, m = txt.match(/[\d,]+/); if (!m || reduce) return;
    const end = +m[0].replace(/,/g, ''), pre = txt.slice(0, m.index), suf = txt.slice(m.index + m[0].length), t0 = performance.now(), dur = 1400;
    const tick = now => { const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 4); el.textContent = pre + Math.round(end * e).toLocaleString('en-US') + suf; if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .6 });
  $$('.hero-facts strong, .stat strong').forEach(c => cio.observe(c));

  /* ---------- FAQ ---------- */
  $$('.faq details').forEach(d => d.addEventListener('toggle', () => { if (d.open && !reduce) { d.classList.remove('opening'); void d.offsetWidth; d.classList.add('opening'); } }));

  /* ---------- hero video: pause offscreen ---------- */
  const hv = $$('.hero video');
  if (reduce) hv.forEach(v => { v.removeAttribute('autoplay'); v.pause(); });
  else new IntersectionObserver(([en]) => hv.forEach(v => en.isIntersecting ? v.play().catch(() => {}) : v.pause())).observe($('.hero'));
})();
