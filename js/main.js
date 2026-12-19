/* Whitehorn Tours — renders content from data.js and wires up interactions */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const D = window.SITE;
  const img = n => `assets/img/${n}.jpg`;
  const money = t => t.price ? `$${t.price.toLocaleString()}` : '';
  const diffLabel = { easy: 'Easy', moderate: 'Moderate', hard: 'Hard', 'very-hard': 'Very hard' };

  /* ---------- tour cards (rails) ---------- */
  const tcard = t => `
    <button class="tcard" data-id="${t.id}" aria-label="${t.name}, ${t.days} days">
      <img src="${img(t.img)}" alt="" loading="lazy">
      <div class="tags"><span class="chip">${t.days} days</span><span class="chip dark">${diffLabel[t.diff]}</span></div>
      <div class="body">
        <h4>${t.name}</h4>
        <div class="more">${t.short}</div>
        <div class="row"><span>${t.when}</span><b>from ${money(t)}</b></div>
      </div>
    </button>`;
  const rail = (id, cat) => {
    const el = $(id); if (!el) return;
    el.innerHTML = D.tours.filter(t => t.cat === cat).map(tcard).join('');
    const wrap = el.parentElement;
    ['prev', 'next'].forEach(dir => {
      const b = document.createElement('button');
      b.className = `rail-btn ${dir}`; b.setAttribute('aria-label', dir === 'prev' ? 'Scroll left' : 'Scroll right');
      b.textContent = dir === 'prev' ? '‹' : '›';
      b.onclick = () => el.scrollBy({ left: (dir === 'prev' ? -1 : 1) * el.clientWidth * .8, behavior: 'smooth' });
      wrap.appendChild(b);
    });
  };
  rail('#railTours', 'tour'); rail('#railTreks', 'trek'); rail('#railSeason', 'season');

  /* ---------- list card (all trips + volunteer) ---------- */
  const lcard = (t, vol) => `
    <article class="vcard rv">
      <div class="top"><img src="${img(t.img)}" alt="" loading="lazy"><span class="icon" aria-hidden="true">${t.icon || '🏔'}</span></div>
      <div class="content">
        <h4>${t.name}</h4>
        <div class="sub">${t.where || t.route || ''}</div>
        <p>${t.short}</p>
        <div class="facts">
          <span>🗓 ${t.days} days</span><span>☀️ ${t.when}</span><span>🥾 ${diffLabel[t.diff]}</span>${t.group ? `<span>👥 Up to ${t.group}</span>` : ''}${t.alt ? `<span>⛰ ${t.alt}</span>` : ''}
        </div>
        <div class="foot">
          <div class="price">from ${money(t)} <small>/ person</small></div>
          <button class="btn btn-dark" data-id="${t.id}" style="padding-left:16px;font-size:.82rem">Details <span class="arr" style="width:32px;height:32px">→</span></button>
        </div>
      </div>
    </article>`;
  $('#vtrips').innerHTML = D.volunteer.map(t => lcard(t, true)).join('');
  const renderAll = f => {
    const wrap = $('#allTrips');
    if (wrap.children.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) { wrap.classList.add('swap'); setTimeout(() => { wrap.classList.remove('swap'); draw(f); }, 180); }
    else draw(f);
  };
  const draw = f => {
    const list = D.tours.filter(t => f === 'all' || t.cat === f || t.diff === f || (f === 'hard' && t.diff === 'very-hard'));
    $('#allTrips').innerHTML = list.map(t => lcard(t)).join('');
    $('#allTrips').scrollLeft = 0;
    observe(); fadeImgs($('#allTrips'));
  };
  $$('#tabs .tab').forEach(b => b.onclick = () => {
    $$('#tabs .tab').forEach(x => x.classList.toggle('on', x === b));
    renderAll(b.dataset.f);
  });
  $$('[data-filter]').forEach(a => a.addEventListener('click', () => {
    const tab = $(`#tabs .tab[data-f="${a.dataset.filter}"]`); tab && tab.click();
  }));

  /* ---------- places / why / seasons / info / faq / gallery ---------- */
  $('#destGrid').innerHTML = D.places.map((p, i) => `
    <div class="dcard rv ${p.size || ''}"><img src="${p.src || img(p.img)}" alt="${p.name}" loading="lazy">
      <div class="t"><b>${p.name}</b><span>${p.line}</span></div></div>`).join('');
  const why = D.why.map((w, i) => `<div class="why-item c${i + 1} rv"><span class="ic">${w.icon}</span><div><h4>${w.t}</h4><p>${w.d}</p></div></div>`);
  $('#why1').innerHTML = why.slice(0, 3).join(''); $('#why2').innerHTML = why.slice(3).join('');
  $('#seasons').innerHTML = D.seasons.map(s => `<div class="season rv"><div class="em">${s.icon}</div><h4>${s.name}</h4><small>${s.months}</small><p>${s.d}</p></div>`).join('');
  $('#infoCards').innerHTML = D.info.map(s => `<div class="info-card"><h4>${s.icon} ${s.t}</h4><p>${s.d}</p></div>`).join('');
  $('#faq').insertAdjacentHTML('beforeend', D.faq.map((f, i) => `<details${i === 0 ? ' open' : ''}><summary>${f.q}</summary><p>${f.a}</p></details>`).join(''));
  $('#gallery').innerHTML = D.gallery.map(g => `<figure class="rv"><img src="${img(g.img)}" alt="${g.cap}" loading="lazy"><figcaption>${g.cap}</figcaption></figure>`).join('');
  $('#tripSelect').insertAdjacentHTML('beforeend',
    `<optgroup label="Tours & treks">${D.tours.map(t => `<option>${t.name}</option>`).join('')}</optgroup>
     <optgroup label="Nature volunteer trips">${D.volunteer.map(t => `<option>${t.name}</option>`).join('')}</optgroup>`);

  /* ---------- modal ---------- */
  const modal = $('#modal'), box = $('#modalBox');
  let lastFocus;
  const find = id => D.tours.concat(D.volunteer).find(t => t.id === id);
  const open = id => {
    const t = find(id); if (!t) return;
    lastFocus = document.activeElement;
    box.innerHTML = `
      <div class="modal-hero"><img src="${img(t.img)}" alt="">
        <div class="t"><span class="chip">${t.vol ? 'Nature volunteer trip' : ({ tour: 'Tour', trek: 'Trek', season: 'Special trip' })[t.cat]}</span><h3 id="mTitle" style="margin-top:10px">${t.name}</h3></div></div>
      <button class="modal-close" aria-label="Close">×</button>
      <div class="modal-body">
        <p class="lead" style="margin-bottom:22px">${t.pitch || t.short}</p>
        <div class="kv">
          <div><small>Length</small><b>${t.days} days</b></div>
          <div><small>Best time</small><b>${t.when}</b></div>
          <div><small>Difficulty</small><b>${diffLabel[t.diff]}</b></div>
          <div><small>${t.alt ? 'Highest point' : 'Group'}</small><b>${t.alt || ('Up to ' + t.group)}</b></div>
        </div>
        ${t.diffNote ? `<p class="muted" style="font-size:.9rem;margin-bottom:18px">🥾 ${t.diffNote}</p>` : ''}
        <h4>${t.vol ? 'What you’ll actually do' : 'Day by day'}</h4>
        <ul class="itin">${t.itin.map(d => `<li>${d.replace(/^([^:]+):/, '<b>$1:</b>')}</li>`).join('')}</ul>
        ${t.data ? `<div class="data-note" style="margin:0 0 24px;padding:22px 24px"><div class="big" style="font-size:1.6rem">Your records</div><p>${t.data}</p></div>` : ''}
        <div class="incl">
          <div class="yes"><h4>Included</h4><ul>${(t.incl || D.defaults.incl).map(x => `<li>${x}</li>`).join('')}</ul></div>
          <div class="no"><h4>Not included</h4><ul>${(t.excl || D.defaults.excl).map(x => `<li>${x}</li>`).join('')}</ul></div>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:16px;margin-top:28px;padding-top:22px;border-top:1px solid var(--line)">
          <div class="price" style="font-size:1.5rem;font-weight:800">from ${money(t)} <small style="font-size:.8rem;color:var(--mute);font-weight:500">per person · ${t.priceNote || 'indicative, based on 2+ people sharing'}</small></div>
          <a href="#contact" class="btn btn-lime" data-enquire="${t.name}">Ask about this trip <span class="arr">→</span></a>
        </div>
        <p class="note">Prices are a guide only and change with group size, season and hotel choice. Write to us for an exact quote.</p>
      </div>`;
    $$('.itin li', box).forEach((li, i) => li.style.setProperty('--i', i));
    fadeImgs(box);
    modal.classList.add('open'); document.body.style.overflow = 'hidden';
    $('.modal-close', box).focus();
  };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const close = () => {
    if (!modal.classList.contains('open') || modal.classList.contains('closing')) return;
    const done = () => { modal.classList.remove('open', 'closing'); box.style.transform = ''; document.body.style.overflow = ''; lastFocus && lastFocus.focus(); };
    if (reduce) return done();
    modal.classList.add('closing'); setTimeout(done, 240);
  };
  /* drag the sheet down to close (phones) */
  let dragY = null, dy = 0;
  box.addEventListener('pointerdown', e => { if (innerWidth > 860 || !e.target.closest('.modal-hero') || e.target.closest('.modal-close')) return; dragY = e.clientY; dy = 0; box.classList.add('dragging'); box.setPointerCapture(e.pointerId); });
  box.addEventListener('pointermove', e => { if (dragY === null) return; dy = Math.max(0, e.clientY - dragY); box.style.transform = `translateY(${dy}px)`; });
  const endDrag = () => { if (dragY === null) return; dragY = null; box.classList.remove('dragging'); if (dy > 110) close(); else { box.style.transition = 'transform .35s cubic-bezier(.23,1,.32,1)'; box.style.transform = ''; setTimeout(() => box.style.transition = '', 360); } };
  box.addEventListener('pointerup', endDrag); box.addEventListener('pointercancel', endDrag);
  document.addEventListener('click', e => {
    const c = e.target.closest('[data-id]'); if (c) { open(c.dataset.id); return; }
    if (e.target.closest('.modal-close') || e.target === modal) close();
    const enq = e.target.closest('[data-enquire]');
    if (enq) { close(); $('#tripSelect').value = enq.dataset.enquire; }
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });

  /* ---------- nav ---------- */
  const nav = $('#nav');
  const mb = $('#menuBtn'), links = $('#navLinks');
  const mCta = $('#mCta'), contact = $('#contact');
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('scrolled', y > 40);
    /* hide the bar while reading down, bring it back on the way up */
    if (!links.classList.contains('open')) nav.classList.toggle('away', y > 500 && y > lastY + 4 ? true : y < lastY - 4 ? false : nav.classList.contains('away'));
    lastY = y;
    /* safety net: anything already on screen is shown, even if the observer was slow */
    if (!onScroll.t) onScroll.t = setTimeout(() => { onScroll.t = 0; $$('.rv:not(.in)').forEach(e => { if (e.getBoundingClientRect().top < innerHeight - 40) e.classList.add('in'); }); }, 250);
    const c = contact.getBoundingClientRect();
    mCta.classList.toggle('show', scrollY > innerHeight * .8 && !(c.top < innerHeight && c.bottom > 0) && !links.classList.contains('open'));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  mb.onclick = () => { const o = links.classList.toggle('open'); mb.setAttribute('aria-expanded', o); mb.textContent = o ? '×' : '☰'; };
  links.addEventListener('click', e => { if (e.target.tagName === 'A') { links.classList.remove('open'); mb.textContent = '☰'; mb.setAttribute('aria-expanded', false); } });

  /* ---------- form (no backend yet: opens the visitor's email app) ---------- */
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
    const body = `Name: ${f.name.value}\nEmail: ${f.email.value}\nWhatsApp: ${f.phone.value}\nTrip: ${f.trip.value || 'Not sure yet'}\nWhen: ${f.month.value}\nTravellers: ${f.people.value}\n\n${f.msg.value}`;
    location.href = `mailto:${D.contactEmail}?subject=${encodeURIComponent('Trip enquiry: ' + (f.trip.value || 'General'))}&body=${encodeURIComponent(body)}`;
    msg.textContent = 'Thank you! Your email app should open with your message ready to send.'; msg.classList.add('ok');
  });

  /* ---------- reveal on scroll ---------- */
  let io;
  function observe() {
    if (!('IntersectionObserver' in window)) { $$('.rv').forEach(e => e.classList.add('in')); return; }
    /* items that enter together appear one after another (70ms apart) */
    io = io || new IntersectionObserver(es => es.filter(en => en.isIntersecting).forEach((en, i) => {
      en.target.style.setProperty('--d', Math.min(i, 6) * 70 + 'ms');
      en.target.classList.add('in'); io.unobserve(en.target);
      /* in a swipe row, reveal the whole row so a fast flick never shows an empty card */
      const row = en.target.parentElement;
      if (row && getComputedStyle(row).overflowX === 'auto') [...row.children].filter(c => c.classList.contains('rv') && !c.classList.contains('in')).forEach((c, j) => { c.style.setProperty('--d', (j + 1) * 70 + 'ms'); c.classList.add('in'); io.unobserve(c); });
      en.target.addEventListener('transitionend', () => en.target.style.removeProperty('--d'), { once: true });
    }), { threshold: .12, rootMargin: '0px 0px -40px' });
    $$('.rv:not(.in)').forEach(e => io.observe(e));
  }
  renderAll('all');
  fadeImgs(document);

  /* ---------- images fade in when loaded ---------- */
  function fadeImgs(root) {
    $$('.tcard img, .vcard img, .dcard img, .gallery img, .story-media img, .why-photo img, .enquire .img img, .modal-hero img', root).forEach(img => {
      if (img.classList.contains('fade')) return;
      img.classList.add('fade');
      const on = () => img.classList.add('ld');
      img.complete && img.naturalWidth ? on() : img.addEventListener('load', on, { once: true });
      img.addEventListener('error', on, { once: true });
    });
  }

  /* ---------- numbers count up when they come into view ---------- */
  const counters = $$('.hero-facts strong, .stat strong');
  const cio = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return; cio.unobserve(en.target);
    const el = en.target, txt = el.textContent, m = txt.match(/[\d,]+/); if (!m || reduce) return;
    const end = +m[0].replace(/,/g, ''), pre = txt.slice(0, m.index), suf = txt.slice(m.index + m[0].length), t0 = performance.now(), dur = 1400;
    const tick = now => { const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 4); el.textContent = pre + Math.round(end * e).toLocaleString('en-US') + suf; if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .6 });
  counters.forEach(c => cio.observe(c));

  /* ---------- FAQ opens smoothly ---------- */
  $$('.faq details').forEach(d => d.addEventListener('toggle', () => { if (d.open && !reduce) { d.classList.remove('opening'); void d.offsetWidth; d.classList.add('opening'); } }));

  /* ---------- hero video: pause when offscreen, respect reduced motion ---------- */
  const vids = $$('.hero video');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) vids.forEach(v => { v.removeAttribute('autoplay'); v.pause(); });
  else new IntersectionObserver(([en]) => vids.forEach(v => en.isIntersecting ? v.play().catch(() => {}) : v.pause())).observe($('.hero'));
})();
