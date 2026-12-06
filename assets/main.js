/* =========================================================================
   Builds every page from DATA (assets/data.js). You should not need to edit
   this file for routine content updates.
   ========================================================================= */
const svg = (body, sw = 2) => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
const ICONS = {
  external: svg('<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><path d="M15 3h6v6M10 14L21 3"></path>'),
  play: svg('<path d="M7 4.5v15l13-7.5z" fill="currentColor" stroke="none"></path>'),
  playCircle: svg('<circle cx="12" cy="12" r="9"></circle><path d="M10 8l6 4-6 4V8z" fill="currentColor" stroke="none"></path>'),
  award: svg('<circle cx="12" cy="8" r="5"></circle><path d="M8.5 12.5L7 22l5-3 5 3-1.5-9.5"></path>'),
  trophy: svg('<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0V4z"></path><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"></path>'),
  box: svg('<path d="M21 8l-9-5-9 5 9 5 9-5z"></path><path d="M3 8v8l9 5 9-5V8M12 13v8"></path>'),
  youtube: svg('<rect x="2" y="5" width="20" height="14" rx="4"></rect><path d="M10 9l5 3-5 3V9z" fill="currentColor" stroke="none"></path>'),
  linkedin: svg('<rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle><path d="M10 9v12M10 13a4 4 0 0 1 8 0v8"></path>'),
  github: svg('<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"></path>'),
  mail: svg('<rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path>'),
  pin: svg('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"></path><circle cx="12" cy="9.5" r="2.5"></circle>'),
  image: svg('<rect x="3" y="4" width="18" height="16" rx="2"></rect><circle cx="9" cy="10" r="2"></circle><path d="M21 16l-5.5-5.5a2 2 0 0 0-2.8 0L3 20"></path>'),
  images: svg('<rect x="7" y="3" width="14" height="14" rx="2"></rect><path d="M17 21H5a2 2 0 0 1-2-2V7"></path><path d="M21 13l-3.5-3.5a1.5 1.5 0 0 0-2.1 0L9 16"></path>'),
  doc: svg('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><path d="M14 2v6h6M9 13h6M9 17h6"></path>'),
  arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"></path>', 2.2),
  arrowUR: svg('<path d="M7 17L17 7M8 7h9v9"></path>'),
  close: svg('<path d="M6 6l12 12M18 6L6 18"></path>'),
  chevLeft: svg('<path d="M15 5l-7 7 7 7"></path>', 2.2),
  chevRight: svg('<path d="M9 5l7 7-7 7"></path>', 2.2),
  sun: '<circle cx="12" cy="12" r="4.5"></circle><path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"></path>',
  moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"></path>'
};

const $ = id => document.getElementById(id);
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const EASE_OUT = 'cubic-bezier(.22,1,.36,1)';
const $$ = sel => Array.from(document.querySelectorAll(sel));
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const setText = (id, v) => { const el = $(id); if (el) el.textContent = v; };
const setHTML = (id, v) => { const el = $(id); if (el) el.innerHTML = v; };
const hasLink = url => !!url && url !== '#';
const slug = t => String(t).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const projectUrl = p => `project.html?id=${slug(p.title)}`;
const fullName = () => `${DATA.hero.line1} ${DATA.hero.line2.replace(/\.$/, '')}`;

/* ---------- small, fast thumbnails with a safe fallback ----------
   Cards load thumbs/<folder>/<name>.webp. If that file is missing the image
   quietly switches to the original, so newly added photos still appear. */
const thumb = src => 'thumbs/' + src.replace(/\.[^./]+$/, '.webp');
const imgTag = (src, alt, { eager = false, deferred = false } = {}) =>
  `<img ${deferred ? 'data-src' : 'src'}="${esc(thumb(src))}" data-full="${esc(src)}" alt="${esc(alt)}" ${eager ? '' : 'loading="lazy" '}decoding="async">`;
document.addEventListener('error', e => {
  const img = e.target;
  if (img.tagName === 'IMG' && img.dataset.full && !img.dataset.fellBack) {
    img.dataset.fellBack = '1';
    img.src = img.dataset.full;
  }
}, true);

/* ---------- photo galleries (opened by the lightbox) ---------- */
const GALLERIES = [];
function registerGallery(images, title) {
  GALLERIES.push({ images: images.filter(Boolean), title });
  return GALLERIES.length - 1;
}
const galleryAttrs = (g, label) =>
  ` data-gallery="${g}" role="button" tabindex="0" aria-label="${esc(label)}"`;

function slidesFor(imgs, title) {
  return imgs.map((src, j) => `<div class="slide${j === 0 ? ' active' : ''}">${imgTag(src, `${title}, photo ${j + 1}`, { deferred: j > 0 })}</div>`).join('');
}
function dotsFor(imgs) {
  return imgs.length > 1 ? `<div class="dots" aria-hidden="true">${imgs.map((_, j) => `<span${j === 0 ? ' class="active"' : ''}></span>`).join('')}</div>` : '';
}
const photoCount = n => `<span class="photo-count" aria-hidden="true">${ICONS.images}${n > 1 ? `${n} photos` : 'View'}</span>`;

// Hovering a card (or a long press on touch) runs through its photos: each
// new photo wipes in from the left behind a red light sweep, and the cover
// comes back when the pointer leaves.
const loadImg = img => { if (img && img.dataset.src) { img.src = img.dataset.src; img.removeAttribute('data-src'); } };
function photoCycler(box, layers, { dots = [], interval = 1300, onIndex } = {}) {
  if (layers.length < 2) return null;
  let idx = 0, timer = null, pressTimer = null, pressPlayed = false;
  box.classList.add('cyc');
  const sweep = document.createElement('span');
  sweep.className = 'cyc-sweep'; sweep.setAttribute('aria-hidden', 'true');
  box.appendChild(sweep);
  function show(i) {
    const prev = idx; idx = i;
    layers.forEach((l, j) => { l.classList.toggle('active', j === i); l.classList.toggle('prev', j === prev && j !== i); });
    loadImg(layers[i].tagName === 'IMG' ? layers[i] : layers[i].querySelector('img'));
    dots.forEach((d, j) => d.classList.toggle('active', j === i));
    box.classList.remove('cyc-go'); void box.offsetWidth; box.classList.add('cyc-go');
    if (onIndex) onIndex(i);
  }
  function start() {
    if (timer || reduceMotion()) return;
    layers.forEach(l => loadImg(l.tagName === 'IMG' ? l : l.querySelector('img')));
    show((idx + 1) % layers.length);
    timer = setInterval(() => show((idx + 1) % layers.length), interval);
  }
  function stop() {
    clearTimeout(pressTimer); pressTimer = null;
    if (!timer) return;
    clearInterval(timer); timer = null;
    if (idx !== 0) show(0);
  }
  box.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') start(); });
  box.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') stop(); });
  // touch: hold for a moment to play the photos, let go to stop
  box.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') { pressPlayed = false; pressTimer = setTimeout(() => { pressPlayed = true; start(); }, 380); } });
  ['pointerup', 'pointercancel'].forEach(ev => box.addEventListener(ev, e => { if (e.pointerType !== 'mouse') stop(); }));
  box.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' && pressTimer && !timer && (Math.abs(e.movementX) + Math.abs(e.movementY) > 4)) { clearTimeout(pressTimer); pressTimer = null; } });
  box.addEventListener('contextmenu', e => { if (timer || pressPlayed) e.preventDefault(); });
  // a long press that played the photos does not also open the card
  box.addEventListener('click', e => { if (pressPlayed) { e.preventDefault(); e.stopPropagation(); pressPlayed = false; } }, true);
  return { start, stop };
}
function initSlideshows(root) {
  root.querySelectorAll('.media[data-gallery]').forEach(media => {
    const slides = Array.from(media.querySelectorAll('.slide'));
    photoCycler(media, slides, { dots: Array.from(media.querySelectorAll('.dots span')), onIndex: i => { media.dataset.current = i; } });
  });
}

