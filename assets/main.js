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
  code: svg('<path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"></path>'),
  users: svg('<circle cx="9" cy="8" r="3.5"></circle><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"></path>'),
  rocket: svg('<path d="M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.1 2.1 0 0 0-2.9-.1z"></path><path d="M12 15l-3-3a22 22 0 0 1 2-4A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2z"></path><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"></path>'),
  clock: svg('<circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3 2"></path>'),
  cap: svg('<path d="M22 9L12 4 2 9l10 5 10-5z"></path><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5M22 9v6"></path>'),
  store: svg('<path d="M3 9l1.5-5h15L21 9"></path><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"></path><path d="M5 11.5V20h14v-8.5M10 20v-5h4v5"></path>'),
  briefcase: svg('<rect x="3" y="7" width="18" height="13" rx="2"></rect><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"></path>'),
  spark: svg('<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"></path><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"></path>'),
  plane: svg('<path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"></path>'),
  bot: svg('<rect x="4" y="8" width="16" height="12" rx="3"></rect><path d="M12 8V4M9 4h6"></path><circle cx="9" cy="14" r="1.2" fill="currentColor"></circle><circle cx="15" cy="14" r="1.2" fill="currentColor"></circle><path d="M2 13v3M22 13v3"></path>'),
  book: svg('<path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5z"></path><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20v-3"></path>'),
  moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"></path>'
};

