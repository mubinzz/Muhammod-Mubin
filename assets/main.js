
const ICONS = {
  external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><path d="M15 3h6v6M10 14L21 3"></path></svg>',
  play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M10 8l6 4-6 4V8z" fill="currentColor" stroke="none"></path></svg>',
  award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="5"></circle><path d="M8.5 12.5L7 22l5-3 5 3-1.5-9.5"></path></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 8l-9-5-9 5 9 5 9-5z"></path><path d="M3 8v8l9 5 9-5V8M12 13v8"></path></svg>',
  youtube: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="4"></rect><path d="M10 9l5 3-5 3V9z" fill="currentColor" stroke="none"></path></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle><path d="M10 9v12M10 13a4 4 0 0 1 8 0v8"></path></svg>',
  github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"></path></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M3 7l9 6 9-6"></path></svg>',
  image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"></rect><circle cx="9" cy="10" r="2"></circle><path d="M21 16l-5.5-5.5a2 2 0 0 0-2.8 0L3 20"></path></svg>',
  code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 5L2 12l6 7M16 5l6 7-6 7"></path></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.2"></circle><path d="M3 20c.9-3 3-4.8 6-4.8s5.1 1.8 6 4.8"></path><circle cx="17.5" cy="9" r="2.5"></circle><path d="M16 15.3c2.4.4 3.9 1.9 4.6 4.7"></path></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7v5l3.5 2"></path></svg>',
  rocket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 16s-1-4 3-8 9-4 9-4 1 5-3 9-8 3-8 3z"></path><path d="M9 15l-4 4M8 10.5A2.5 2.5 0 1 1 12.9 11"></path></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16"></path></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>',
  expand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"></path></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"></path></svg>',
  chevLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"></path></svg>',
  chevRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"></path></svg>'
};

/* =========================================================================
   Builds every page from DATA (assets/data.js). Each page only contains the
   containers it needs, so every block checks that its element exists.
   ========================================================================= */
const $ = id => document.getElementById(id);
const setText = (id, v) => { const el = $(id); if(el) el.textContent = v; };
const setHTML = (id, v) => { const el = $(id); if(el) el.innerHTML = v; };
const fullName = () => `${DATA.hero.line1} ${DATA.hero.line2.replace(/\.$/,'')}`;
const limitOf = el => el ? parseInt(el.dataset.limit || '0', 10) : 0;
const take = (list, el) => { const n = limitOf(el); return n ? list.slice(0, n) : list; };

// A link is only shown when it points somewhere real (not "" or "#").
function hasLink(url){ return !!url && url !== '#'; }

/* ---------- photo galleries (opened by the photo viewer) ---------- */
const GALLERIES = [];
function registerGallery(images, title){
  GALLERIES.push({ images: images.filter(Boolean), title });
  return GALLERIES.length - 1;
}
function galleryAttrs(g, label){
  return g === null ? '' : ` data-gallery="${g}" role="button" tabindex="0" aria-label="${label}"`;
}