/* ---------- cards ---------- */
function projectCard(p) {
  const imgs = (p.images || []).filter(Boolean);
  const g = imgs.length ? registerGallery(imgs, p.title) : null;
  const media = imgs.length
    ? `<div class="media"${galleryAttrs(g, `Open ${imgs.length} photo${imgs.length > 1 ? 's' : ''} of ${p.title}`)}>${slidesFor(imgs, p.title)}${dotsFor(imgs)}${photoCount(imgs.length)}</div>`
    : `<div class="media"><div class="ph">${ICONS.image}<span>Photos coming soon</span></div></div>`;
  const links = [
    `<a href="${projectUrl(p)}" class="details-link">${ICONS.arrowUR}Details<span class="sr-only"> about ${esc(p.title)}</span></a>`,
    hasLink(p.demoUrl) ? `<a href="${esc(p.demoUrl)}" target="_blank" rel="noopener">${ICONS.playCircle}Live demo<span class="sr-only"> of ${esc(p.title)} (opens in a new tab)</span></a>` : '',
    hasLink(p.codeUrl) ? `<a href="${esc(p.codeUrl)}" target="_blank" rel="noopener">${ICONS.github}View code<span class="sr-only"> for ${esc(p.title)} (opens in a new tab)</span></a>` : ''
  ].join('');
  return `
    <article class="card project-card" data-tag="${esc(p.tag || '')}">
      ${media}
      <div class="project-body">
        <h3><a href="${projectUrl(p)}">${esc(p.title)}</a></h3>
        <p class="desc">${esc(p.desc)}</p>
        <div class="stack" aria-label="Built with">${(p.stack || []).map(s => `<span>${esc(s)}</span>`).join('')}</div>
        ${links ? `<div class="card-links">${links}</div>` : ''}
      </div>
    </article>`;
}

const isWin = place => /1st|2nd|3rd|runner|best|winner|champion|gold|silver|bronze/i.test(place || '');
function compCard(c) {
  const imgs = (c.images || []).filter(Boolean);
  const g = imgs.length ? registerGallery(imgs, c.title) : null;
  const media = imgs.length
    ? `<div class="media"${galleryAttrs(g, `Open certificate photo${imgs.length > 1 ? 's' : ''} for ${c.title}`)}>${slidesFor(imgs, c.title)}${dotsFor(imgs)}${photoCount(imgs.length)}</div>`
    : `<div class="media"><div class="ph">${ICONS.award}</div></div>`;
  const win = isWin(c.place);
  return `
    <article class="card comp-card" data-win="${win}">
      ${media}
      <div class="comp-body">
        <div class="top"><h3>${esc(c.title)}</h3><span class="year">${esc(c.year)}</span></div>
        ${c.place ? `<span class="place${win ? ' win' : ''}">${win ? ICONS.trophy : ''}${esc(c.place)}</span>` : ''}
        <div class="org">${esc(c.org)}</div>
        ${hasLink(c.cert) ? `<a class="cert" href="${esc(c.cert)}" target="_blank" rel="noopener">${ICONS.award}View certificate</a>` : ''}
      </div>
    </article>`;
}

/* ---------- filter buttons (projects + achievements pages) ---------- */
function buildFilter({ bar, grid, note, options, nouns, matches }) {
  if (!bar) return;
  bar.innerHTML = options.map((o, i) =>
    `<button class="filter-btn" type="button" data-key="${esc(o.key)}" aria-pressed="${i === 0}">${esc(o.label)} <span class="n">${o.count}</span></button>`).join('');
  function apply(key, animate) {
    let shown = 0;
    grid.querySelectorAll('.card').forEach(card => {
      const ok = key === '*' || matches(card, key);
      card.hidden = !ok;
      if (ok) {
        if (animate && card.animate && !reduceMotion()) {
          card.animate([{ opacity: 0, transform: 'translateY(12px) scale(.98)' }, { opacity: 1, transform: 'none' }],
            { duration: 320, delay: Math.min(shown, 8) * 40, easing: EASE_OUT, fill: 'backwards' });
        }
        shown++;
      }
    });
    bar.querySelectorAll('.filter-btn').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.key === key)));
    if (note) note.textContent = `Showing ${shown} ${shown === 1 ? nouns[0] : nouns[1]}`;
  }
  bar.addEventListener('click', e => { const b = e.target.closest('.filter-btn'); if (b && b.getAttribute('aria-pressed') !== 'true') apply(b.dataset.key, true); });
  apply('*');
}