const FACT_ICON = { 'based in':'pin', 'focus':'bot', 'currently':'book', 'open to':'spark', 'mentoring':'youtube', 'business':'box' };
const EXP_ICON = t => /educat|study|school|universit/i.test(t) ? 'cap' : /owner|founder/i.test(t) ? 'store' : /trainee|member|team/i.test(t) ? 'plane' : 'briefcase';
const ic = (name, cls = 'ico') => ICONS[name] ? `<span class="${cls}" aria-hidden="true">${ICONS[name]}</span>` : '';
const factIcon = f => ic(f.icon || FACT_ICON[String(f.k).toLowerCase()], 'fi-ic');
const expIcon = e => ic(e.icon || EXP_ICON(e.title + ' ' + e.sub), 'ei-ic');
const $ = id => document.getElementById(id);
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// Home page: wide screens get the pinned 3D scene (orbit, About stage, paper
// certificates); phones get a plain scrolling layout with swipeable rows.
// The choice is made once per load, so crossing the line reloads the page.
const WIDE_MQ = window.matchMedia('(min-width: 961px)');
const PHONE_HOME = !WIDE_MQ.matches && !!document.getElementById('heroPin');
if (document.getElementById('heroPin')) WIDE_MQ.addEventListener('change', () => location.reload());
if (PHONE_HOME) document.documentElement.classList.add('m-home');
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
const large = src => /^(projects|Certificates)\//.test(src) ? 'thumbs/large/' + src.replace(/\.[^./]+$/, '.webp') : src;
const orbitThumb = src => 'thumbs/orbit/' + src.replace(/\.[^./]+$/, '.webp');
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
    ? `<div class="media"${galleryAttrs(g, `${imgs.length > 1 ? imgs.length + ' photos' : 'View'} of ${p.title}`)}>${slidesFor(imgs, p.title)}${dotsFor(imgs)}${photoCount(imgs.length)}</div>`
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
    ? `<div class="media"${galleryAttrs(g, `${imgs.length > 1 ? imgs.length + ' photos' : 'View'} of the ${c.title} certificate`)}>${slidesFor(imgs, c.title)}${dotsFor(imgs)}${photoCount(imgs.length)}</div>`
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
    const statsHTML = DATA.stats.map(s => `<li class="hero-stat">${ic(s.icon, 'st-ic')}<span class="val">${esc(s.value)}</span><span class="lbl">${esc(s.label)}</span></li>`).join('');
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
  setHTML('factTable', DATA.about.facts.map(f => `<div class="fact-row"><span class="k">${factIcon(f)}${esc(f.k)}</span><span class="v">${esc(f.v)}</span></div>`).join(''));
  setHTML('expList', (DATA.about.experience || []).map(e => `<li>${expIcon(e)}<span class="t">${esc(e.title)}</span><span class="s">${esc(e.sub)}</span></li>`).join(''));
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
  // threshold 0: a block can be many screens tall (the projects list on a
  // phone is ~8000px), so "6% of it visible" could take a long scroll or never
  // happen on a short screen, leaving an empty page under the title
  }, { threshold: 0, rootMargin: '0px 0px -40px 0px' });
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
  // the viewer shows a 1800px web copy (thumbs/large) and falls back to the original file
  img.addEventListener('error', () => { const cur = img.getAttribute('src'), orig = gal && gal.images[i]; if (cur && orig && cur !== orig && lb.classList.contains('open')) img.src = orig; });
  function preload(n) { const src = gal.images[(n + gal.images.length) % gal.images.length]; const p = new Image(); p.src = large(src); }
  function show(n) {
    i = (n + gal.images.length) % gal.images.length;
    img.classList.add('loading');
    img.src = large(gal.images[i]);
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
  window.openGallery = open;   // used by the certificate strip on the home page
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
  // phones: just the photo; the projects are a swipeable row below (initPhoneRails)
  if (PHONE_HOME) { core.classList.add('placed'); return; }

  const posters = items.map((p, i) => {
    const imgs = p.images.filter(Boolean);
    const el = document.createElement('a');
    el.className = 'orbit-poster';
    el.href = projectUrl(p);
    // small card-shaped copies (thumbs/orbit, 360x476, ~20 KB) so the spinning
    // cards never decode big photos mid-animation; every photo a card cycles
    // through is loaded and decoded up front
    el.innerHTML = `<span class="op-media">${imgs.map((src, j) => `<img class="op-slide${j === 0 ? ' active' : ''}" src="${esc(orbitThumb(src))}" data-full="${esc(thumb(src))}" alt="" width="360" height="476" decoding="async"${j === 0 && i < 6 ? ' fetchpriority="high"' : ''}>`).join('')}</span><span class="op-body"><span class="op-title">${esc(p.title)}</span></span>`;
    el.querySelectorAll('img').forEach(im => { if (im.decode) im.decode().catch(() => {}); });
    el.draggable = false;
    el.querySelectorAll('img').forEach(im => { im.draggable = false; });
    ring.appendChild(el);
    photoCycler(el.querySelector('.op-media'), Array.from(el.querySelectorAll('.op-slide')), { interval: 1200 });
    return el;
  });

  // Cards ride a closed spiral around the photo: two turns per loop, climbing
  // on the first turn and coming back down on the second, so the path has
  // no ends and no card ever has to fade in or out.
  //
  // The motion itself is a Web Animation (transform + opacity keyframes along
  // that path), so the browser runs it on the GPU compositor: it keeps going
  // smoothly even while the page's JavaScript is busy. JavaScript only steps
  // in to change its speed (hover, scroll, drag) and to refit the path when
  // the screen size changes.
  const N = posters.length, TAU = Math.PI * 2;
  const BASE = 0.09;                          // radians per second, a slow drift
  const MS_PER_RAD = 1000 / BASE;
  const PERIOD = 4 * Math.PI * MS_PER_RAD;    // one full loop of the path
  const cards = document.createElement('div');
  cards.className = 'orbit-cards';
  ring.appendChild(cards);
  posters.forEach(el => cards.appendChild(el));
  const slots = posters;   // each card is animated directly (a wrapper here broke the 3D depth sorting)

  let R = 0, amp = 0, lift = 0;
  const measure = () => {
    const w = box.clientWidth, h = box.clientHeight;
    R = Math.min(w > 1900 ? 720 : 600, Math.max(190, w * 0.4));
    amp = h * 0.24;
    lift = -h * 0.1;
    // Keep the loop clear of the name block under it, whatever the screen:
    // the lowest point of the path is a front card (full size), so its bottom
    // edge must stay above the "Mechatronics engineering undergraduate" line.
    // Short screens get a flatter loop instead of cards over the text.
    const name = box.querySelector('.hero-name');
    const p = parseFloat(getComputedStyle(stage).perspective) || 1200;
    if (name && posters.length) {
      // layout offsets, not bounding boxes, so load-in animations don't skew it
      const ringY = stage.offsetTop + ring.offsetTop;
      const eb = name.querySelector('.eyebrow');
      const nameTop = name.offsetTop + (eb && eb.offsetHeight ? eb.offsetTop : 0);
      const ph = posters[0].offsetHeight, pw = posters[0].offsetWidth;
      const lowMax = nameTop - ringY - ph * 0.5 - Math.max(20, h * 0.035);
      let hi = lift - amp, lo = lift + amp;
      if (lo > lowMax) {
        lo = lowMax;
        hi = Math.min(hi, lo - h * 0.2);           // keep some climb in the spiral
        amp = Math.max(0, (lo - hi) / 2); lift = (lo + hi) / 2;
      }
      // and narrow enough to pass between the stats and the skills columns
      const cols = [box.querySelector('.hero-stats-side'), box.querySelector('.hero-skills')].filter(el => el && el.offsetWidth);
      if (cols.length === 2) {
        const A = Math.min(w / 2 - (cols[0].offsetLeft + cols[0].offsetWidth), cols[1].offsetLeft - w / 2) - 18;
        // a side card sits R behind the front, shrunk by p / (p + R)
        if (A > pw && p > A) R = Math.max(190, Math.min(R, p * (A - pw * 0.62) / (p - A)));
      }
    }
    // phones: side cards stay on screen instead of being cut off at the edges
    // (a side card sits R behind the front, so it is drawn p / (p + R) size)
    if (w < 720 && posters.length) {
      const pw = posters[0].offsetWidth, k = q => q * p / (p + q);
      let r = R; while (r > 90 && k(r) + pw * 0.5 * p / (p + r) > w / 2 - 6) r -= 4;
      R = Math.max(90, r);
    }
    // the photo sits at the centre of the spiral (R behind the front), so it
    // is drawn larger to make up for perspective shrinking it
    core.style.height = Math.round(h * (w < 720 ? 0.66 : 0.78) * (p + R) / p) + 'px';
    core.style.transform = `translate(-50%,-46%) translateZ(${-R}px)`;
  };
  const keyframes = () => {
    const K = 120, out = [];
    for (let j = 0; j <= K; j++) {
      const sp = (j / K) * TAU, t = sp * 2, s = Math.sin(t), c = Math.cos(t);
      out.push({
        offset: j / K,
        transform: `translate3d(${(R * s).toFixed(2)}px,${(lift + Math.cos(sp) * amp).toFixed(2)}px,${(R * c - R).toFixed(2)}px) rotateY(${(s * 38).toFixed(2)}deg)`,
        opacity: (0.3 + 0.35 * (c + 1)).toFixed(3),
      });
    }
    return out;
  };
  measure();
  const anims = slots.map((s, i) => {
    const a = s.animate(keyframes(), { duration: PERIOD, iterations: Infinity, easing: 'linear' });
    // spread the cards evenly along the loop; start many loops in, so spinning
    // backwards (scrolling up, dragging right) never runs the clock below zero
    a.currentTime = (1000 + i / N) * PERIOD;
    return a;
  });
  const refit = () => { measure(); const kf = keyframes(); anims.forEach(a => a.effect.setKeyframes(kf)); };
  let refitT = 0;
  addEventListener('resize', () => { clearTimeout(refitT); refitT = setTimeout(refit, 120); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refit);
  addEventListener('load', refit);
  core.classList.add('placed'); // the photo and the cards are placed before the first paint, so nothing slides in

  // cards fly out from behind the photo on load
  if (!reduce) posters.forEach((el, i) => el.querySelectorAll('.op-media, .op-body').forEach(part => part.animate(
    [{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'none' }],
    { duration: 1300, delay: 80 + i * 35, easing: 'cubic-bezier(.2,.75,.2,1)', fill: 'backwards' })));

  // ---- speed control: only runs while the speed is changing ----
  let paused = reduce, hovering = false, dragging = false, visible = true, fade = 0;
  let rate = reduce ? 0 : 1, vel = 0, boost = 0, raf = 0, last = 0;
  const setRate = r => { if (Math.abs(r - (anims[0].playbackRate || 0)) > 0.0005) anims.forEach(a => a.updatePlaybackRate(r)); };
  if (reduce) anims.forEach(a => a.updatePlaybackRate(0));
  function frame(now) {
    raf = 0;
    const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
    const target = paused || hovering || dragging || !visible || fade >= 0.999 ? 0 : 1;
    rate += (target - rate) * Math.min(1, dt * 2.2);
    if (Math.abs(target - rate) < 0.002) rate = target;
    if (!dragging) { vel *= Math.pow(0.08, dt); if (Math.abs(vel) < 0.0005) vel = 0; }
    boost *= Math.pow(0.15, dt); if (Math.abs(boost) < 0.0005) boost = 0;
    setRate(dragging ? 0 : rate + (vel + boost) / BASE);
    if (anims[0].currentTime < 10 * PERIOD) anims.forEach(x => { x.currentTime += 1000 * PERIOD; });
    if (rate !== target || vel || boost) loop(); else last = 0;
  }
  const loop = () => { if (!raf) raf = requestAnimationFrame(frame); };

  document.addEventListener('hero:fade', e => {
    fade = e.detail;
    ring.style.setProperty('--fade', fade.toFixed(3));
    cards.classList.toggle('gone', fade >= 0.999);
    cards.classList.toggle('fading', fade > 0.5);
    loop();
  });
  if ('IntersectionObserver' in window) {
    // Off screen the cards are hidden as well as stopped, so the browser can
    // drop their layers; coming back, the path is re-applied, which has the
    // browser rebuild every card's layer. (Phones could otherwise come back
    // to an orbit with only one card still drawn.)
    let wasOff = false;
    new IntersectionObserver(es => es.forEach(e => {
      visible = e.isIntersecting;
      cards.classList.toggle('off', !visible);
      if (!visible) wasOff = true;
      else if (wasOff) { wasOff = false; refit(); }
      loop();
    }), { rootMargin: '100px' }).observe(box);
    addEventListener('pageshow', e => { if (e.persisted) refit(); });   // back/forward cache
  }

  // scroll adds spin (skipped under reduced motion)
  let lastY = scrollY;
  addEventListener('scroll', () => {
    const dy = scrollY - lastY; lastY = scrollY;
    if (!visible || reduce || fade >= 0.999) return;
    boost = Math.max(-0.8, Math.min(0.8, boost + dy * 0.0012));
    loop();
  }, { passive: true });

  // drag to spin, with a little inertia; a drag never counts as a click
  let startX = 0, prevX = 0, prevT = 0, moved = 0, pid = null;
  const shift = da => { const d = da * MS_PER_RAD; anims.forEach(a => { a.currentTime = 1000 * PERIOD + (((a.currentTime + d) % PERIOD) + PERIOD) % PERIOD; }); };
  box.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    pid = e.pointerId; startX = prevX = e.clientX; prevT = performance.now(); moved = 0; vel = 0;
  });
  box.addEventListener('pointermove', e => {
    if (e.pointerId !== pid) return;
    const dx = e.clientX - prevX, now = performance.now();
    moved = Math.max(moved, Math.abs(e.clientX - startX));
    if (!dragging && moved > 6) { dragging = true; box.classList.add('dragging'); try { box.setPointerCapture(pid); } catch (_) {} loop(); }
    if (dragging) {
      const da = dx / R;
      shift(da);
      vel = da / Math.max(0.008, (now - prevT) / 1000) * 0.6;
    }
    prevX = e.clientX; prevT = now;
  });
  const end = e => {
    if (e.pointerId !== pid) return;
    pid = null;
    if (dragging) { dragging = false; box.classList.remove('dragging'); if (reduce || performance.now() - prevT > 90) vel = 0; loop(); }
  };
  box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);
  box.addEventListener('click', e => { if (moved > 6) { e.stopPropagation(); e.preventDefault(); moved = 0; } }, true);

  // slow down under the pointer so a poster is easy to click
  box.addEventListener('pointerover', e => { if (e.pointerType === 'mouse' && e.target.closest('.orbit-poster')) { hovering = true; loop(); } });
  box.addEventListener('pointerout', e => { if (e.pointerType === 'mouse' && !e.relatedTarget?.closest?.('.orbit-poster')) { hovering = false; loop(); } });

  // keyboard: a focused poster holds still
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
    ? `<div class="media pd-media"${galleryAttrs(g, `Open the photos of ${p.title}`)}>${imgs.map((src, j) => `<div class="slide${j === 0 ? ' active' : ''}"><img ${j === 0 ? 'src' : 'data-src'}="${esc(src)}" alt="${esc(p.title)}, photo ${j + 1}" decoding="async"${j === 0 ? ' fetchpriority="high"' : ''}></div>`).join('')}</div>`
    : `<div class="media pd-media"><div class="ph">${ICONS.image}<span>Photos coming soon</span></div></div>`;

  const coverMedia = $('pdCover').querySelector('.media');
  if (coverMedia) photoCycler(coverMedia, Array.from(coverMedia.querySelectorAll('.slide')), { interval: 1500, onIndex: i => { coverMedia.dataset.current = i; } });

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
    ${(p.stack || []).length ? `<div class="pd-block"><span class="k">Built with</span><div class="chip-row">${p.stack.map(t => `<span class="chip">${esc(t)}</span>`).join('')}</div></div>` : ''}
    ${links ? `<div class="pd-links">${links}</div>` : ''}`;

  // the richer write-up taken from the project's README
  const sec = (title, body, cls = '') => `<div class="pd-sec ${cls}"><h2 class="pd-h2">${title}</h2>${body}</div>`;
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
  if (notes.length) parts.push(`<div class="pd-notes card">${notes.join('')}</div>`);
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
  bg.innerHTML = '<span class="sb-blob b1"></span><span class="sb-blob b2"></span><span class="sb-blob b3"></span><div class="sb-grid"></div>';
  document.body.prepend(bg);
  // (the red glow that used to follow the mouse is gone; the cursor itself is a CSS reticle)
  // CRT / VHS texture on top of everything: film grain, scanlines, soft vignette
  const tex = document.createElement('div');
  tex.className = 'crt-tex'; tex.setAttribute('aria-hidden', 'true');
  tex.innerHTML = '<span class="ct-grain"></span><span class="ct-lines"></span><span class="ct-vig"></span>';
  document.body.append(tex);

  // ...except over project photos: the texture gets a mask with a hole cut
  // out for every project photo on screen (orbit cards, project cards,
  // project page photos). The orbit cards move, so holes follow each frame
  // while any are on screen.
  // Mubin's own portrait is cut out in its exact shape (the photo's own
  // transparency is the mask), so no lines run across it either.
  //
  // Phones and touch screens get no grain or scanlines at all (CSS hides
  // them): on high-density screens the 1px lines shimmer over photos, and the
  // full-screen layers cost too much GPU memory next to the spinning cards.
  // There is nothing to cut out there, so this whole loop is skipped.
  const PHONE = matchMedia('(max-width: 960px), (pointer: coarse)');
  const PHOTO_SEL = '.orbit-poster, #projectGrid .media, .pd-media, .pd-thumb, .orbit-me';
  const FULL = 'linear-gradient(#000 0 0)';
  let last = '', raf = 0;
  // A photo counts only while it can actually be seen: its own opacity times
  // every ancestor's (the orbit fades out as a whole when the About and
  // certificate stages come in), and not visibility:hidden. Otherwise the
  // faded cards kept punching texture-free holes that drifted round the
  // screen behind the certificates.
  function shown(el) {
    if (el.checkVisibility && !el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return false;
    let o = 1;
    for (let e = el; e && e !== document.body; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (cs.visibility === 'hidden' || cs.display === 'none') return false;
      o *= parseFloat(cs.opacity);
      if (o < 0.05) return false;
    }
    return true;
  }
  function cut() {
    raf = 0;
    if (PHONE.matches) { if (last) { last = ''; tex.style.maskImage = tex.style.webkitMaskImage = ''; } return; }
    const vw = innerWidth, vh = innerHeight, imgs = [FULL], pos = ['0 0'], size = ['100% 100%'];
    let moving = false;
    document.querySelectorAll(PHOTO_SEL).forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2 || r.bottom <= 0 || r.top >= vh || r.right <= 0 || r.left >= vw) return;
      if (!shown(el)) return;
      if (el.classList.contains('orbit-poster')) moving = true;
      imgs.push(el.tagName === 'IMG' ? `url("${el.currentSrc || el.src}")` : FULL);
      pos.push(`${Math.round(r.left)}px ${Math.round(r.top)}px`);
      size.push(`${Math.round(r.width)}px ${Math.round(r.height)}px`);
    });
    const key = pos.join(',') + '|' + size.join(',');
    if (key !== last) {
      last = key;
      const st = tex.style;
      if (imgs.length === 1) { st.maskImage = st.webkitMaskImage = ''; }
      else {
        const comp = imgs.map((_, i) => i === 0 ? 'subtract' : 'add').join(',');
        const wcomp = imgs.map((_, i) => i === 0 ? 'source-out' : 'source-over').join(',');
        st.maskImage = st.webkitMaskImage = imgs.join(',');
        st.maskPosition = st.webkitMaskPosition = pos.join(',');
        st.maskSize = st.webkitMaskSize = size.join(',');
        st.maskRepeat = st.webkitMaskRepeat = 'no-repeat';
        st.maskComposite = comp; st.webkitMaskComposite = wcomp;
      }
    }
    if (moving && !document.hidden) raf = requestAnimationFrame(cut);
    else if (imgs.length > 1) setTimeout(kick, 400);   // catch cards that slide in or resize
  }
  const kick = () => { if (!raf && !(PHONE.matches && !last)) raf = requestAnimationFrame(cut); };
  PHONE.addEventListener('change', () => { if (!raf) raf = requestAnimationFrame(cut); });
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', kick);
  document.addEventListener('visibilitychange', kick);
  new MutationObserver(kick).observe(document.body, { childList: true, subtree: true });
  addEventListener('load', kick);
  // photos that fade in (scroll reveals, page entrance) only count once
  // they're visible, so look again when a fade finishes
  document.addEventListener('transitionend', kick, true);
  document.addEventListener('animationend', kick, true);
  setTimeout(kick, 300);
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


/* ---------- home: pinned hero that hands over to the About stage ---------- */
// On wide screens the opening screen stays put while you scroll: the photo,
// the name, the badge and Get in touch hold still, the spinning cards, stats
// and skills drift away, and the About text and fact boxes come in beside
// the photo. After that the page scrolls on as normal. Phones and reduced
// motion keep the ordinary layout with the About section below.
(function initAboutStage() {
  const pin = $('heroPin'), stage = $('aboutStage');
  if (!pin || !stage || typeof DATA === 'undefined') return;
  const about = DATA.about || {};
  $('asBio').textContent = about.bio || '';
  $('heroNameTag').textContent = (DATA.hero && DATA.hero.tagline) || '';
  $('asExp').innerHTML = (about.experience || []).map((e, i) =>
    `<li style="--i:${i}">${expIcon(e)}<span class="t">${esc(e.title)}</span><span class="s">${esc(e.sub)}</span></li>`).join('');
  $('asFacts').innerHTML = (about.facts || []).map((f, i) =>
    `<div class="as-fact" style="--i:${i}"><span class="k">${factIcon(f)}${esc(f.k)}</span><span class="v">${esc(f.v)}</span></div>`).join('');
  // competitions & certificates: one looping rail that slides behind the photo
  const awTrack = $('awTrack');
  if (awTrack) {
    const items = (DATA.competitions || []).filter(c => c.images && c.images.length);
    const gal = items.map(c => registerGallery(c.images, c.title));
    const card = (c, dup, i) => `<div class="aw-card"${dup ? ' aria-hidden="true" tabindex="-1" data-gallery="' + gal[i] + '"' : galleryAttrs(gal[i], 'View ' + c.title + ' certificate')}>
      <span class="aw-media">${imgTag(c.images[0], dup ? '' : c.title)}</span>
      <span class="aw-body"><span class="aw-place">${esc([c.place, c.year].filter(Boolean).join(' · '))}</span><span class="aw-title">${esc(c.title)}</span><span class="aw-org">${esc(c.org || '')}</span></span></div>`;
    awTrack.innerHTML = items.map((c, i) => card(c, false, i)).join('') + items.map((c, i) => card(c, true, i)).join('');
    awTrack.style.setProperty('--n', items.length);
  }
  const header = document.querySelector('.site-header');
  const wide = matchMedia('(min-width: 961px)');
  let on = false, raf = 0, lastFade = -1;
  const clamp01 = v => Math.max(0, Math.min(1, v));
  // eased, slightly damped progress so wheel steps glide instead of jumping
  const ease = v => v * v * (3 - 2 * v);
  let ps = -1, lastT = 0;
  function update(t) {
    raf = 0;
    if (!on) return;
    const top = pin.offsetTop, run = pin.offsetHeight - innerHeight;
    const target = clamp01((scrollY - top) / Math.max(1, run));
    const dt = lastT && t ? Math.min(.05, (t - lastT) / 1000) : .016; lastT = t || 0;
    ps = ps < 0 ? target : ps + (target - ps) * Math.min(1, dt * 12);
    if (Math.abs(target - ps) < .0004) ps = target;
    const p = ps;
    // timings in vh of the pinned run (280vh): hero out 0-56, About in 48-112,
    // About out 150-186 (pushed left by the wipe), photo out 150-170,
    // certificates wipe in from the right 158-200, short hold, then the name
    // (204-232) and certificates (230-272) hand over to the contact box
    const v = p * run / Math.max(1, innerHeight) * 100, seg = (a, b) => clamp01((v - a) / (b - a));
    const out = ease(seg(0, 56)), aboutOut = ease(seg(150, 186));
    const inn = ease(seg(48, 112)) * (1 - aboutOut);
    const photo = ease(seg(150, 170));
    const aw = seg(158, 200), awE = ease(aw);
    // the name steps aside first (204-232) as the contact box starts to rise
    // under it; then the certificates hand over to the box (230-272), which
    // ends up centred as the pin releases, so there is never an empty screen
    const nm = ease(seg(204, 232));
    const cta = ease(seg(230, 272));
    pin.style.setProperty('--nm', nm.toFixed(4));
    pin.style.setProperty('--cta', cta.toFixed(4));
    pin.style.setProperty('--out', out.toFixed(4));
    pin.style.setProperty('--in', inn.toFixed(4));
    pin.style.setProperty('--ph', photo.toFixed(4));
    pin.style.setProperty('--aw', awE.toFixed(4));
    pin._aw = awE; pin._cta = cta; // read by the certificate strip each frame without forcing a style recalc
    pin.style.setProperty('--ao', aboutOut.toFixed(4));
    pin.style.setProperty('--tw', Math.sin(Math.PI * awE).toFixed(4)); // wipe edge glow, only mid-transition
    pin.classList.toggle('hero-out', out > 0.5);
    pin.classList.toggle('about-in', inn > 0.5);
    pin.classList.toggle('aw-in', awE > 0.5);
    pin.classList.toggle('aw-wiping', awE > 0.0005 && awE < 0.9995); // clip and wipe edge only while it moves, so the settled strip stays cheap to draw
    if (Math.abs(out - lastFade) > 0.001) { lastFade = out; document.dispatchEvent(new CustomEvent('hero:fade', { detail: out })); }
    // the header holds with the pinned screen, then leaves with it
    if (header) header.style.transform = `translateY(${-Math.max(0, scrollY - (top + run))}px)`;
    if (ps !== target) req();
  }
  const req = () => { if (!raf) raf = requestAnimationFrame(update); };
  function setMode() {
    const want = wide.matches && !reduceMotion();
    if (want === on) { req(); return; }
    on = want;
    document.documentElement.classList.toggle('pin-on', on);
    if (!on) {
      pin.style.removeProperty('--out'); pin.style.removeProperty('--in'); pin.style.removeProperty('--aw'); pin.style.removeProperty('--ph'); pin.style.removeProperty('--cta'); pin.style.removeProperty('--nm'); pin._aw = 0; pin.style.removeProperty('--ao'); pin.style.removeProperty('--tw'); ps = -1;
      pin.classList.remove('hero-out', 'about-in', 'aw-in', 'aw-wiping');
      if (header) header.style.transform = '';
      document.dispatchEvent(new CustomEvent('hero:fade', { detail: 0 })); lastFade = 0;
    }
    req();
  }
  setMode();
  wide.addEventListener('change', setMode);
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', req);
})();


/* ---------- home: certificates that twist past like paper (WebGL) ---------- */
// Each certificate is a soft sheet travelling right to left. Away from the
// centre the sheet twists around the horizontal axis and curls, so the row
// reads as a spiralling ribbon; hovering a sheet flattens it and shows it
// plainly. Falls back to the plain sliding row if WebGL isn't available.
(function initAwardsSpiral() {
  const stage = $('awardsStage'), wrap = $('awGl'), canvas = $('awCanvas'), pin = $('heroPin');
  if (!stage || !canvas || !pin || typeof DATA === 'undefined' || PHONE_HOME) return;
  const items = (DATA.competitions || []).filter(c => c.images && c.images.length);
  if (!items.length) return;
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false });
  if (!gl) return;
  stage.classList.add('aw-has-gl');
  const ticker = $('awTicker'), caption = $('awCaption');
  const tick = items.map(c => `${c.title.toUpperCase()} · ${(c.place || 'CERTIFICATE').toUpperCase()}`).join('  ✦  ') + '  ✦  ';
  ticker.textContent = tick + tick;

  const vs = `
