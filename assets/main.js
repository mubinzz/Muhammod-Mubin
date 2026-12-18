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
  const core = ring.querySelector('.orbit-core');
  const stage = box.querySelector('.orbit-stage');
  // phones: just the photo; the projects are a swipeable row below (initPhoneRails)
  if (PHONE_HOME) { core.classList.add('placed'); return; }

  // the photo: drawn at the centre of the stage, a little back in depth
  const measure = () => {
    const w = box.clientWidth, h = box.clientHeight;
    const R = Math.min(w > 1900 ? 720 : 600, Math.max(190, w * 0.4));
    const P = parseFloat(getComputedStyle(stage).perspective) || 1200;
    core.style.height = Math.round(h * 0.78 * (P + R) / P) + 'px';
    core.style.transform = `translate(-50%,-46%) translateZ(${-R}px)`;
  };
  measure();
  addEventListener('resize', measure);
  core.classList.add('placed'); // placed before the first paint, so nothing slides in

  // The projects get a screen of their own (the second one): the photo and
  // the name step aside and the project cards flow right to left in two rows
  // at different speeds. Each row is one CSS animation over a doubled set of
  // cards, so it loops seamlessly and runs on the compositor; hovering a row
  // holds it still, and it only runs while that screen is showing.
  const flow = document.createElement('div');
  flow.className = 'pj-flow';
  const card = (p, i, dup) => {
    const imgs = p.images.filter(Boolean);
    return `<a class="orbit-poster pj-card" href="${esc(projectUrl(p))}"${dup ? ' tabindex="-1" aria-hidden="true"' : ''} draggable="false"><span class="op-media">${imgs.map((src, j) => `<img class="op-slide${j === 0 ? ' active' : ''}" src="${esc(orbitThumb(src))}" data-full="${esc(thumb(src))}" alt="" width="360" height="476" loading="lazy" decoding="async" draggable="false">`).join('')}</span><span class="op-body"><span class="op-title">${esc(p.title)}</span></span></a>`;
  };
  const half = Math.ceil(items.length / 2);
  const rows = [items.slice(0, half), items.slice(half)].filter(r => r.length);
  flow.innerHTML = rows.map((r, k) => {
    const set = r.map((p, i) => card(p, i, false)).join(''), dup = r.map((p, i) => card(p, i, true)).join('');
    return `<div class="pj-row" style="--dur:${(r.length * (k ? 7.5 : 6)).toFixed(1)}s"><div class="pj-track">${set}${dup}${set.replace(/<a class="orbit-poster pj-card"/g, '<a class="orbit-poster pj-card" tabindex="-1" aria-hidden="true"')}${dup}</div></div>`;
  }).join('');
  box.appendChild(flow);
  flow.querySelectorAll('.pj-card').forEach(el => photoCycler(el.querySelector('.op-media'), Array.from(el.querySelectorAll('.op-slide')), { interval: 1200 }));
  // a drag on the rows never counts as a click
  flow.addEventListener('dragstart', e => e.preventDefault());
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
  // CRT / VHS texture in the background: film grain, scanlines, soft vignette
  const tex = document.createElement('div');
  tex.className = 'crt-tex'; tex.setAttribute('aria-hidden', 'true');
  tex.innerHTML = '<span class="ct-grain"></span><span class="ct-lines"></span><span class="ct-vig"></span>';
  document.body.append(tex);

  // It sits behind every bit of content (only the moving background is
  // under it), so photos, cards and text are never covered by the lines.
})();