/* ---------- render ---------- */
function render() {
  setText('availText', DATA.hero.availability);
  if (!DATA.hero.availability && $('availPill')) $('availPill').hidden = true;
  $$('[data-initials]').forEach(el => { el.textContent = DATA.brand.initials; });
  $$('[data-cv]').forEach(a => { a.href = DATA.resumeUrl; });

  // hero
  if ($('heroLine1')) {
    setText('heroEyebrow', DATA.hero.eyebrow);
    setText('heroLine1', DATA.hero.line1);
    setText('heroLine2', DATA.hero.line2);
    setText('heroTagline', DATA.hero.tagline);
    setText('ctaSecondary', DATA.hero.ctaSecondary);
    setText('badgeNum', DATA.hero.badgeNum);
    setText('badgeLbl', DATA.hero.badgeLbl);
    const statsHTML = DATA.stats.map(s => `<li class="hero-stat"><span class="val">${esc(s.value)}</span><span class="lbl">${esc(s.label)}</span></li>`).join('');
    setHTML('heroStats', statsHTML);      // left column beside the orbit (wide screens)
    setHTML('heroStatsBelow', statsHTML); // under the intro (tablets and phones)
    const photo = $('photoWrap');
    const avatar = photo && photo.querySelector('img.avatar');
    if (avatar) {
      photo.dataset.gallery = registerGallery([avatar.getAttribute('src')], fullName());
      photo.setAttribute('role', 'button'); photo.tabIndex = 0;
      photo.setAttribute('aria-label', 'Open profile photo');
    }
  }

  // about
  setText('bioText', DATA.about.bio);
  setHTML('factTable', DATA.about.facts.map(f => `<div class="fact-row"><span class="k">${esc(f.k)}</span><span class="v">${esc(f.v)}</span></div>`).join(''));
  setHTML('chipRow', DATA.about.skills.map(s => `<span class="chip">${esc(s)}</span>`).join(''));

  // projects
  const projectGrid = $('projectGrid');
  if (projectGrid) {
    const limit = parseInt(projectGrid.dataset.limit || '0', 10);
    projectGrid.innerHTML = (limit ? DATA.projects.slice(0, limit) : DATA.projects).map(projectCard).join('');
    initSlideshows(projectGrid);
    if (!limit) {
      const tags = [];
      DATA.projects.forEach(p => { if (p.tag && !tags.includes(p.tag)) tags.push(p.tag); });
      if (tags.length > 1) {
        buildFilter({
          bar: $('projectFilters'), grid: projectGrid, note: $('projectCount'), nouns: ['project', 'projects'],
          options: [{ key: '*', label: 'All', count: DATA.projects.length }]
            .concat(tags.map(t => ({ key: t, label: t, count: DATA.projects.filter(p => p.tag === t).length }))),
          matches: (card, key) => card.dataset.tag === key
        });
      } else if ($('projectFilters')) { $('projectFilters').hidden = true; }
    }
  }

  // achievements
  const compGrid = $('compGrid');
  if (compGrid) {
    const lim = parseInt(compGrid.dataset.limit || '0', 10);
    compGrid.innerHTML = (lim ? DATA.competitions.slice(0, lim) : DATA.competitions).map(compCard).join('');
    initSlideshows(compGrid);
    if (!lim) {
      const wins = DATA.competitions.filter(c => isWin(c.place)).length;
      const years = DATA.competitions.map(c => parseInt(c.year, 10)).filter(Boolean);
      setHTML('compSummary', `
        <div><b>${DATA.competitions.length}</b><span>Entries</span></div>
        <div><b>${wins}</b><span>Podium finishes</span></div>
        <div><b>${years.length ? Math.min(...years) : '—'}</b><span>Competing since</span></div>`);
      buildFilter({
        bar: $('compFilters'), grid: compGrid, note: $('compCount'), nouns: ['entry', 'entries'],
        options: [
          { key: '*', label: 'All', count: DATA.competitions.length },
          { key: 'win', label: 'Podium finishes', count: wins },
          { key: 'other', label: 'Other entries', count: DATA.competitions.length - wins }
        ],
        matches: (card, key) => (card.dataset.win === 'true') === (key === 'win')
      });
    }
  }

  // research
  const paperList = $('paperList');
  if (paperList) {
    const papers = (DATA.research || []).filter(r => r && r.title);
    const lim = parseInt(paperList.dataset.limit || '0', 10);
    if (!papers.length) {
      if (lim) { paperList.closest('section').hidden = true; }
      else {
        paperList.innerHTML = `<div class="empty-state"><div class="ic">${ICONS.doc}</div><div><h3>Research in progress</h3><p>Publications and papers will be listed here as they come out. Meanwhile, have a look at the <a class="inline-link" href="projects.html">projects</a>.</p></div></div>`;
      }
    } else {
      paperList.innerHTML = (lim ? papers.slice(0, lim) : papers).map((r, i) => `
        <article class="card paper">
          <span class="idx">[${i + 1}]</span>
          <div>
            <h3>${esc(r.title)}</h3>
            ${r.meta ? `<div class="meta">${esc(r.meta)}</div>` : ''}
            ${hasLink(r.link) ? `<a class="plink" href="${esc(r.link)}" target="_blank" rel="noopener">${ICONS.external}Read paper</a>` : ''}
          </div>
        </article>`).join('');
    }
  }

  // business & youtube
  if ($('businessCard')) {
    const b = DATA.business;
    const g = b.image ? registerGallery([b.image], b.name) : null;
    $('businessCard').innerHTML = `
      ${b.image ? `<div class="media"${galleryAttrs(g, `Open ${b.name} photo`)}>${imgTag(b.image, `${b.name} store`)}</div>` : ''}
      <div class="feature-body">
        <div class="kicker">${ICONS.box}Business</div>
        <h3>${esc(b.name)}</h3>
        <div class="stat">${esc(b.stat)}</div>
        <p class="desc">${esc(b.tagline)}</p>
        <a class="btn btn-ghost btn-sm" href="${esc(b.ctaUrl)}" target="_blank" rel="noopener">${esc(b.ctaLabel)}${ICONS.arrowUR}</a>
      </div>`;
  }
  if ($('youtubeCard')) {
    const y = DATA.youtube;
    $('youtubeCard').innerHTML = `
      <a class="media" href="https://www.youtube.com/watch?v=${esc(y.previewVideoId)}" target="_blank" rel="noopener" aria-label="Watch a video from ${esc(y.name)} on YouTube">
        ${imgTag('youtube-preview.jpg', '')}
        <span class="play-overlay" aria-hidden="true"><span>${ICONS.play}</span></span>
      </a>
      <div class="feature-body">
        <div class="kicker">${ICONS.youtube}YouTube channel</div>
        <h3>${esc(y.name)}</h3>
        <div class="stat">${esc(y.stat)}</div>
        <p class="desc">${esc(y.tagline)}</p>
        <a class="btn btn-ghost btn-sm" href="${esc(y.ctaUrl)}" target="_blank" rel="noopener">${esc(y.ctaLabel)}${ICONS.arrowUR}</a>
      </div>`;
  }

  // contact
  const c = DATA.contact;
  setText('contactHeading', c.heading);
  setText('contactPitch', c.pitch);
  if ($('emailBtn')) $('emailBtn').href = `mailto:${c.email}`;
  setText('emailLabel', c.email);
  const handle = url => { try { return decodeURI(new URL(url).pathname).replace(/^\/(in\/)?|\/$/g, ''); } catch (e) { return url; } };
  setHTML('contactList', [
    hasLink(c.linkedin) && `<a class="contact-item" href="${esc(c.linkedin)}" target="_blank" rel="noopener"><span class="ic">${ICONS.linkedin}</span><span><span class="t">LinkedIn</span><br><span class="s">${esc(handle(c.linkedin))}</span></span><span class="go">${ICONS.arrowUR}</span></a>`,
    hasLink(c.github) && `<a class="contact-item" href="${esc(c.github)}" target="_blank" rel="noopener"><span class="ic">${ICONS.github}</span><span><span class="t">GitHub</span><br><span class="s">${esc(handle(c.github))}</span></span><span class="go">${ICONS.arrowUR}</span></a>`,
    hasLink(c.youtube) && `<a class="contact-item" href="${esc(c.youtube)}" target="_blank" rel="noopener"><span class="ic">${ICONS.youtube}</span><span><span class="t">YouTube</span><br><span class="s">${esc(handle(c.youtube))}</span></span><span class="go">${ICONS.arrowUR}</span></a>`,
    c.location && `<div class="contact-item"><span class="ic">${ICONS.pin}</span><span><span class="t">Based in</span><br><span class="s">${esc(c.location)}</span></span></div>`
  ].filter(Boolean).join(''));

  // footer
  setText('footTagline', DATA.hero.eyebrow);
  setText('footLoc', c.location);
  setText('footYear', `© ${new Date().getFullYear()} ${fullName()}`);
  const socials = [
    `<a href="mailto:${esc(c.email)}" aria-label="Email">${ICONS.mail}</a>`,
    hasLink(c.linkedin) && `<a href="${esc(c.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn">${ICONS.linkedin}</a>`,
    hasLink(c.github) && `<a href="${esc(c.github)}" target="_blank" rel="noopener" aria-label="GitHub">${ICONS.github}</a>`,
    hasLink(c.youtube) && `<a href="${esc(c.youtube)}" target="_blank" rel="noopener" aria-label="YouTube">${ICONS.youtube}</a>`
  ].filter(Boolean).join('');
  $$('[data-socials]').forEach(el => { el.innerHTML = socials; });
}
render();