attribute vec2 aPos;
uniform vec2 uRes; uniform float uCx, uCw, uCh, uFlat, uZ, uTwist, uT, uOy;
varying vec2 vUv; varying float vShade;
void main(){
  vUv = vec2(aPos.x + .5, .5 - aPos.y);
  float x = uCx + aPos.x * uCw, y = aPos.y * uCh;
  float flatZone = uCw * .55;
  float d = sign(x) * max(0., abs(x) - flatZone) / uCw;
  float th = d * uTwist * (1. - uFlat);
  th += sin(x * .004 + uT * .6) * .18 * (1. - uFlat) * clamp(abs(d), 0., 1.);
  float curl = clamp(abs(d), 0., 1.) * (1. - uFlat);
  float z = -curl * aPos.x * aPos.x * uCw * .55 + curl * sin(aPos.y * 3.1416) * uCh * .12;
  float c = cos(th), s = sin(th);
  vec3 p = vec3(x, y * c - z * s - uOy, y * s + z * c + uZ);
  vShade = abs(c);
  float D = (uRes.y * .5) / tan(radians(15.));
  float w = D - p.z;
  gl_Position = vec4(p.x * D / w / (uRes.x * .5), p.y * D / w / (uRes.y * .5), -p.z / (D * 4.), 1.);
}`;
  const fs = `