/* ---------- hero stats: 3D cards tilt toward the pointer ---------- */
(function initStat3D() {
  if (!matchMedia('(min-width: 961px) and (hover: hover) and (pointer: fine)').matches || reduceMotion()) return;
  // stat cards (left, base turn +22deg); the skills column is warped as one plane in CSS
  [['heroStats', '.hero-stat', 22, 18]].forEach(([id, sel, base, tilt]) => {
    const list = $(id); if (!list) return;
    list.addEventListener('pointermove', e => {
      const card = e.target.closest(sel); if (!card) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.style.setProperty('--ty', (x * 26 - base).toFixed(1) + 'deg');   // turns to face you while hovered
      card.style.setProperty('--tx', (-y * tilt).toFixed(1) + 'deg');
    });
    list.addEventListener('pointerout', e => {
      const card = e.target.closest(sel);
      if (card && !card.contains(e.relatedTarget)) { card.style.removeProperty('--ty'); card.style.removeProperty('--tx'); }
    });
  });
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
    // timings in vh of the pinned run (350vh):
    //   1. hero: photo (1.3x), name, stats and skills; a short scroll (0-40)
    //      zooms the photo back to 1x while the stats and skills leave
    //   2. About comes in around the photo 18-62, out 100-128 (photo out 100-122)
    //   3. projects: the cards flow in 112-150, then lift up and away 180-204
    //   4. a clear change of scene: the certificates rise in from below 204-238
    //      with their heading and caption, short hold, then hand over to the
    //      contact box 288-330. The name leaves as the projects come (108-136) and
    //      stays away from then on.
    const v = p * run / Math.max(1, innerHeight) * 100, seg = (a, b) => clamp01((v - a) / (b - a));
    const out = ease(seg(0, 40)), aboutOut = ease(seg(100, 128));
    const inn = ease(seg(18, 62)) * (1 - aboutOut);
    const pjOut = ease(seg(180, 204)), pj = ease(seg(112, 150)) * (1 - pjOut);
    const photo = ease(seg(100, 122));
    const aw = seg(204, 238), awE = ease(aw);
    const nm = ease(seg(108, 136));
    const cta = ease(seg(288, 330));
    pin.style.setProperty('--pj', pj.toFixed(4)); pin._pj = pj; pin.style.setProperty('--pjo', pjOut.toFixed(4));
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
    // (the red right-to-left wipe was replaced by a soft crossfade; aw-wiping stays off)
    // the project cards show only on the projects screen
    const cf = 1 - pj;
    if (Math.abs(cf - lastFade) > 0.001 || (cf === 1 && lastFade !== 1)) { lastFade = cf; document.dispatchEvent(new CustomEvent('hero:fade', { detail: cf })); }
    pin.classList.toggle('pj-in', pj > 0.5);
    pin.classList.toggle('pj-on', pj > 0.001);   // the rows only run while the projects screen shows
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
      pin.style.removeProperty('--out'); pin.style.removeProperty('--in'); pin.style.removeProperty('--aw'); pin.style.removeProperty('--ph'); pin.style.removeProperty('--cta'); pin.style.removeProperty('--nm'); pin.style.removeProperty('--pj'); pin.style.removeProperty('--pjo'); pin.classList.remove('pj-in', 'pj-on'); pin._aw = 0; pin.style.removeProperty('--ao'); pin.style.removeProperty('--tw'); ps = -1;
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
// The bending-paper strip: sheets drift right to left and twist around the
// horizontal axis; hovering one flattens it and names it in the caption.
// Used for the certificates and for the projects screen.
// items: [{ src, full, p, t, o, tick }]; vis(): how far the screen is in
// (0 hides and stops it); enterOf(): 0..1, sheets ride in from the right
// while it rises; onOpen(i): a click on sheet i.
// Optional: speed (px/s drift), ratio (sheet height / width), compose(img, item, i, n)
// returns a canvas drawn as the sheet's face, and item.srcs lists extra photos
// that wipe in one after another while the sheet is hovered.
function makeSheets({ stage, wrap, canvas, ticker, caption, items, vis, enterOf, onOpen, speed: baseSpeed = 70, ratio = .72, compose = null, cycle = 1300, bend = 1, padBottom = 0 }) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: true, premultipliedAlpha: false });
  if (!gl) return false;
  stage.classList.add('aw-has-gl');
  if (ticker) { const tick = items.map(c => c.tick).join('  ✦  ') + '  ✦  '; ticker.textContent = tick + tick; }

  const vs = `
attribute vec2 aPos;
uniform vec2 uRes; uniform float uCx, uCw, uCh, uFlat, uZ, uTwist, uT, uOy, uBend;
varying vec2 vUv; varying float vShade;
void main(){
  vUv = vec2(aPos.x + .5, .5 - aPos.y);
  float x = uCx + aPos.x * uCw, y = aPos.y * uCh;
  float flatZone = uCw * .55;
  float d = sign(x) * max(0., abs(x) - flatZone) / uCw;
  float th = d * uTwist * (1. - uFlat) * uBend;
  th += sin(x * .004 + uT * .6) * .18 * (1. - uFlat) * clamp(abs(d), 0., 1.) * uBend;
  float curl = clamp(abs(d), 0., 1.) * (1. - uFlat) * uBend;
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
uniform sampler2D uTex, uTexB; uniform float uHas, uHover, uVw, uWipe; uniform vec2 uUvScale;
varying vec2 vUv; varying float vShade;
void main(){
  vec2 q = abs(vUv - .5) - (.5 - .035);
  if (length(max(q, 0.)) > .035) discard;
  vec2 uv = (vUv - .5) * uUvScale + .5;
  vec3 col = uHas > .5 ? texture2D(uTex, uv).rgb : vec3(.16, .07, .09);
  if (uWipe >= 0.) {                             // next photo wipes in from the left behind a red light
    if (vUv.x < uWipe) col = texture2D(uTexB, uv).rgb;
    col += vec3(1., .22, .28) * smoothstep(.07, 0., abs(vUv.x - uWipe)) * .85;
  }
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
  } catch (e) { stage.classList.remove('aw-has-gl'); return false; }
  gl.useProgram(prog);
  // a finely divided sheet so it can bend
  const SX = 48, SY = 18, verts = [], idx = [];
  for (let j = 0; j <= SY; j++) for (let i = 0; i <= SX; i++) verts.push(i / SX - .5, .5 - j / SY);
  for (let j = 0; j < SY; j++) for (let i = 0; i < SX; i++) { const a = j * (SX + 1) + i, b = a + 1, c = a + SX + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(verts), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(idx), gl.STATIC_DRAW);
  const aPos = gl.getAttribLocation(prog, 'aPos'); gl.enableVertexAttribArray(aPos); gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  const U = {}; ['uBend','uRes','uCx','uCw','uCh','uFlat','uZ','uTwist','uT','uOy','uTex','uTexB','uHas','uHover','uUvScale','uVw','uWipe'].forEach(n => U[n] = gl.getUniformLocation(prog, n));
  gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);

  const cards = items.map(c => ({ c, srcs: c.srcs && c.srcs.length ? c.srcs : [{ src: c.src, full: c.full }], texs: [], tex: null, aspect: 4 / 3, flat: 0, z: 0, cur: 0, to: -1, wipe: -1, shownAt: 0 }));
  const fontsReady = compose && document.fonts ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2500))]) : Promise.resolve();
  function loadTex(card, k) {
    if (card.texs[k] !== undefined) return;
    card.texs[k] = null;                                 // loading
    const s = card.srcs[k], img = new Image();
    img.decoding = 'async';
    img.onload = () => fontsReady.then(() => {
      const face = compose ? compose(img, card.c, k, card.srcs.length) : img;
      const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, face);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      card.texs[k] = tex;
      if (k === 0) { card.tex = tex; card.aspect = (face.naturalWidth || face.width) / (face.naturalHeight || face.height); }
      loop();
    });
    img.onerror = () => { if (!img.dataset.full && s.full) { img.dataset.full = 1; img.src = s.full; } };
    img.src = s.src;
  }
  cards.forEach(card => loadTex(card, 0));

  let W = 0, H = 0, oy = 0, cw = 300, ch = 216, gap = 360, offset = 0, speed = baseSpeed, vel = baseSpeed, press = -1, last = 0, raf = 0, hover = -1, mx = -1e4, my = -1e4, scrollKick = 0, lastY = scrollY;
  function resize() {
    const r = wrap.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, document.documentElement.classList.contains('lite') ? 1 : 1.5);
    W = r.width; H = r.height;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    if (ratio > 1) { ch = Math.max(280, Math.min(H * .76, W * .255, 460)); cw = ch / ratio; gap = cw * 1.18; }
    else { cw = Math.max(240, Math.min(380, W * .24)); ch = cw * ratio; gap = cw * 1.16; }
    // keep the sheets (even a hovered, enlarged one) clear of the caption
    // above them: nudge the strip down inside the canvas when they'd touch
    oy = 0;
    if (caption && padBottom) {
      // centre the strip in the space between the caption and the hint below
      const c = caption.getBoundingClientRect();
      if (c.width) {
        const capBot = Math.max(0, c.top - r.top + Math.max(c.height, 84) + 10);
        oy = Math.max(0, (capBot + H - padBottom) / 2 - H / 2);
      }
    } else if (caption) {
      const c = caption.getBoundingClientRect();
      if (c.width) {
        const capBot = c.top + Math.max(c.height, 80) + 18 - r.top;
        const top = (H - ch * 1.14 - 20) / 2;
        oy = Math.max(0, Math.min(capBot - top, top - 6));
      }
    }
  }
  const wrapX = (x, L) => ((x % L) + L) % L;
  function setCaption(i) {
    if (!caption) return;
    const c = i >= 0 ? cards[i].c : null;
    const html = c ? `<span class="p">${esc(c.p || '')}</span><span class="t">${esc(c.t)}</span><span class="o">${esc(c.o || '')}</span>` : '';
    if (caption.dataset.i !== String(i)) { caption.dataset.i = i; caption.innerHTML = html; caption.classList.toggle('on', !!c); }
  }
  function frame(t) {
    raf = 0;
    if (!vis() || !document.documentElement.classList.contains('pin-on')) { last = 0; return; }
    const aw = enterOf();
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
    gl.uniform2f(U.uRes, W, H); gl.uniform1f(U.uVw, canvas.width); gl.uniform1f(U.uTwist, 1.25); gl.uniform1f(U.uT, t / 1000); gl.uniform1f(U.uOy, oy); gl.uniform1f(U.uBend, bend);
    const order = cards.map((c, i) => i).sort((a, b) => (a === hover) - (b === hover));
    order.forEach(i => {
      const card = cards[i], k = Math.min(1, dt * 7);
      card.flat += ((i === hover ? 1 : 0) - card.flat) * k;
      card.z += ((i === hover ? 60 : 0) - card.z) * k;
      // hovered: run through the photos, a new one every `cycle` ms; on leave, back to the cover
      if (card.srcs.length > 1) {
        const want = i === hover;
        if (card.wipe < 0) {
          let to = -1;
          if (want && t - card.shownAt > (card.cur === 0 && card.hoverAt && t - card.hoverAt < 400 ? 120 : cycle)) to = (card.cur + 1) % card.srcs.length;
          else if (!want && card.cur !== 0) to = 0;
          if (to >= 0) { loadTex(card, to); if (want) loadTex(card, (to + 1) % card.srcs.length); if (card.texs[to]) { card.to = to; card.wipe = 0; } }
        } else {
          card.wipe += dt / .55;
          if (card.wipe >= 1) { card.cur = card.to; card.tex = card.texs[card.cur]; card.wipe = -1; card.shownAt = t; }
        }
        if (want && !card.hoverOn) { card.hoverOn = true; card.hoverAt = t; card.shownAt = t; }
        if (!want) card.hoverOn = false;
      }
      const s = 1 + card.flat * .14;
      gl.uniform1f(U.uCx, card.x); gl.uniform1f(U.uCw, cw * s); gl.uniform1f(U.uCh, ch * s);
      gl.uniform1f(U.uFlat, card.flat); gl.uniform1f(U.uZ, card.z); gl.uniform1f(U.uHover, card.flat);
      const ca = cw / ch, ia = card.aspect;
      gl.uniform2f(U.uUvScale, ia > ca ? ca / ia : 1, ia > ca ? 1 : ia / ca);
      gl.uniform1f(U.uHas, card.tex ? 1 : 0);
      if (card.tex) { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, card.tex); gl.uniform1i(U.uTex, 0); }
      gl.uniform1f(U.uWipe, card.wipe >= 0 ? Math.min(1.08, card.wipe * 1.08) : -1);
      if (card.wipe >= 0) { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, card.texs[card.to]); gl.uniform1i(U.uTexB, 1); gl.activeTexture(gl.TEXTURE0); }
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
    press = hover; drag = { id: e.pointerId, x: e.clientX, t: performance.now() }; dragMoved = 0; dragVel = 0;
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
  canvas.addEventListener('click', e => { if (dragMoved > 6) { dragMoved = 0; e.preventDefault(); return; } const i = press >= 0 ? press : hover; press = -1; if (i >= 0) onOpen(i); });
  resize(); loop();
  return { kick: loop };
}

(function initAwardsSpiral() {
  const stage = $('awardsStage'), canvas = $('awCanvas'), pin = $('heroPin');
  if (!stage || !canvas || !pin || typeof DATA === 'undefined' || PHONE_HOME) return;
  const comps = (DATA.competitions || []).filter(c => c.images && c.images.length);
  if (!comps.length) return;
  const gal = comps.map(c => registerGallery(c.images, c.title));
  makeSheets({ stage, wrap: $('awGl'), canvas, ticker: $('awTicker'), caption: $('awCaption'),
    items: comps.map(c => ({ src: thumb(c.images[0]), full: c.images[0], p: [c.place, c.year].filter(Boolean).join(' · '), t: c.title, o: c.org,
      tick: `${c.title.toUpperCase()} · ${(c.place || 'CERTIFICATE').toUpperCase()}` })),
    vis: () => (pin._aw || 0) > .001 && !(pin._cta >= .999),
    enterOf: () => pin._aw || 0,
    onOpen: i => { if (window.openGallery) window.openGallery(gal[i], 0); else location.href = 'achievements.html'; } });
})();

// the projects screen: the same bending sheets, one per project
(function initProjectSheets() {
  const stage = $('pjStage'), canvas = $('pjCanvas'), pin = $('heroPin');
  if (!stage || !canvas || !pin || typeof DATA === 'undefined' || PHONE_HOME) return;
  const projs = DATA.projects.filter(p => (p.images || []).filter(Boolean).length);
  if (!projs.length) return;
  const RATIO = 1.25, FW = 600, FH = FW * RATIO;
  const css = getComputedStyle(document.documentElement);
  const accent = (css.getPropertyValue('--accent') || '').trim() || '#e5484d';
  // the face of each sheet: the photo, a translucent accent label strip with
  // the title (like the old cards), and a photo counter in the corner
  function compose(img, item, k, n) {
    const c = document.createElement('canvas'); c.width = FW; c.height = FH;
    const x = c.getContext('2d');
    x.fillStyle = '#141416'; x.fillRect(0, 0, FW, FH);
    const iw = img.naturalWidth, ih = img.naturalHeight, sc = Math.max(FW / iw, FH / ih);
    x.drawImage(img, (FW - iw * sc) / 2, (FH - ih * sc) / 2, iw * sc, ih * sc);
    // title, wrapped to two lines
    x.font = '600 38px Unbounded, "Segoe UI", sans-serif';
    const words = item.t.split(/\s+/), lines = [];
    let line = '';
    words.forEach(w => { const tt = line ? line + ' ' + w : w; if (x.measureText(tt).width > FW - 64 && line) { lines.push(line); line = w; } else line = tt; });
    if (line) lines.push(line);
    if (lines.length > 2) { lines.length = 2; while (x.measureText(lines[1] + '…').width > FW - 64 && lines[1].length) lines[1] = lines[1].slice(0, -1); lines[1] += '…'; }
    const stripH = 44 + lines.length * 48 + 18;
    const g = x.createLinearGradient(0, FH - stripH, 0, FH);
    x.save(); x.fillStyle = accent; x.globalAlpha = .78; x.fillRect(0, FH - stripH, FW, stripH); x.restore();
    g.addColorStop(0, 'rgba(0,0,0,.05)'); g.addColorStop(1, 'rgba(0,0,0,.42)');
    x.fillStyle = g; x.fillRect(0, FH - stripH, FW, stripH);
    x.fillStyle = 'rgba(255,255,255,.28)'; x.fillRect(0, FH - stripH, FW, 2);
    x.font = '500 20px "JetBrains Mono", ui-monospace, monospace';
    x.fillStyle = 'rgba(255,225,220,.9)'; x.textBaseline = 'alphabetic';
    x.fillText((item.p || 'Project').toUpperCase(), 32, FH - stripH + 40);
    x.font = '600 38px Unbounded, "Segoe UI", sans-serif'; x.fillStyle = '#fff';
    lines.forEach((l, j) => x.fillText(l, 32, FH - stripH + 40 + 50 + j * 48));
    if (n > 1) {
      const label = `${k + 1}/${n}`;
      x.font = '500 22px "JetBrains Mono", ui-monospace, monospace';
      const w = x.measureText(label).width + 28;
      x.fillStyle = 'rgba(10,10,11,.62)';
      x.beginPath(); (x.roundRect ? x.roundRect(FW - w - 22, 22, w, 40, 20) : x.rect(FW - w - 22, 22, w, 40)); x.fill();
      x.fillStyle = '#fff'; x.fillText(label, FW - w - 8, 49);
    }
    return c;
  }
  const ok = makeSheets({ stage, wrap: $('pjGl'), canvas, ticker: $('pjTicker'), caption: $('pjCaption'),
    speed: 70, ratio: RATIO, compose, cycle: 1200, bend: .3, padBottom: 40,
    items: projs.map(p => { const ims = p.images.filter(Boolean); return { srcs: ims.map(im => ({ src: thumb(im), full: im })), p: p.tag || '', t: p.title, o: (p.stack || []).join(' · '),
      tick: p.title.toUpperCase() }; }),
    vis: () => (pin._pj || 0) > .001,
    enterOf: () => pin._pj || 0,
    onOpen: i => { location.href = projectUrl(projs[i]); } });
  if (ok) document.documentElement.classList.add('pj-gl');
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
// projects (also on the projects screen); from the certificates onward it
// becomes Get in touch.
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
      set(pin.classList.contains('aw-in') || scrollY > pin.offsetTop + pin.offsetHeight - innerHeight);   // from the certificates on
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

  // Education and roles: each entry types itself in, the role first and
  // then where. The text is hidden until its turn and keeps its full size
  // while it types, so nothing below it moves.
  function typeEntry(li) {
    if (li.dataset.typed) return; li.dataset.typed = '1';
    const t = li.querySelector('.t'), sub = li.querySelector('.s');
    if (!t) return;
    t.classList.remove('ty-wait'); const a = prep(t);
    type(a, 42, () => {
      a.el.classList.add('ty-hide');
      if (!sub) return;
      sub.classList.remove('ty-wait'); const b = prep(sub); type(b, 95, () => b.el.classList.add('ty-hide'));
    });
    // the "where" line stays hidden (keeping its space) until the role is typed
    if (sub) sub.classList.add('ty-wait');
  }
  function holdEntries(list) {
    if (!list || reduce) return [];
    const lis = [...list.querySelectorAll('li')];
    lis.forEach(li => li.querySelectorAll('.t,.s').forEach(el => el.classList.add('ty-wait')));
    return lis;
  }
  // wide screens: the timeline on the pinned About stage, one after another
  const asLis = holdEntries($('asExp'));
  if (asLis.length && pin) {
    const check = () => {
      if (!document.documentElement.classList.contains('pin-on') || !pin.classList.contains('about-in')) return;
      obs.disconnect();
      asLis.forEach((li, i) => setTimeout(() => typeEntry(li), 250 + i * 420));
    };
    const obs = new MutationObserver(check);
    obs.observe(pin, { attributes: true, attributeFilter: ['class'] });
    check();
  }
  // phones / no pin: each entry types when it scrolls onto the screen
  const exLis = holdEntries($('expList'));
  if (exLis.length && 'IntersectionObserver' in window) {
    let batch = 0, bt = 0;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting || document.documentElement.classList.contains('pin-on')) return;
      io.unobserve(e.target);
      setTimeout(() => typeEntry(e.target), 200 + batch++ * 380);
      clearTimeout(bt); bt = setTimeout(() => { batch = 0; }, 150);
    }), { threshold: 0.2, rootMargin: '0px 0px -8% 0px' });
    exLis.forEach(li => io.observe(li));
  } else exLis.forEach(li => li.querySelectorAll('.ty-wait').forEach(el => el.classList.remove('ty-wait')));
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


/* ---------- home on phones: the rows flow right to left ---------- */
// Like the desktop strips, the project and certificate cards drift right to
// left in a loop (a CSS animation on the compositor, so it stays smooth). A
// finger on the row holds it; dragging sideways moves it, then it flows on.
// It only runs while the row is on screen. Reduced motion keeps the plain
// swipeable row.
(function initPhoneFlow() {
  if (!PHONE_HOME || reduceMotion()) return;
  [['mWorkRail', 34], ['mAwardsRail', 38]].forEach(([id, speed]) => {
    const rail = $(id);
    if (!rail || rail.children.length < 2) return;
    const items = [...rail.children];
    const off = document.createElement('div'), track = document.createElement('div');
    off.className = 'm-off'; track.className = 'm-track';
    items.forEach(el => track.appendChild(el));
    items.forEach(el => {   // a second copy makes the loop seamless
      const c = el.cloneNode(true);
      c.setAttribute('aria-hidden', 'true'); c.tabIndex = -1;
      c.querySelectorAll('a,[tabindex]').forEach(x => x.tabIndex = -1);
      if (c.matches('a')) c.tabIndex = -1;
      track.appendChild(c);
    });
    track.querySelectorAll('img[loading="lazy"]').forEach(img => img.loading = 'eager');
    off.appendChild(track); rail.appendChild(off);
    rail.classList.add('m-flow');
    let half = 0, offX = 0;
    const size = () => { half = track.scrollWidth / 2; if (half) track.style.setProperty('--dur', (half / speed).toFixed(1) + 's'); };
    size(); addEventListener('resize', size);
    // only while on screen
    if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => rail.classList.toggle('m-run', e.isIntersecting))).observe(rail);
    else rail.classList.add('m-run');
    // hold and drag
    let x0 = 0, y0 = 0, base = 0, drag = false, down = false, t = 0;
    const wrap = v => { if (!half) return v; v %= half; return v > 0 ? v - half : v; };
    rail.addEventListener('pointerdown', e => { down = true; drag = false; x0 = e.clientX; y0 = e.clientY; base = offX; clearTimeout(t); rail.classList.add('m-hold'); });
    rail.addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - x0;
      if (!drag && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(e.clientY - y0)) drag = true;
      if (drag) { offX = wrap(base + dx); off.style.setProperty('--off', offX + 'px'); }
    });
    const up = () => { if (!down) return; down = false; t = setTimeout(() => rail.classList.remove('m-hold'), 900); };
    rail.addEventListener('pointerup', up); rail.addEventListener('pointercancel', up); rail.addEventListener('pointerleave', up);
    rail.addEventListener('dragstart', e => e.preventDefault());   // links and photos must not start a native drag
    rail.addEventListener('click', e => { if (drag) { e.preventDefault(); e.stopPropagation(); drag = false; } }, true);
  });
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