/* ---------- toast ---------- */
let toastEl = null, toastTimer = null;
function toast(msg) {
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); toastEl.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastEl);
  }
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}

/* ---------- copy email ---------- */
if ($('copyEmail')) {
  $('copyEmail').addEventListener('click', async () => {
    const email = DATA.contact.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch (e) {
      const r = document.createRange(); r.selectNodeContents($('emailLabel'));
      const s = getSelection(); s.removeAllRanges(); s.addRange(r);
      document.execCommand && document.execCommand('copy');
    }
    $('copyEmail').textContent = 'Copied';
    toast('Email address copied');
    setTimeout(() => { $('copyEmail').textContent = 'Copy'; }, 2000);
  });
}

/* ---------- theme: the site is dark only (set on <html data-theme="dark">) ---------- */

/* ---------- mobile menu ---------- */
(function initMenu() {
  const btn = $('menuBtn'), menu = $('mobileMenu');
  if (!btn || !menu) return;
  const setOpen = open => {
    menu.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.inert = !open;
    if (open) { const first = menu.querySelector('a'); first && first.focus(); }
  };
  menu.inert = true;
  btn.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
  menu.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setOpen(false); btn.focus(); }
  });
  window.matchMedia('(min-width: 961px)').addEventListener('change', e => { if (e.matches) setOpen(false); });
})();

/* ---------- scroll reveal ---------- */
(function initReveal() {
  // Every content block on every page reveals as it scrolls in, its cards
  // and rows following one by one.
  $$('main > section:not(.hero):not(.page-intro) > .wrap').forEach(w => w.classList.add('reveal'));
  const groups = '.project-grid > .card, .comp-grid > .card, .paper-list > *, .feature-grid > *, .fact-row, .chip-row > .chip, .summary-strip > *, .contact-list > *, .filter-bar > *';
  $$('.reveal').forEach(block => {
    const seen = new Map();
    block.querySelectorAll(groups).forEach(el => {
      const n = seen.get(el.parentNode) || 0;
      seen.set(el.parentNode, n + 1);
      el.classList.add('stagger');
      el.style.setProperty('--i', Math.min(n, 8));
      // let go once arrived, so a later filter change doesn't replay it
      el.addEventListener('animationend', () => el.classList.remove('stagger'), { once: true });
    });
  });

  const els = $$('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('in')); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.06, rootMargin: '0px 0px -40px 0px' });
  els.forEach(el => io.observe(el));
})();

/* ---------- lightbox: click any photo or certificate to see it full size ---------- */
(function initLightbox() {
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Photo viewer');
  lb.inert = true;
  lb.innerHTML = `
    <div class="lb-top"><span class="lb-title"></span><span class="lb-count" aria-live="polite"></span>
      <button class="lb-btn lb-close" type="button" aria-label="Close photo viewer">${ICONS.close}</button></div>
    <button class="lb-btn lb-prev" type="button" aria-label="Previous photo">${ICONS.chevLeft}</button>
    <figure class="lb-stage"><img class="lb-img" alt=""></figure>
    <button class="lb-btn lb-next" type="button" aria-label="Next photo">${ICONS.chevRight}</button>
    <div class="lb-thumbs"></div>`;
  document.body.appendChild(lb);
  const img = lb.querySelector('.lb-img'), title = lb.querySelector('.lb-title'),
        count = lb.querySelector('.lb-count'), thumbs = lb.querySelector('.lb-thumbs'),
        prev = lb.querySelector('.lb-prev'), next = lb.querySelector('.lb-next');
  let gal = null, i = 0, lastFocus = null;

  img.addEventListener('load', () => img.classList.remove('loading'));
  function preload(n) { const src = gal.images[(n + gal.images.length) % gal.images.length]; const p = new Image(); p.src = src; }
  function show(n) {
    i = (n + gal.images.length) % gal.images.length;
    img.classList.add('loading');
    img.src = gal.images[i];
    img.alt = `${gal.title}, photo ${i + 1} of ${gal.images.length}`;
    count.textContent = gal.images.length > 1 ? `${i + 1} / ${gal.images.length}` : '';
    thumbs.querySelectorAll('button').forEach((t, j) => { t.classList.toggle('active', j === i); t.setAttribute('aria-current', j === i ? 'true' : 'false'); });
    const active = thumbs.children[i]; active && active.scrollIntoView({ block: 'nearest', inline: 'center' });
    if (gal.images.length > 1) { preload(i + 1); preload(i - 1); }
  }
  function open(gi, start) {
    gal = GALLERIES[gi]; if (!gal || !gal.images.length) return;
    lastFocus = document.activeElement;
    title.textContent = gal.title;
    const multi = gal.images.length > 1;
    prev.hidden = next.hidden = !multi;
    thumbs.innerHTML = multi ? gal.images.map((src, j) => `<button type="button" aria-label="Show photo ${j + 1}">${imgTag(src, '')}</button>`).join('') : '';
    lb.inert = false;
    lb.classList.add('open');
    document.body.classList.add('lb-lock');
    show(start || 0);
    lb.querySelector('.lb-close').focus();
  }
  function close() {
    lb.classList.remove('open');
    lb.inert = true;
    document.body.classList.remove('lb-lock');
    img.removeAttribute('src');
    if (lastFocus) lastFocus.focus();
  }

  document.addEventListener('click', e => {
    const m = e.target.closest('[data-gallery]');
    if (!m || e.target.closest('a') || lb.contains(m)) return;
    open(+m.dataset.gallery, +(m.dataset.current || 0));
  });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) {
      const m = e.target.closest && e.target.closest('[data-gallery]');
      if (m && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(+m.dataset.gallery, 0); }
      return;
    }
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft' && gal.images.length > 1) show(i - 1);
    else if (e.key === 'ArrowRight' && gal.images.length > 1) show(i + 1);
    else if (e.key === 'Tab') {
      // keep keyboard focus inside the viewer
      const f = Array.from(lb.querySelectorAll('button:not([hidden])'));
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  prev.addEventListener('click', () => show(i - 1));
  next.addEventListener('click', () => show(i + 1));
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-stage')) close(); });
  thumbs.addEventListener('click', e => {
    const t = e.target.closest('button'); if (!t) return;
    show(Array.from(thumbs.children).indexOf(t));
  });
  // swipe left/right on phones
  let sx = null, sy = null;
  lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  lb.addEventListener('touchend', e => {
    if (sx === null || !gal || gal.images.length < 2) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) show(dx < 0 ? i + 1 : i - 1);
  });
})();