precision mediump float;
uniform sampler2D uTex; uniform float uHas, uHover, uVw; uniform vec2 uUvScale;
varying vec2 vUv; varying float vShade;
void main(){
  vec2 q = abs(vUv - .5) - (.5 - .035);
  if (length(max(q, 0.)) > .035) discard;
  vec2 uv = (vUv - .5) * uUvScale + .5;
  vec3 col = uHas > .5 ? texture2D(uTex, uv).rgb : vec3(.16, .07, .09);
  float sh = mix(.35, 1., vShade);
  if (!gl_FrontFacing) col = mix(vec3(.78, .74, .72), col * .5, .18);
  col *= sh;
  col += vec3(.9, .2, .25) * .08 * (1. - vShade);
  float ex = gl_FragCoord.x / uVw;               // soft fade at the left and right edges
  gl_FragColor = vec4(col, smoothstep(0., .1, ex) * (1. - smoothstep(.9, 1., ex)));
}`;
  const sh = (t, src) => { const o = gl.createShader(t); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
  let prog;
  try {
    prog = gl.createProgram();
    gl.attachShader(prog, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  } catch (e) { stage.classList.remove('aw-has-gl'); return; }
  gl.useProgram(prog);
  // a finely divided sheet so it can bend
  const SX = 48, SY = 18, verts = [], idx = [];
  for (let j = 0; j <= SY; j++) for (let i = 0; i <= SX; i++) verts.push(i / SX - .5, .5 - j / SY);
  for (let j = 0; j < SY; j++) for (let i = 0; i < SX; i++) { const a = j * (SX + 1) + i, b = a + 1, c = a + SX + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, 'aPos'); gl.enableVertexAttribArray(aPos); gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  const U = {}; ['uRes','uCx','uCw','uCh','uFlat','uZ','uTwist','uT','uOy','uTex','uHas','uHover','uUvScale','uVw'].forEach(n => U[n] = gl.getUniformLocation(prog, n));
  gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);

  const cards = items.map(c => ({ c, tex: null, aspect: 4 / 3, flat: 0, z: 0, gal: registerGallery(c.images, c.title) }));
  cards.forEach(card => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      card.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, card.tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      card.aspect = img.naturalWidth / img.naturalHeight;
    };
    img.onerror = () => { if (!img.dataset.full) { img.dataset.full = 1; img.src = card.c.images[0]; } };
    img.src = thumb(card.c.images[0]);
  });

  let W = 0, H = 0, oy = 0, cw = 300, ch = 216, gap = 360, offset = 0, speed = 70, vel = 70, last = 0, raf = 0, hover = -1, mx = -1e4, my = -1e4, scrollKick = 0, lastY = scrollY;
  function resize() {
    const r = wrap.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, document.documentElement.classList.contains('lite') ? 1 : 1.5);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    cw = Math.max(240, Math.min(380, W * .24)); ch = cw * .72; gap = cw * 1.16;
    // keep the sheets (even a hovered, enlarged one) clear of the caption
    // above them: nudge the strip down inside the canvas when they'd touch
    oy = 0;
    if (caption) {
      const c = caption.getBoundingClientRect();
      if (c.width) {
        const capBot = c.top + Math.max(c.height, 80) + 18 - r.top;
        const top = (H - ch * 1.24) / 2;
        oy = Math.max(0, Math.min(capBot - top, top - 6));
      }
    }
  }
  const wrapX = (x, L) => ((x % L) + L) % L;
  function setCaption(i) {
    if (!caption) return;
    const c = i >= 0 ? cards[i].c : null;
    const html = c ? `<span class="p">${esc([c.place, c.year].filter(Boolean).join(' · '))}</span><span class="t">${esc(c.title)}</span><span class="o">${esc(c.org || '')}</span>` : '';
    if (caption.dataset.i !== String(i)) { caption.dataset.i = i; caption.innerHTML = html; caption.classList.toggle('on', !!c); }
  }
  function frame(t) {
    raf = 0;
    const aw = typeof pin._aw === 'number' ? pin._aw : (parseFloat(getComputedStyle(pin).getPropertyValue('--aw')) || 0);
    if (aw <= .001 || pin._cta >= .999 || !document.documentElement.classList.contains('pin-on')) { last = 0; return; }
    const dt = last ? Math.min(.05, (t - last) / 1000) : 0; last = t;
    if (W === 0) resize();
    if (drag) vel = 0;                                   // the pointer moves the strip directly
    else {
      vel += ((hover >= 0 ? 0 : speed) - vel) * Math.min(1, dt * (Math.abs(vel) > speed * 1.5 ? 1.6 : 4));
      offset += (vel + scrollKick) * dt;
    }
    scrollKick *= Math.pow(.02, dt);
    // while the wipe brings the section in, the sheets ride in from the right with it
    const enter = (1 - aw) * W * .55;
    const L = gap * cards.length;
    // which sheet is under the pointer (centre line, pre-twist)
    let h = -1;
    const px = mx - W / 2, py = H / 2 - my + oy;
    cards.forEach((card, i) => {
      card.x = wrapX(i * gap - offset + L / 2, L) - L / 2 + enter;
      if (!drag && Math.abs(px - card.x) < cw * .55 && Math.abs(py) < ch * .6) h = i;
    });
    if (h !== hover) { hover = h; canvas.classList.toggle('on-sheet', h >= 0); }
    let near = 0; cards.forEach((c, i) => { if (Math.abs(c.x) < Math.abs(cards[near].x)) near = i; });
    setCaption(hover >= 0 ? hover : near);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform2f(U.uRes, W, H); gl.uniform1f(U.uVw, canvas.width); gl.uniform1f(U.uTwist, 1.25); gl.uniform1f(U.uT, t / 1000); gl.uniform1f(U.uOy, oy);
    const order = cards.map((c, i) => i).sort((a, b) => (a === hover) - (b === hover));
    order.forEach(i => {
      const card = cards[i], k = Math.min(1, dt * 7);
      card.flat += ((i === hover ? 1 : 0) - card.flat) * k;
      card.z += ((i === hover ? 60 : 0) - card.z) * k;
      const s = 1 + card.flat * .14;
      gl.uniform1f(U.uCx, card.x); gl.uniform1f(U.uCw, cw * s); gl.uniform1f(U.uCh, ch * s);
      gl.uniform1f(U.uFlat, card.flat); gl.uniform1f(U.uZ, card.z); gl.uniform1f(U.uHover, card.flat);
      const ca = cw / ch, ia = card.aspect;
      gl.uniform2f(U.uUvScale, ia > ca ? ca / ia : 1, ia > ca ? 1 : ia / ca);
      gl.uniform1f(U.uHas, card.tex ? 1 : 0);
      if (card.tex) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, card.tex); gl.uniform1i(U.uTex, 0); }
      gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_SHORT, 0);
    });
    loop();
  }
  const loop = () => { if (!raf) raf = requestAnimationFrame(frame); };
  addEventListener('resize', () => { resize(); loop(); });
  addEventListener('scroll', () => { const dy = scrollY - lastY; lastY = scrollY; scrollKick = Math.max(-900, Math.min(900, scrollKick + dy * 6)); loop(); }, { passive: true });
  // drag (mouse or touch) to pull the strip either way; it glides on and
  // then settles back to its own right-to-left drift. Vertical swipes still scroll.
  let drag = null, dragVel = 0, dragMoved = 0;
  canvas.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    e.stopPropagation();                                 // don't spin the hero cards underneath
    drag = { id: e.pointerId, x: e.clientX, t: performance.now() }; dragMoved = 0; dragVel = 0;
    try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    canvas.classList.add('dragging'); loop();
  });
  canvas.addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top;
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, now = performance.now(), dts = Math.max(.008, (now - drag.t) / 1000);
    offset -= dx; dragMoved += Math.abs(dx);
    dragVel = dragVel * .5 + (-dx / dts) * .5;
    drag.x = e.clientX; drag.t = now; loop();
  });
  const endDrag = e => {
    if (!drag || e.pointerId !== drag.id) return;
    if (performance.now() - drag.t > 90) dragVel = 0;    // held still before letting go: no fling
    vel = Math.max(-2600, Math.min(2600, dragVel));
    drag = null; canvas.classList.remove('dragging'); loop();
  };
  canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('pointerleave', () => { if (!drag) mx = my = -1e4; });
  canvas.addEventListener('click', e => { if (dragMoved > 6) { dragMoved = 0; e.preventDefault(); return; } if (hover >= 0) { if (window.openGallery) window.openGallery(cards[hover].gal, 0); else location.href = 'achievements.html'; } });
  resize(); loop();
})();


/* ---------- home: "Beyond the lab" opens from a small button ---------- */
(function initBeyond() {
  const btn = $('beyondToggle'), panel = $('beyondPanel');
  if (!btn || !panel) return;
  btn.addEventListener('click', () => {
    const open = btn.getAttribute('aria-expanded') !== 'true';
    btn.setAttribute('aria-expanded', String(open));
    if (open) { panel.hidden = false; requestAnimationFrame(() => panel.classList.add('open')); }
    else { panel.classList.remove('open'); setTimeout(() => { if (btn.getAttribute('aria-expanded') !== 'true') panel.hidden = true; }, 260); }
  });
})();


/* ---------- light mode for devices that can't keep up ---------- */
// Watches the frame rate for a few seconds after load (and again whenever the
// tab is shown). If frames regularly take much longer than a 60Hz frame, it
// adds html.lite: the CRT grain, the drifting glow blobs and
// the floating boxes stop, and the certificate canvas renders at 1x.
(function initLiteMode() {
  const root = document.documentElement;
  try { if (sessionStorage.getItem('mm-lite') === '1') { root.classList.add('lite'); return; } } catch (_) {}
  if (reduceMotion()) return;
  let ts = [], raf = 0, start = 0;
  function tick(t) {
    if (!start) start = t;
    ts.push(t);
    if (t - start < 3500) { raf = requestAnimationFrame(tick); return; }
    const d = ts.slice(1).map((x, i) => x - ts[i]).sort((a, b) => a - b);
    if (d.length < 10) return;
    const median = d[d.length >> 1], slow = d.filter(x => x > 34).length / d.length;
    if (median > 22 || slow > 0.12) {
      root.classList.add('lite');
      try { sessionStorage.setItem('mm-lite', '1'); } catch (_) {}
      dispatchEvent(new Event('resize'));   // the certificate canvas re-sizes at 1x
    }
  }
  const run = () => { if (document.hidden || root.classList.contains('lite')) return; ts = []; start = 0; cancelAnimationFrame(raf); setTimeout(() => { raf = requestAnimationFrame(tick); }, 1200); };
  if (document.readyState === 'complete') run(); else addEventListener('load', run);
})();


/* ---------- home header: View all projects, then Get in touch ---------- */
// Over the opening screen and the About stage the top-right button offers the
// projects; from the certificates onward it becomes Get in touch.
(function initHeaderSwap() {
  const box = $('headerCtaSwap'), pin = $('heroPin');
  if (!box) return;
  const proj = box.querySelector('.hc-projects'), cont = box.querySelector('.hc-contact'), about = $('about');
  let state = null, raf = 0;
  function set(contact) {
    if (contact === state) return; state = contact;
    box.classList.toggle('contact', contact);
    [[proj, !contact], [cont, contact]].forEach(([el, on]) => {
      if (on) { el.removeAttribute('aria-hidden'); el.removeAttribute('tabindex'); }
      else { el.setAttribute('aria-hidden', 'true'); el.setAttribute('tabindex', '-1'); }
    });
  }
  function check() {
    raf = 0;
    if (document.documentElement.classList.contains('pin-on') && pin) {
      set(pin.classList.contains('aw-in') || scrollY > pin.offsetTop + pin.offsetHeight - innerHeight);
    } else {
      const end = about && about.offsetHeight ? about : pin;   // phones: once the About section has scrolled by
      set(!!end && end.getBoundingClientRect().bottom < innerHeight * 0.35);
    }
  }
  const req = () => { if (!raf) raf = requestAnimationFrame(check); };
  addEventListener('scroll', req, { passive: true }); addEventListener('resize', req);
  // the pinned stage changes classes a frame after scrolling stops (eased progress)
  if (pin && 'MutationObserver' in window) new MutationObserver(req).observe(pin, { attributes: true, attributeFilter: ['class'] });
  check();
})();


/* ---------- "Who I am?" types itself out the first time it appears ---------- */
// The full text is laid out from the start (the untyped part is invisible),
// so the card never changes size while it types. A blinking cursor leads.
(function initTyping() {
  const reduce = reduceMotion();
  function prep(el) {
    const text = el.textContent;
    el.setAttribute('aria-label', text);
    el.innerHTML = '<span class="ty-done" aria-hidden="true"></span><span class="ty-cursor" aria-hidden="true"></span><span class="ty-rest" aria-hidden="true"></span>';
    const done = el.firstChild, rest = el.lastChild;
    rest.textContent = text;
    return { el, text, done, rest };
  }
  function type(t, cps, after) {
    t.el.classList.add('ty-on');
    let start = 0, shown = 0;
    function step(now) {
      if (!start) start = now;
      const n = Math.min(t.text.length, Math.floor((now - start) / 1000 * cps));
      if (n !== shown) { shown = n; t.done.textContent = t.text.slice(0, n); t.rest.textContent = t.text.slice(n); }
      if (n < t.text.length) requestAnimationFrame(step);
      else { t.el.classList.add('ty-end'); if (after) setTimeout(after, 250); }
    }
    requestAnimationFrame(step);
  }
  function setup(titleEl, bioEl, trigger) {
    if (!titleEl || !bioEl || reduce) return;
    let started = false, a = null, b = null;
    const go = () => {
      if (started) return; started = true;
      a = prep(titleEl); b = prep(bioEl);
      type(a, 16, () => { a.el.classList.add('ty-hide'); type(b, 75); });
    };
    trigger(go);
  }
  // wide screens: the pinned About stage
  const pin = $('heroPin');
  setup(document.querySelector('#aboutStage .as-title'), $('asBio'), go => {
    if (!pin) return;
    const t = document.querySelector('#aboutStage .as-title'), bio = $('asBio');
    let primed = false;
    const prime = () => { if (primed || !bio.textContent.trim()) return; primed = true; t.classList.add('ty-wait'); bio.classList.add('ty-wait'); };
    const check = () => {
      if (!document.documentElement.classList.contains('pin-on')) return;
      prime();
      if (pin.classList.contains('about-in')) { t.classList.remove('ty-wait'); bio.classList.remove('ty-wait'); go(); obs.disconnect(); }
    };
    const obs = new MutationObserver(check);
    obs.observe(pin, { attributes: true, attributeFilter: ['class'] });
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    check();
  });
  // phones / no pin: the About section, when it scrolls into view
  const about = $('about');
  // The title and bio are hidden straight away (not when typing starts), so
  // the full text never flashes up first while the section fades in and is
  // then wiped to be typed again. Typing starts when the bio itself is on
  // screen: the whole section can be taller than a phone screen, so a share
  // of it might never be visible at once.
  const aTitle = document.getElementById('aboutTitle'), aBio = $('bioText');
  setup(aTitle, aBio, go => {
    if (!about || !('IntersectionObserver' in window)) return;
    const pinned = () => document.documentElement.classList.contains('pin-on');
    if (!pinned() && aBio.textContent.trim()) { aTitle.classList.add('ty-wait'); aBio.classList.add('ty-wait'); }
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting && !pinned()) { aTitle.classList.remove('ty-wait'); aBio.classList.remove('ty-wait'); go(); io.disconnect(); }
    }), { threshold: 0, rootMargin: '0px 0px -12% 0px' });
    io.observe(aBio);
  });
})();


/* ---------- home on phones: projects and certificates as swipeable rows ---------- */
// Native horizontal scrolling with snap points: no animation runs, so it
// stays smooth on any phone, and the next card peeking in shows it swipes.
(function initPhoneRails() {
  if (!PHONE_HOME || typeof DATA === 'undefined') return;
  const work = $('mWorkRail');
  if (work) {
    work.innerHTML = DATA.projects.filter(p => (p.images || []).filter(Boolean).length).map(p => {
      const src = p.images.filter(Boolean)[0];
      const n = p.images.filter(Boolean).length;
      return `<a class="m-card" href="${projectUrl(p)}">
        <span class="m-media"><img src="${esc(orbitThumb(src))}" data-full="${esc(thumb(src))}" alt="" width="360" height="476" loading="lazy" decoding="async">${n > 1 ? `<span class="m-count">${ICONS.images}${n}</span>` : ''}</span>
        <span class="m-body"><span class="m-title">${esc(p.title)}</span><span class="m-sub">${esc((p.stack || []).slice(0, 2).join(' · '))}</span></span></a>`;
    }).join('');
  }
  const aw = $('mAwardsRail');
  if (aw) {
    aw.innerHTML = (DATA.competitions || []).filter(c => (c.images || []).filter(Boolean).length).map(c => {
      const imgs = c.images.filter(Boolean), g = registerGallery(imgs, c.title), win = isWin(c.place);
      return `<div class="m-cert"${galleryAttrs(g, 'View the ' + c.title + ' certificate')}>
        <span class="m-cmedia">${imgTag(imgs[0], '')}</span>
        <span class="m-cbody"><span class="m-place${win ? ' win' : ''}">${win ? ICONS.trophy : ICONS.award}${esc([c.place, c.year].filter(Boolean).join(' · '))}</span>
        <span class="m-title">${esc(c.title)}</span><span class="m-sub">${esc(c.org || '')}</span></span></div>`;
    }).join('');
  }
})();


/* ---------- home on phones: About facts and timeline arrive as you reach them ---------- */
// Each fact box and each timeline entry animates in when it scrolls onto the
// screen (not all at once when the section starts), a few at a time.
// Only opacity and transform move, so it stays smooth on phones.
(function initPhoneAboutMotion() {
  if (!PHONE_HOME || reduceMotion() || !('IntersectionObserver' in window)) return;
  const facts = $$('#factTable .fact-row'), exp = $$('#expList li'), list = $('expList');
  const items = [...facts, ...exp];
  if (!items.length) return;
  facts.forEach((el, i) => { el.classList.remove('stagger'); el.classList.add('m-anim', i % 2 ? 'from-r' : 'from-l'); });
  exp.forEach(el => { el.classList.remove('stagger'); el.classList.add('m-anim', 'from-tl'); });
  if (list) list.classList.add('m-line');
  let batch = 0, t = 0;
  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      if (e.target === list) { list.classList.add('m-in'); return; }
      e.target.style.setProperty('--d', (batch++ * 90) + 'ms');   // ones that arrive together follow each other
      e.target.classList.add('m-in');
    });
    clearTimeout(t); t = setTimeout(() => { batch = 0; }, 120);
  }, { threshold: 0.2, rootMargin: '0px 0px -8% 0px' });
  items.forEach(el => io.observe(el));
  if (list) io.observe(list);
})();