// Hover a project photo to flip through its other photos.
function initSlideshows(selector){
  document.querySelectorAll(selector).forEach(media=>{
    const slides = Array.from(media.querySelectorAll('.slide'));
    const dots = Array.from(media.querySelectorAll('.dots span'));
    if(slides.length < 2) return;
    let idx = 0, timer = null;
    function show(i){
      slides.forEach((s,j)=> s.classList.toggle('active', j===i));
      dots.forEach((d,j)=> d.classList.toggle('active', j===i));
      const deferred = slides[i].querySelector('img[data-src]');
      if(deferred){ deferred.src = deferred.dataset.src; deferred.removeAttribute('data-src'); }
      media.dataset.current = i;
    }
    media.addEventListener('mouseenter', ()=>{
      if(window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      timer = setInterval(()=>{ idx = (idx+1) % slides.length; show(idx); }, 1200);
    });
    media.addEventListener('mouseleave', ()=>{ clearInterval(timer); idx = 0; show(0); });
  });
}

function projectCard(p){
  const imgs = (p.images || []).filter(Boolean);
  const g = imgs.length ? registerGallery(imgs, p.title) : null;
  const slides = imgs.length
    ? imgs.map((src,j)=> `<div class="slide${j===0?' active':''}"><img ${j===0?`src="${src}"`:`data-src="${src}"`} alt="${p.title}, photo ${j+1}" loading="lazy" decoding="async"></div>`).join('')
    : `<div class="slide active"><div class="ph">Photos coming soon</div></div>`;
  const dots = imgs.length > 1 ? `<div class="dots" aria-hidden="true">${imgs.map((_,j)=>`<span${j===0?' class="active"':''}></span>`).join('')}</div>` : '';
  const count = imgs.length ? `<span class="count">${imgs.length > 1 ? `${imgs.length} photos` : '1 photo'}</span>` : '';
  const links = [
    hasLink(p.codeUrl) ? `<a href="${p.codeUrl}" target="_blank" rel="noopener">${ICONS.github} Source code</a>` : '',
    hasLink(p.demoUrl) ? `<a href="${p.demoUrl}" target="_blank" rel="noopener">${ICONS.play} Watch demo</a>` : ''
  ].join('');
  return `
    <article class="project">
      <div class="project-media"${galleryAttrs(g, `View photos of ${p.title}`)}>${slides}${dots}${count}</div>
      <div class="project-body">
        ${p.tag ? `<p class="kind">${p.tag}</p>` : ''}
        <h3>${p.title.trim()}</h3>
        <p class="desc">${p.desc}</p>
        <ul class="tags" aria-label="Built with">${p.stack.map(s=>`<li>${s}</li>`).join('')}</ul>
        ${links ? `<div class="links">${links}</div>` : ''}
      </div>
    </article>`;
}

function awardRow(c){
  const imgs = (c.images || []).filter(Boolean);
  const g = imgs.length ? registerGallery(imgs, c.title) : null;
  return `
    <li class="award">
      <div class="award-thumb"${galleryAttrs(g, `View certificate photos for ${c.title}`)}>
        ${imgs.length ? `<img src="${imgs[0]}" alt="${c.title} certificate" loading="lazy" decoding="async">` : ICONS.award}
        ${imgs.length > 1 ? `<span class="count">${imgs.length}</span>` : ''}
      </div>
      <div class="award-main">
        <h3>${c.title}</h3>
        <p class="org">${c.org}</p>
        ${hasLink(c.cert) ? `<a class="text-link" href="${c.cert}" target="_blank" rel="noopener">View certificate</a>` : ''}
      </div>
      <div class="award-meta">
        ${c.place ? `<span class="place">${c.place}</span>` : ''}
        <span class="year">${c.year}</span>
      </div>
    </li>`;
}

function render(){
  document.querySelectorAll('.brand-name').forEach(el=> el.textContent = fullName());
  document.querySelectorAll('[data-cv]').forEach(a=> a.href = DATA.resumeUrl);

  // ---- hero ----
  if($('heroName')){
    $('heroName').innerHTML = `${DATA.hero.line1}<br>${DATA.hero.line2.replace(/\.$/,'')}`;
    setText('heroRole', DATA.hero.eyebrow);
    setText('heroTagline', DATA.hero.tagline);
    setText('ctaSecondary', DATA.hero.ctaSecondary);
    const status = $('heroStatus');
    if(status){ if(DATA.hero.availability){ status.querySelector('span').textContent = DATA.hero.availability; } else { status.remove(); } }
    setText('portraitCaption', `${fullName()} in ${DATA.contact.location.split(',')[0]}`);
    const portrait = $('portrait');
    const img = portrait && portrait.querySelector('img');
    if(img){
      img.alt = fullName();
      portrait.dataset.gallery = registerGallery([img.getAttribute('src')], fullName());
      portrait.setAttribute('role','button'); portrait.tabIndex = 0;
      portrait.setAttribute('aria-label','View profile photo');
    }
  }

  // ---- about ----
  setText('bioText', DATA.about.bio);
  setHTML('factTable', DATA.about.facts.map(f=>`<div><dt>${f.k}</dt><dd>${f.v}</dd></div>`).join(''));
  setHTML('chipRow', DATA.about.skills.map(s=>`<li>${s}</li>`).join(''));
  setHTML('statGrid', DATA.stats.map(s=>`<div><dt>${s.label}</dt><dd>${s.value}</dd></div>`).join(''));

  // ---- projects ----
  const projectGrid = $('projectGrid');
  if(projectGrid){
    projectGrid.innerHTML = take(DATA.projects, projectGrid).map(projectCard).join('');
    initSlideshows('.project-media');
  }
  setText('projectCount', DATA.projects.length);

  // ---- competitions & certificates ----
  const compGrid = $('compGrid');
  if(compGrid) compGrid.innerHTML = take(DATA.competitions, compGrid).map(awardRow).join('');
  setText('awardCount', DATA.competitions.length);

  // ---- research ----
  const paperList = $('paperList');
  if(paperList){
    const papers = DATA.research.filter(r => r.title && !/^not yet$/i.test(r.title.trim()));
    paperList.innerHTML = papers.length
      ? take(papers, paperList).map(r=>`
        <li class="paper">
          <h3>${hasLink(r.link) ? `<a href="${r.link}" target="_blank" rel="noopener">${r.title}</a>` : r.title}</h3>
          ${r.meta ? `<p class="meta">${r.meta}</p>` : ''}
        </li>`).join('')
      : `<li class="empty">No publications yet. I'm working on my first research project, and papers will be listed here once they're published.</li>`;
  }

  // ---- business & youtube ----
  if($('businessCard')){
    const b = DATA.business;
    const g = b.image ? registerGallery([b.image], b.name) : null;
    $('businessCard').innerHTML = `
      ${b.image ? `<div class="venture-media"${galleryAttrs(g, `View ${b.name} logo`)}><img src="${b.image}" alt="${b.name} logo" loading="lazy" decoding="async"></div>` : ''}
      <p class="kind">Online store</p>
      <h3>${b.name}</h3>
      <p class="desc">${b.tagline}</p>
      <p class="fact">${b.stat}</p>
      <a class="btn" href="${b.ctaUrl}" target="_blank" rel="noopener">${b.ctaLabel}</a>`;
  }
  if($('youtubeCard')){
    const y = DATA.youtube;
    $('youtubeCard').innerHTML = `
      <a class="venture-media video" href="https://www.youtube.com/watch?v=${y.previewVideoId}" target="_blank" rel="noopener" aria-label="Watch a video from ${y.name} on YouTube">
        <img src="youtube-preview.jpg" alt="${y.name} video thumbnail" loading="lazy" decoding="async">
        <span class="play">${ICONS.play}</span>
      </a>
      <p class="kind">YouTube channel</p>
      <h3>${y.name}</h3>
      <p class="desc">${y.tagline}</p>
      <p class="fact">${y.stat}</p>
      <a class="btn" href="${y.ctaUrl}" target="_blank" rel="noopener">${y.ctaLabel}</a>`;
  }

  // ---- contact ----
  setText('contactHeading', DATA.contact.heading);
  setText('contactPitch', DATA.contact.pitch);
  if($('emailBtn')){ $('emailBtn').href = `mailto:${DATA.contact.email}`; }
  setText('emailLabel', DATA.contact.email);
  setHTML('contactList', [
    ['Email', `mailto:${DATA.contact.email}`, DATA.contact.email],
    ['LinkedIn', DATA.contact.linkedin, 'in/muhammod-mubin'],
    ['GitHub', DATA.contact.github, DATA.contact.github.replace(/^https?:\/\/(www\.)?/,'')],
    ['YouTube', DATA.contact.youtube, DATA.contact.youtube.replace(/^https?:\/\/(www\.)?youtube\.com\//,'')],
    ['CV', DATA.resumeUrl, 'Download PDF']
  ].filter(r=>hasLink(r[1])).map(([k,href,label])=>`<div><dt>${k}</dt><dd><a href="${href}"${/^mailto:/.test(href)?'':' target="_blank" rel="noopener"'}>${label}</a></dd></div>`).join('')
    + `<div><dt>Location</dt><dd>${DATA.contact.location}</dd></div>`);

  // ---- footer ----
  setText('footName', `© ${new Date().getFullYear()} ${fullName()}`);
  setText('footLoc', DATA.contact.location);
  setHTML('footLinks', [
    ['Email', `mailto:${DATA.contact.email}`], ['LinkedIn', DATA.contact.linkedin],
    ['GitHub', DATA.contact.github], ['YouTube', DATA.contact.youtube]
  ].filter(r=>hasLink(r[1])).map(([k,h])=>`<a href="${h}"${/^mailto:/.test(h)?'':' target="_blank" rel="noopener"'}>${k}</a>`).join(''));
}
render();

/* ---------- theme ---------- */
const root = document.documentElement;
const SUN = '<circle cx="12" cy="12" r="4.5"></circle><path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"></path>';
const MOON = '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"></path>';
function currentIsDark(){
  const explicit = root.getAttribute('data-theme');
  if(explicit) return explicit === 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}
function syncThemeButton(){
  const btn = $('themeToggle'); if(!btn) return;
  const dark = currentIsDark();
  btn.querySelector('svg').innerHTML = dark ? SUN : MOON;
  btn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  btn.title = btn.getAttribute('aria-label');
}
function applyTheme(t){
  root.setAttribute('data-theme', t);
  try{ localStorage.setItem('portfolio-theme', t); }catch(e){}
  syncThemeButton();
}
syncThemeButton();
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ()=>{ if(!root.getAttribute('data-theme')) syncThemeButton(); });
if($('themeToggle')) $('themeToggle').addEventListener('click', ()=> applyTheme(currentIsDark() ? 'light' : 'dark'));

/* ---------- mobile menu ---------- */
const menuBtn = $('menuBtn'), mobileMenu = $('mobileMenu');
if(menuBtn && mobileMenu){
  const setOpen = open => {
    mobileMenu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.textContent = open ? 'Close' : 'Menu';
  };
  menuBtn.addEventListener('click', ()=> setOpen(!mobileMenu.classList.contains('open')));
  mobileMenu.addEventListener('click', e=>{ if(e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', e=>{ if(e.key === 'Escape' && mobileMenu.classList.contains('open')){ setOpen(false); menuBtn.focus(); } });
  window.addEventListener('resize', ()=>{ if(window.innerWidth > 900) setOpen(false); });
}

/* ---------- photo viewer: click any photo or certificate to see it full size ---------- */
(function initLightbox(){
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.setAttribute('role','dialog');
  lb.setAttribute('aria-modal','true');
  lb.setAttribute('aria-label','Photo viewer');
  lb.innerHTML = `
    <div class="lb-top"><span class="lb-title"></span><span class="lb-count"></span>
      <button class="lb-btn lb-close" type="button" aria-label="Close">${ICONS.close}</button></div>
    <button class="lb-btn lb-prev" type="button" aria-label="Previous photo">${ICONS.chevLeft}</button>
    <figure class="lb-stage"><img class="lb-img" alt=""></figure>
    <button class="lb-btn lb-next" type="button" aria-label="Next photo">${ICONS.chevRight}</button>
    <div class="lb-thumbs"></div>`;
  document.body.appendChild(lb);
  const img = lb.querySelector('.lb-img'), title = lb.querySelector('.lb-title'),
        count = lb.querySelector('.lb-count'), thumbs = lb.querySelector('.lb-thumbs'),
        prev = lb.querySelector('.lb-prev'), next = lb.querySelector('.lb-next');
  let gal = null, i = 0, lastFocus = null;

  function show(n){
    i = (n + gal.images.length) % gal.images.length;
    img.src = gal.images[i];
    img.alt = `${gal.title}, photo ${i+1}`;
    count.textContent = gal.images.length > 1 ? `${i+1} of ${gal.images.length}` : '';
    thumbs.querySelectorAll('button').forEach((t,j)=> t.classList.toggle('active', j===i));
  }
  function open(gi, start){
    gal = GALLERIES[gi]; if(!gal || !gal.images.length) return;
    lastFocus = document.activeElement;
    title.textContent = gal.title;
    const multi = gal.images.length > 1;
    prev.hidden = next.hidden = !multi;
    thumbs.innerHTML = multi ? gal.images.map((src,j)=>`<button type="button" aria-label="Photo ${j+1}"><img src="${src}" alt="" loading="lazy"></button>`).join('') : '';
    show(start || 0);
    lb.classList.add('open');
    document.body.classList.add('lb-lock');
    lb.querySelector('.lb-close').focus();
  }
  function close(){
    lb.classList.remove('open');
    document.body.classList.remove('lb-lock');
    img.removeAttribute('src');
    if(lastFocus) lastFocus.focus();
  }

  document.addEventListener('click', e=>{
    const m = e.target.closest('[data-gallery]');
    if(!m || e.target.closest('a')) return;
    open(+m.dataset.gallery, +(m.dataset.current || 0));
  });
  document.addEventListener('keydown', e=>{
    if(!lb.classList.contains('open')){
      const m = e.target.closest && e.target.closest('[data-gallery]');
      if(m && (e.key === 'Enter' || e.key === ' ')){ e.preventDefault(); open(+m.dataset.gallery, 0); }
      return;
    }
    if(e.key === 'Escape') close();
    else if(e.key === 'ArrowLeft' && gal.images.length > 1) show(i-1);
    else if(e.key === 'ArrowRight' && gal.images.length > 1) show(i+1);
  });
  prev.addEventListener('click', ()=> show(i-1));
  next.addEventListener('click', ()=> show(i+1));
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.addEventListener('click', e=>{ if(e.target === lb || e.target.classList.contains('lb-stage')) close(); });
  thumbs.addEventListener('click', e=>{
    const t = e.target.closest('button'); if(!t) return;
    show(Array.from(thumbs.children).indexOf(t));
  });
  let sx = null;
  lb.addEventListener('touchstart', e=>{ sx = e.touches[0].clientX; }, { passive:true });
  lb.addEventListener('touchend', e=>{
    if(sx === null || !gal || gal.images.length < 2) return;
    const dx = e.changedTouches[0].clientX - sx; sx = null;
    if(Math.abs(dx) > 45) show(dx < 0 ? i+1 : i-1);
  });
})();