/* =========================================================================
   MOTION: small touches layered on top of the page. All of it is skipped
   when the visitor asks for reduced motion.
   ========================================================================= */
(function initMotion() {
  const reduce = reduceMotion();
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Hero stats enter one after another.
  $$('.hero-stat').forEach((el, i) => el.style.setProperty('--i', i));

  // Numbers count up once: hero stats on load, summary numbers when seen.
  function countUp(el, delay) {
    const m = /^(\d+)(.*)$/.exec(el.textContent.trim());
    if (!m || reduce) return;
    const target = +m[1], suffix = m[2], dur = 1100;
    el.textContent = '0' + suffix;
    setTimeout(() => {
      const t0 = performance.now();
      const tick = now => {
        const p = Math.min(1, (now - t0) / dur);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, delay);
  }
  $$('.hero-stat .val').forEach((el, i) => countUp(el, 650 + i * 70));
  const nums = $$('.summary-strip b');
  if (nums.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { countUp(e.target, 200); io.unobserve(e.target); }
    }), { threshold: 0.6 });
    nums.forEach(n => io.observe(n));
  }

  // Header firms up once the page has scrolled.
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => header.classList.toggle('scrolled', scrollY > 8);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  // Thin reading-progress line along the top (CSS draws it).
  const bar = document.createElement('div');
  bar.className = 'scroll-progress'; bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  if (reduce || !finePointer) return;

  // A pill glides behind whichever nav link the pointer is on.
  const nav = document.querySelector('.main-nav');
  if (nav) {
    const pill = document.createElement('span');
    pill.className = 'nav-pill'; pill.setAttribute('aria-hidden', 'true');
    nav.prepend(pill); nav.classList.add('has-pill');
    let shown = false;
    nav.addEventListener('pointerover', e => {
      const a = e.target.closest('a'); if (!a) return;
      if (!shown) pill.style.transition = 'opacity .2s ease';
      pill.style.width = a.offsetWidth + 'px';
      pill.style.transform = `translateX(${a.offsetLeft}px)`;
      pill.style.opacity = '1';
      if (!shown) { pill.offsetWidth; pill.style.transition = ''; shown = true; }
    });
    nav.addEventListener('pointerleave', () => { pill.style.opacity = '0'; shown = false; });
  }

  // Cards: the border lights up where the pointer is.
  let raf = 0, last = null;
  document.addEventListener('pointermove', e => {
    last = e;
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const card = last.target.closest && last.target.closest('.card');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (last.clientX - r.left) + 'px');
      card.style.setProperty('--my', (last.clientY - r.top) + 'px');
    });
  }, { passive: true });
})();

/* =========================================================================
   PROJECT ORBIT: square posters of every project circle the project count.
   It drifts on its own, spins with scroll and drag, slows under the pointer,
   and a click opens that project's photos. Only runs while on screen.
   ========================================================================= */
(function initOrbit() {
  const box = $('orbit3d'), ring = $('orbitRing');
  if (!box || !ring || typeof DATA === 'undefined') return;
  const items = DATA.projects.filter(p => (p.images || []).filter(Boolean).length);
  const reduce = reduceMotion();
  const core = ring.querySelector('.orbit-core');
  const stage = box.querySelector('.orbit-stage');

  const posters = items.map((p, i) => {
    const imgs = p.images.filter(Boolean);
    const el = document.createElement('a');
    el.className = 'orbit-poster';
    el.href = projectUrl(p);
    el.innerHTML = `<span class="op-media">${imgs.map((src, j) => imgTag(src, '', { eager: j === 0 && i < 6, deferred: j > 0 }).replace('<img ', `<img class="op-slide${j === 0 ? ' active' : ''}" `)).join('')}</span><span class="op-body"><span class="op-title">${esc(p.title)}</span></span>`;
    el.draggable = false;
    el.querySelectorAll('img').forEach(im => { im.draggable = false; });
    ring.appendChild(el);
    photoCycler(el.querySelector('.op-media'), Array.from(el.querySelectorAll('.op-slide')), { interval: 1200 });
    return el;
  });

  // Cards ride a closed spiral around the photo: two turns per loop, climbing
  // on the first turn and coming back down on the second, so the path has
  // no ends and no card ever has to fade in or out.
  const N = posters.length, TAU = Math.PI * 2;
  let R = 0, amp = 0, lift = 0;
  const measure = () => {
    const w = box.clientWidth, h = box.clientHeight;
    R = Math.min(600, Math.max(190, w * 0.4));
    amp = h * (w < 720 ? 0.24 : 0.24);
    lift = -h * 0.1;
    // the photo sits at the centre of the spiral (R behind the front), so it
    // is drawn larger to make up for perspective shrinking it
    const p = parseFloat(getComputedStyle(stage).perspective) || 1200;
    core.style.height = Math.round(h * (w < 720 ? 0.66 : 0.78) * (p + R) / p) + 'px';
  };
  measure(); addEventListener('resize', measure);

  let intro = reduce ? 1 : 0, introStart = 0; // posters fly out from behind the photo on load
  let boost = 0, boostNow = 0;
  let angle = 0, vel = 0, speed = 0, paused = reduce, hovering = false, dragging = false, focusTarget = null;
  const BASE = 0.09; // radians per second, a slow drift

  const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
  const live = posters.map(() => true);
  function drawWrapped() {
    const k = 1 - Math.pow(1 - intro, 3);           // ease-out
    const spinIn = (1 - k) * 2.2;
    for (let i = 0; i < N; i++) {
      const sp = (i / N) * TAU + (angle + spinIn) / 2; // position along the loop
      const t = sp * 2;                               // two turns around the photo per loop
      const s = Math.sin(t), c = Math.cos(t);
      const r = R * (0.3 + 0.7 * k);
      const y = lift + Math.cos(sp) * amp * (0.35 + 0.65 * k);
      const el = posters[i];
      el.style.transform = `translate3d(${(r * s).toFixed(2)}px,${y.toFixed(2)}px,${(r * c - R).toFixed(2)}px) rotateY(${(s * 38).toFixed(2)}deg)`;
      el.style.opacity = ((0.3 + 0.7 * (c + 1) / 2) * Math.min(1, k * 1.4)).toFixed(3);
      const on = c > -0.25 && k > 0.9;
      if (on !== live[i]) { live[i] = on; el.style.pointerEvents = on ? '' : 'none'; }
    }
    core.style.transform = `translate(-50%,-46%) translateZ(${-R}px)`;
  }

  let visible = false, raf = 0, last = 0;
  function frame(now) {
    raf = 0;
    const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    if (intro < 1) { introStart = introStart || now; intro = Math.min(1, (now - introStart) / 1400); }
    const target = paused || hovering || dragging ? 0 : BASE;
    speed += (target - speed) * Math.min(1, dt * 2);
    if (focusTarget !== null) {
      const d = wrap(focusTarget - angle);
      angle += d * Math.min(1, dt * 8);
      if (Math.abs(d) < 0.002) focusTarget = null;
    } else if (!dragging) {
      boostNow += (boost - boostNow) * Math.min(1, dt * 3); // ease scroll spin in
      boost *= Math.pow(0.15, dt);                           // and let it fade out
      angle += (speed + vel + boostNow) * dt;
      vel *= Math.pow(0.08, dt); // drag inertia fades out
      if (Math.abs(vel) < 0.0005) vel = 0;
    }
    drawWrapped();
    if (visible) loop();
  }
  const loop = () => { if (!raf) raf = requestAnimationFrame(frame); };
  drawWrapped();
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(es => es.forEach(e => { visible = e.isIntersecting; last = 0; if (visible) loop(); }), { rootMargin: '100px' }).observe(box);
  } else { visible = true; loop(); }

  // scroll adds spin (skipped under reduced motion)
  let lastY = scrollY;
  addEventListener('scroll', () => {
    const dy = scrollY - lastY; lastY = scrollY;
    if (!visible || reduce) return;
    boost = Math.max(-0.8, Math.min(0.8, boost + dy * 0.0012));
    loop();
  }, { passive: true });

  // drag to spin, with a little inertia; a drag never counts as a click
  let startX = 0, prevX = 0, prevT = 0, moved = 0, pid = null;
  box.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    pid = e.pointerId; startX = prevX = e.clientX; prevT = performance.now(); moved = 0; vel = 0; focusTarget = null;
  });
  box.addEventListener('pointermove', e => {
    if (e.pointerId !== pid) return;
    const dx = e.clientX - prevX, now = performance.now();
    moved = Math.max(moved, Math.abs(e.clientX - startX));
    if (!dragging && moved > 6) { dragging = true; box.classList.add('dragging'); try { box.setPointerCapture(pid); } catch (_) {} }
    if (dragging) {
      const da = dx / R;
      angle += da;
      vel = da / Math.max(0.008, (now - prevT) / 1000) * 0.6;
      drawWrapped();
    }
    prevX = e.clientX; prevT = now;
  });
  const end = e => {
    if (e.pointerId !== pid) return;
    pid = null;
    if (dragging) { dragging = false; box.classList.remove('dragging'); if (reduce) vel = 0; loop(); }
  };
  box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);
  box.addEventListener('click', e => { if (moved > 6) { e.stopPropagation(); e.preventDefault(); moved = 0; } }, true);

  // slow down under the pointer so a poster is easy to click
  box.addEventListener('pointerover', e => { if (e.pointerType === 'mouse' && e.target.closest('.orbit-poster')) { hovering = true; loop(); } });
  box.addEventListener('pointerout', e => { if (e.pointerType === 'mouse' && !e.relatedTarget?.closest?.('.orbit-poster')) { hovering = false; loop(); } });

  // keyboard: a focused poster turns to the front
  posters.forEach(el => { el.addEventListener('focus', () => { hovering = true; loop(); }); el.addEventListener('blur', () => { hovering = false; loop(); }); });

  // pause button (motion that runs on its own needs a way to stop it)
  const pauseBtn = $('orbitPause');
  if (pauseBtn) {
    pauseBtn.addEventListener('click', () => {
      paused = !paused;
      pauseBtn.setAttribute('aria-pressed', String(paused));
      pauseBtn.querySelector('span').textContent = paused ? 'Play' : 'Pause';
      loop();
    });
  }
})();


/* =========================================================================
   PROJECT DETAILS PAGE (project.html?id=<name-in-lowercase-with-dashes>).
   Built from the same DATA.projects list, so adding a project to data.js
   gives it a page automatically.
   ========================================================================= */
(function renderProjectPage() {
  if (!$('pdTitle') || typeof DATA === 'undefined') return;
  const id = new URLSearchParams(location.search).get('id') || '';
  const list = DATA.projects;
  const idx = list.findIndex(p => slug(p.title) === id);
  if (idx < 0) {
    setText('pdTitle', 'Project not found');
    setText('pdTag', 'Projects'); setText('pdCrumb', 'Not found');
    $('pdDesc').innerHTML = 'That project link doesn’t match any project. <a class="inline-link" href="projects.html">See all projects</a>.';
    $('project-detail').hidden = true;
    return;
  }
  const p = list[idx];
  const imgs = (p.images || []).filter(Boolean);
  document.title = `${p.title} | ${fullName()}`;
  setText('pdTitle', p.title); setText('pdCrumb', p.title);
  const d = (typeof PROJECT_DETAILS !== 'undefined' && PROJECT_DETAILS[p.title]) || {};
  setText('pdTag', p.tag || 'Project'); setText('pdDesc', d.overview || p.desc);

  const g = imgs.length ? registerGallery(imgs, p.title) : null;
  $('pdCover').innerHTML = imgs.length
    ? `<div class="media pd-media"${galleryAttrs(g, `Open ${imgs.length} photo${imgs.length > 1 ? 's' : ''} of ${p.title}`)}><img src="${esc(imgs[0])}" alt="${esc(p.title)}, main photo" decoding="async" fetchpriority="high">${photoCount(imgs.length)}</div>`
    : `<div class="media pd-media"><div class="ph">${ICONS.image}<span>Photos coming soon</span></div></div>`;

  const links = [
    hasLink(p.demoUrl) && `<a class="btn btn-primary" href="${esc(p.demoUrl)}" target="_blank" rel="noopener">${ICONS.playCircle}Watch demo</a>`,
    hasLink(p.codeUrl) && `<a class="btn ${hasLink(p.demoUrl) ? 'btn-ghost' : 'btn-primary'}" href="${esc(p.codeUrl)}" target="_blank" rel="noopener">${ICONS.github}View code</a>`
  ].filter(Boolean).join('');
  const ctrlRow = (d.hardware || []).find(r => /^controller|^main computer/i.test(r[0]));
  const ctrl = ctrlRow ? ctrlRow[1].split(':')[0] : '';
  $('pdSide').innerHTML = `
    <div class="pd-row"><span class="k">Category</span><span class="v">${esc(p.tag || '—')}</span></div>
    ${ctrl ? `<div class="pd-row"><span class="k">Controller</span><span class="v">${esc(ctrl)}</span></div>` : ''}
    ${d.event ? `<div class="pd-row"><span class="k">Built for</span><span class="v">${esc(d.event)}</span></div>` : ''}
    <div class="pd-row"><span class="k">Photos</span><span class="v">${imgs.length}</span></div>
    ${(p.stack || []).length ? `<div class="pd-block"><span class="k">Built with</span><div class="chip-row">${p.stack.map(t => `<span class="chip">${esc(t)}</span>`).join('')}</div></div>` : ''}
    ${links ? `<div class="pd-links">${links}</div>` : ''}`;

  // the richer write-up taken from the project's README
  const sec = (title, body, cls = '') => `<div class="pd-sec ${cls} reveal"><h2 class="pd-h2">${title}</h2>${body}</div>`;
  const related = d.related && list.find(q => q.title === d.related);
  const parts = [];
  if (d.summary) parts.push(sec('Overview', `<p class="pd-summary">${esc(d.summary)}</p>`, 'pd-overview'));
  if ((d.features || []).length) parts.push(sec('Key features', `<ul class="pd-features stagger">${d.features.map((f, j) => `<li style="--i:${j}"><span class="pd-num">${String(j + 1).padStart(2, '0')}</span><span>${esc(f)}</span></li>`).join('')}</ul>`));
  if ((d.how || []).length) parts.push(sec('How it works', `<ol class="pd-steps">${d.how.map(h => `<li>${esc(h)}</li>`).join('')}</ol>`));
  if ((d.hardware || []).length) parts.push(sec('Hardware', `<div class="pd-table card">${d.hardware.map(r => `<div class="pd-tr"><span class="k">${esc(r[0])}</span><span class="v">${esc(r[1])}</span></div>`).join('')}</div>`));
  if ((d.code || []).length || (d.libraries || []).length) parts.push(sec('Software &amp; code', `
    ${(d.code || []).length ? `<div class="pd-table card">${d.code.map(r => `<div class="pd-tr"><code class="k">${esc(r[0])}</code><span class="v">${esc(r[1])}</span></div>`).join('')}</div>` : ''}
    ${(d.libraries || []).length ? `<div class="pd-libs"><span class="k">Libraries &amp; tools</span><div class="chip-row">${d.libraries.map(l => `<span class="chip">${esc(l)}</span>`).join('')}</div></div>` : ''}`));
  const notes = [d.next && `<p><strong>What's next.</strong> ${esc(d.next)}</p>`, d.note && `<p><strong>Note.</strong> ${esc(d.note)}</p>`,
    related && `<p><strong>Related project.</strong> <a class="inline-link" href="${projectUrl(related)}">${esc(related.title)}</a></p>`].filter(Boolean);
  if (notes.length) parts.push(`<div class="pd-notes card reveal">${notes.join('')}</div>`);
  $('pdBody').innerHTML = parts.join('');
  if (!parts.length) $('pdBody').hidden = true;

  if (imgs.length > 1) {
    $('pdGallery').innerHTML = imgs.map((src, j) =>
      `<div class="media pd-thumb"${galleryAttrs(g, `Open photo ${j + 1} of ${p.title}`)} data-current="${j}">${imgTag(src, `${p.title}, photo ${j + 1}`)}</div>`).join('');
  } else { $('pdPhotosWrap').hidden = true; }

  const prev = list[(idx - 1 + list.length) % list.length], next = list[(idx + 1) % list.length];
  $('pdNav').innerHTML = `
    <a class="pd-nav-link" href="${projectUrl(prev)}">${ICONS.chevLeft}<span><small>Previous</small>${esc(prev.title)}</span></a>
    <a class="pd-nav-link next" href="${projectUrl(next)}"><span><small>Next</small>${esc(next.title)}</span>${ICONS.chevRight}</a>`;
})();


/* ---------- moving background, shared by every page ---------- */
(function initBackground() {
  const bg = document.createElement('div');
  bg.className = 'site-bg'; bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = '<span class="sb-blob b1"></span><span class="sb-blob b2"></span><span class="sb-blob b3"></span><div class="sb-grid"></div><span class="sb-glow"></span>';
  document.body.prepend(bg);
  if (reduceMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const glow = bg.querySelector('.sb-glow');
  let raf = 0, x = 0, y = 0;
  addEventListener('pointermove', e => {
    x = e.clientX; y = e.clientY;
    if (!raf) raf = requestAnimationFrame(() => { raf = 0; glow.style.transform = `translate3d(${x}px,${y}px,0)`; bg.classList.add('pointer'); });
  }, { passive: true });
  document.addEventListener('pointerleave', () => bg.classList.remove('pointer'));
})();


/* ---------- hero: tools & skills drifting upward beside the orbit ---------- */
(function initHeroSkills() {
  const track = $('heroSkills'), strip = $('heroSkillsStrip');
  if (!track || typeof DATA === 'undefined') return;
  const skills = DATA.about.skills || [];
  const items = skills.map(s => `<li class="chip">${esc(s)}</li>`).join('');
  // the list is written twice so the loop has no seam; the copy is hidden from screen readers
  track.innerHTML = items + skills.map(s => `<li class="chip" aria-hidden="true">${esc(s)}</li>`).join('');
  track.style.setProperty('--hs-dur', Math.max(24, skills.length * 3.2) + 's');
  if (strip) {
    const one = skills.map(s => `<span class="chip">${esc(s)}</span>`).join('');
    strip.innerHTML = one + one;
    strip.style.setProperty('--hs-dur', Math.max(24, skills.length * 3.2) + 's');
  }

  // the mouse wheel scrolls the list while the pointer is over it; the slow
  // drift picks up again from the same spot when the pointer leaves
  const col = track.closest('.hero-skills');
  if (!col) return;
  const dur = Math.max(24, skills.length * 3.2);
  let manual = false, pos = 0, target = 0, raf = 0;
  const span = () => track.offsetHeight / 2 + 5;          // one full copy of the list
  const wrap = v => { const d = span(); return ((v % d) - d) % d; }; // keep inside (-d, 0]
  function step() {
    raf = 0;
    pos += (target - pos) * 0.18;
    if (Math.abs(target - pos) < 0.3) pos = target;
    track.style.transform = `translateY(${wrap(pos)}px)`;
    if (pos !== target) raf = requestAnimationFrame(step);
  }
  col.addEventListener('wheel', e => {
    e.preventDefault();
    if (!manual) {
      manual = true;
      pos = target = new DOMMatrixReadOnly(getComputedStyle(track).transform).m42;
      track.style.animation = 'none';
    }
    target -= (e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY) * 0.6;
    if (!raf) raf = requestAnimationFrame(step);
  }, { passive: false });
  col.addEventListener('pointerleave', () => {
    if (!manual) return;
    manual = false; cancelAnimationFrame(raf); raf = 0;
    const at = wrap(pos), d = span();
    track.style.transform = '';
    track.style.animation = '';
    track.style.animationDelay = `${(at / d) * dur}s`;   // negative delay resumes mid-loop
  });
})();


/* ---------- hero photo: distortion trail under the mouse ---------- */
// Moving the mouse over the portrait pushes the picture along with it: a
// fine field under the cursor stores the motion, each spot of the photo is
// drawn shifted by it, and the faster it moves the more it glows red, then
// white, with a few white flashes. It all relaxes back within a second.
// Mouse only; off under reduced motion.
(function initPixelPortrait() {
  const box = $('orbit3d'), img = document.querySelector('.orbit-me');
  if (!box || !img || reduceMotion() || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const cv = document.createElement('canvas');
  cv.className = 'orbit-pixels'; cv.setAttribute('aria-hidden', 'true');
  img.after(cv);
  const ctx = cv.getContext('2d');
  const CELL = 6, RADIUS = 50, DECAY = 0.9, WARP = 3;
  let cols = 0, rows = 0, alpha = null, heat, vx, vy, cw = 0, ch = 0, dpr = 1, raf = 0, prev = null, ks = 1;
  let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;

  function build() {
    const w = img.offsetWidth, h = img.offsetHeight;
    if (!w || !h || !img.naturalWidth) return;
    dpr = Math.min(2, devicePixelRatio || 1);
    cw = w; ch = h; ks = img.naturalWidth / w;
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    cv.style.width = w + 'px'; cv.style.height = h + 'px';
    cols = Math.ceil(w / CELL); rows = Math.ceil(h / CELL);
    const s = document.createElement('canvas'); s.width = cols; s.height = rows;
    const sx = s.getContext('2d', { willReadFrequently: true });
    sx.drawImage(img, 0, 0, cols, rows);
    const d = sx.getImageData(0, 0, cols, rows).data;
    alpha = new Uint8Array(cols * rows); for (let i = 0; i < alpha.length; i++) alpha[i] = d[i * 4 + 3];
    heat = new Float32Array(cols * rows); vx = new Float32Array(cols * rows); vy = new Float32Array(cols * rows);
  }
  if (img.complete) build(); else img.addEventListener('load', build, { once: true });
  addEventListener('resize', () => { clearTimeout(build.t); build.t = setTimeout(build, 200); });

  function frame() {
    raf = 0;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cw, ch);
    let alive = false, nx0 = 1e9, ny0 = 1e9, nx1 = -1, ny1 = -1;
    const glow = [];
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const k = y * cols + x, hv = heat[k];
      if (hv < 0.02) { heat[k] = vx[k] = vy[k] = 0; continue; }
      alive = true;
      if (x < nx0) nx0 = x; if (x > nx1) nx1 = x; if (y < ny0) ny0 = y; if (y > ny1) ny1 = y;
      heat[k] = hv * DECAY; vx[k] *= DECAY; vy[k] *= DECAY;
      if (alpha[k] < 40) continue;
      // this spot of the photo, taken from further back along the motion
      const sxp = x * CELL - vx[k] * WARP, syp = y * CELL - vy[k] * WARP;
      ctx.drawImage(img, sxp * ks, syp * ks, CELL * ks, CELL * ks, x * CELL, y * CELL, CELL + 0.6, CELL + 0.6);
      glow.push(k);
    }
    // the light: red where it moves gently, white where it moves fast, plus a few white flashes
    ctx.globalCompositeOperation = 'lighter';
    for (const k of glow) {
      const hv = heat[k], sp = Math.min(1, Math.hypot(vx[k], vy[k]) / 10);
      const x = (k % cols) * CELL, y = ((k / cols) | 0) * CELL;
      const flash = Math.random() < 0.05 * hv;
      const r = 255, g = flash ? 255 : (60 + 195 * sp * sp) | 0, b = flash ? 255 : (70 + 185 * sp * sp) | 0;
      ctx.globalAlpha = flash ? 0.75 * hv : 0.55 * hv * (0.55 + sp * 0.6) * (0.8 + Math.random() * 0.4);
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(x, y, CELL, CELL);
    }
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    x0 = nx0; y0 = ny0; x1 = nx1; y1 = ny1;
    if (alive) raf = requestAnimationFrame(frame);
  }

  box.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse' || !heat) return;
    const r = img.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) { prev = null; return; }
    const sc = cw / r.width, px = (e.clientX - r.left) * sc, py = (e.clientY - r.top) * sc;
    const dx = prev ? px - prev.x : 0, dy = prev ? py - prev.y : 0;
    prev = { x: px, y: py };
    const speed = Math.min(1, Math.hypot(dx, dy) / 30);
    const cx = px / CELL, cy = py / CELL, rad = RADIUS / CELL;
    const lx = Math.max(0, Math.floor(cx - rad)), hx = Math.min(cols - 1, Math.ceil(cx + rad));
    const ly = Math.max(0, Math.floor(cy - rad)), hy = Math.min(rows - 1, Math.ceil(cy + rad));
    for (let y = ly; y <= hy; y++) for (let x = lx; x <= hx; x++) {
      const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy) / rad;
      if (d >= 1) continue;
      const k = y * cols + x, f = (1 - d * d) * (1 - d * d);
      heat[k] = Math.min(1, Math.max(heat[k], f * (0.4 + speed * 0.8)));
      vx[k] = Math.max(-40, Math.min(40, vx[k] + dx * f * 0.6));
      vy[k] = Math.max(-40, Math.min(40, vy[k] + dy * f * 0.6));
    }
    x0 = Math.min(x0, lx); y0 = Math.min(y0, ly); x1 = Math.max(x1, hx); y1 = Math.max(y1, hy);
    if (!raf) raf = requestAnimationFrame(frame);
  }, { passive: true });
  box.addEventListener('pointerleave', () => { prev = null; });
})();
