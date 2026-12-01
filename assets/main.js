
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
   Everything below builds the pages from DATA. Each page only contains the
   containers it needs, so every block checks that its element exists.
   ========================================================================= */
const $ = id => document.getElementById(id);
const setText = (id, v) => { const el = $(id); if(el) el.textContent = v; };
const setHTML = (id, v) => { const el = $(id); if(el) el.innerHTML = v; };

// A link is only shown when it points somewhere real (not "" or "#").
function hasLink(url){ return !!url && url !== '#'; }

/* ---------- photo galleries (used by the lightbox) ----------
   Every clickable photo group is registered here; its media element
   carries data-gallery="<index>" so a click knows which set to open. */
const GALLERIES = [];
function registerGallery(images, title){
  GALLERIES.push({ images: images.filter(Boolean), title });
  return GALLERIES.length - 1;
}

// Hover-to-cycle slideshow for project and certificate cards.
function initSlideshows(selector){
  document.querySelectorAll(selector).forEach(media=>{
    const slides = Array.from(media.querySelectorAll('.slide'));
    const dots = Array.from(media.querySelectorAll('.dots span'));
    if(slides.length < 2) return;
    let idx = 0, timer = null;
    function show(i){
      slides.forEach((s,j)=> s.classList.toggle('active', j===i));
      dots.forEach((d,j)=> d.classList.toggle('active', j===i));
      const deferredImage = slides[i].querySelector('img[data-src]');
      if(deferredImage){
        deferredImage.src = deferredImage.dataset.src;
        deferredImage.removeAttribute('data-src');
      }
      media.dataset.current = i;
    }
    media.addEventListener('mouseenter', ()=>{
      timer = setInterval(()=>{ idx = (idx+1) % slides.length; show(idx); }, 1100);
    });
    media.addEventListener('mouseleave', ()=>{
      clearInterval(timer); idx = 0; show(0);
    });
  });
}

function slidesFor(imgs, title){
  return imgs.map((src,j)=> `<div class="slide${j===0?' active':''}"><img ${j===0?`src="${src}"`:`data-src="${src}"`} alt="${title} — photo ${j+1}" loading="lazy" decoding="async"></div>`).join('');
}
function dotsFor(imgs){
  return imgs.length > 1 ? `<div class="dots">${imgs.map((_,j)=>`<span${j===0?' class="active"':''}></span>`).join('')}</div>` : '';
}
function zoomHint(count){
  return `<span class="zoom-hint">${ICONS.expand}${count > 1 ? `${count} photos` : 'View'}</span>`;
}

function projectCard(p){
  const imgs = (p.images || []).filter(Boolean);
  const g = imgs.length ? registerGallery(imgs, p.title) : null;
  const media = imgs.length
    ? slidesFor(imgs, p.title)
    : `<div class="slide active"><div class="ph">${ICONS.image}<span>Photos coming soon</span></div></div>`;
  return `
    <div class="project-card">
      <div class="project-media"${g!==null?` data-gallery="${g}" role="button" tabindex="0" aria-label="Open photos of ${p.title}"`:''}>
        ${media}
        <div class="scrim"></div>
        ${dotsFor(imgs)}
        ${imgs.length ? zoomHint(imgs.length) : ''}
        <div class="cap">${p.tag ? `<span class="tag">${p.tag}</span>` : ''}<h3>${p.title}</h3></div>
      </div>
      <div class="project-card-body">
        <p class="desc">${p.desc}</p>
        <div class="stack">${p.stack.map(s=>`<span>${s}</span>`).join('')}</div>
        <div class="links">
          ${hasLink(p.demoUrl) ? `<a href="${p.demoUrl}" target="_blank" rel="noopener">${ICONS.play} Live Demo</a>` : ''}
          ${hasLink(p.codeUrl) ? `<a href="${p.codeUrl}" target="_blank" rel="noopener">${ICONS.external} View Code</a>` : ''}
        </div>
      </div>
    </div>`;
}

function compCard(c){
  const imgs = (c.images || []).filter(Boolean);
  const g = imgs.length ? registerGallery(imgs, c.title) : null;
  return `
    <div class="comp-card">
      <div class="comp-media"${g!==null?` data-gallery="${g}" role="button" tabindex="0" aria-label="Open certificate photos for ${c.title}"`:''}>
        ${imgs.length ? slidesFor(imgs, c.title) : `<div class="ph">${ICONS.award}</div>`}
        ${dotsFor(imgs)}
        ${imgs.length ? zoomHint(imgs.length) : ''}
      </div>
      <div class="comp-body">
        <div class="top"><h3>${c.title}</h3><span class="year">${c.year}</span></div>
        ${c.place ? `<span class="place">${c.place}</span>` : ''}
        <div class="org">${c.org}</div>
        ${hasLink(c.cert) ? `<a class="cert" href="${c.cert}" target="_blank" rel="noopener">${ICONS.award} View certificate</a>` : ''}
      </div>
    </div>`;
}

function render(){
  setText('logoText', DATA.brand.initials);
  if($('cvBtn')) $('cvBtn').href = DATA.resumeUrl;

  // ---- hero (home page) ----
  if($('heroLine1')){
    setText('availText', DATA.hero.availability);
    document.querySelector('.avail-pill').style.display = DATA.hero.availability ? 'inline-flex' : 'none';
    setText('heroEyebrow', DATA.hero.eyebrow);
    setText('heroLine1', DATA.hero.line1);
    setText('heroLine2', DATA.hero.line2);
    setText('heroTagline', DATA.hero.tagline);
    setHTML('ctaPrimary', 'View Projects ' + ICONS.arrow);
    setText('ctaSecondary', DATA.hero.ctaSecondary);
    setText('badgeNum', DATA.hero.badgeNum);
    setText('badgeLbl', DATA.hero.badgeLbl);
    const photo = document.querySelector('.photo-wrap');
    const avatar = photo && photo.querySelector('img.avatar');
    if(avatar){
      photo.dataset.gallery = registerGallery([avatar.getAttribute('src')], `${DATA.hero.line1} ${DATA.hero.line2.replace('.','')}`);
      photo.setAttribute('role','button'); photo.tabIndex = 0;
      photo.setAttribute('aria-label','Open profile photo');
    }
  }

  // ---- about (home page) ----
  setText('bioText', DATA.about.bio);
  setHTML('factTable', DATA.about.facts.map(f=>`<div class="fact-row"><span class="k">${f.k}</span><span class="v">${f.v}</span></div>`).join(''));
  setHTML('chipRow', DATA.about.skills.map(s=>`<span class="chip">${s}</span>`).join(''));
  setHTML('statGrid', DATA.stats.map(s=>`
    <div class="stat-card c-${s.color}">
      <div class="ic">${ICONS[s.icon]||ICONS.code}</div>
      <div class="val">${s.value}</div>
      <div class="lbl">${s.label}</div>
    </div>`).join(''));

  // ---- projects (all on projects.html, first few on the home page) ----
  const projectGrid = $('projectGrid');
  if(projectGrid){
    const limit = parseInt(projectGrid.dataset.limit || '0', 10);
    const list = limit ? DATA.projects.slice(0, limit) : DATA.projects;
    projectGrid.innerHTML = list.map(projectCard).join('');
    initSlideshows('.project-media');
  }

  // ---- competitions & certificates ----
  if($('compGrid')){
    const lim = parseInt($('compGrid').dataset.limit || '0', 10);
    $('compGrid').innerHTML = (lim ? DATA.competitions.slice(0, lim) : DATA.competitions).map(compCard).join('');
    initSlideshows('.comp-media');
  }

  // ---- research ----
  const paperLimit = $('paperList') ? parseInt($('paperList').dataset.limit || '0', 10) : 0;
  setHTML('paperList', (paperLimit ? DATA.research.slice(0, paperLimit) : DATA.research).map((r,i)=>`
    <div class="paper">
      <span class="idx">[${i+1}]</span>
      <div>
        <h3>${r.title}</h3>
        ${r.meta ? `<div class="meta">${r.meta}</div>` : ''}
        ${hasLink(r.link) ? `<a class="plink" href="${r.link}" target="_blank" rel="noopener">${ICONS.external} Read more</a>` : ''}
      </div>
    </div>`).join(''));

  // ---- business & youtube ----
  if($('businessCard')){
    const b = DATA.business;
    const g = b.image ? registerGallery([b.image], b.name) : null;
    $('businessCard').innerHTML = `
      ${b.image ? `<div class="feature-media" data-gallery="${g}" role="button" tabindex="0" aria-label="Open ${b.name} photo"><img src="${b.image}" alt="${b.name}" loading="lazy" decoding="async"></div>` : ''}
      <div class="icon-wrap">${ICONS.box}</div>
      <h3>${b.name}</h3>
      <div class="stat">${b.stat}</div>
      <p class="desc">${b.tagline}</p>
      <a class="btn btn-ghost" style="align-self:flex-start;" href="${b.ctaUrl}" target="_blank" rel="noopener">${b.ctaLabel} ${ICONS.external}</a>`;
  }
  if($('youtubeCard')){
    const y = DATA.youtube;
    $('youtubeCard').innerHTML = `
      <div class="icon-wrap">${ICONS.youtube}</div>
      <h3>${y.name}</h3>
      <div class="stat">${y.stat}</div>
      <p class="desc">${y.tagline}</p>
      <a class="channel-preview" href="https://www.youtube.com/watch?v=${y.previewVideoId}" target="_blank" rel="noopener" aria-label="Watch a video from ${y.name} on YouTube">
        <img src="youtube-preview.jpg" alt="${y.name} video preview" decoding="async">
        <span class="play-icon">${ICONS.play}</span>
      </a>
      <a class="btn btn-ghost" style="align-self:flex-start;" href="${y.ctaUrl}" target="_blank" rel="noopener">${y.ctaLabel} ${ICONS.external}</a>`;
  }

  // ---- contact + footer ----
  setText('contactHeading', DATA.contact.heading);
  setText('contactPitch', DATA.contact.pitch);
  if($('emailBtn')) $('emailBtn').href = `mailto:${DATA.contact.email}`;
  setText('emailLabel', DATA.contact.email);
  setText('footLoc', DATA.contact.location);
  setText('footYear', `© ${new Date().getFullYear()} ${DATA.hero.line1} ${DATA.hero.line2.replace('.','')}`);

  const socialsHTML = `
    <a href="mailto:${DATA.contact.email}" aria-label="Email">${ICONS.mail}</a>
    <a href="${DATA.contact.linkedin}" target="_blank" rel="noopener" aria-label="LinkedIn">${ICONS.linkedin}</a>
    <a href="${DATA.contact.github}" target="_blank" rel="noopener" aria-label="GitHub">${ICONS.github}</a>
    <a href="${DATA.contact.youtube}" target="_blank" rel="noopener" aria-label="YouTube">${ICONS.youtube}</a>`;
  setHTML('socialRow', socialsHTML);
  setHTML('sideSocials', socialsHTML);
  setHTML('footSocials', socialsHTML);

  // mobile menu = the same page links as the top bar + a theme switch
  setHTML('mobileMenu', Array.from(document.querySelectorAll('.side-nav a')).map(a=>a.outerHTML).join('') +
    '<button class="theme-switch mobile-menu-theme" id="themeToggleM" type="button" aria-label="Toggle theme"><span class="thumb"><svg id="thumbIconM" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"></svg></span><span>Toggle theme</span></button>');
}
render();

/* ---------- keep --topbar-h / --mobilebar-h matched to the real bar heights ---------- */
function syncTopbarHeight(){
  const sb = $('sidebar');
  if(sb) document.documentElement.style.setProperty('--topbar-h', sb.offsetHeight + 'px');
  const mb = document.querySelector('.mobile-bar');
  if(mb && mb.offsetHeight) document.documentElement.style.setProperty('--mobilebar-h', mb.offsetHeight + 'px');
}
syncTopbarHeight();
window.addEventListener('resize', syncTopbarHeight);
if(document.fonts && document.fonts.ready){ document.fonts.ready.then(syncTopbarHeight); }

/* ---------- theme toggle ---------- */
const root = document.documentElement;
const SUN = '<circle cx="12" cy="12" r="4.5"></circle><path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"></path>';
const MOON = '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"></path>';
function currentIsDark(){
  const explicit = root.getAttribute('data-theme');
  if(explicit) return explicit === 'dark';
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}
function syncThumbIcons(){
  const icon = currentIsDark() ? MOON : SUN;
  if($('thumbIcon')) $('thumbIcon').innerHTML = icon;
  if($('thumbIconM')) $('thumbIconM').innerHTML = icon;
}
function applyTheme(t){
  if(t){ root.setAttribute('data-theme', t); } else { root.removeAttribute('data-theme'); }
  try{ localStorage.setItem('portfolio-theme', t || ''); }catch(e){}
  syncThumbIcons();
}
(function initTheme(){
  syncThumbIcons();
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ()=>{ if(!root.getAttribute('data-theme')) syncThumbIcons(); });
})();
function toggleTheme(){ applyTheme(currentIsDark() ? 'light' : 'dark'); }
if($('themeToggle')) $('themeToggle').addEventListener('click', toggleTheme);
if($('themeToggleM')) $('themeToggleM').addEventListener('click', toggleTheme);

/* ---------- mobile menu ---------- */
const menuBtn = $('menuBtn');
const mobileMenu = $('mobileMenu');
if(menuBtn && mobileMenu){
  menuBtn.addEventListener('click', ()=>{
    const open = mobileMenu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  mobileMenu.addEventListener('click', (e)=>{ if(e.target.closest('a')) mobileMenu.classList.remove('open'); });
}

/* ---------- scroll reveal ---------- */
const revealEls = document.querySelectorAll('.reveal');
if('IntersectionObserver' in window){
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.05 });
  revealEls.forEach(el=> io.observe(el));
} else { revealEls.forEach(el=> el.classList.add('in')); }

/* ---------- lightbox: click any photo or certificate to see it full size ---------- */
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
    img.alt = `${gal.title} — photo ${i+1}`;
    count.textContent = gal.images.length > 1 ? `${i+1} / ${gal.images.length}` : '';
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
  // swipe left/right on phones
  let sx = null;
  lb.addEventListener('touchstart', e=>{ sx = e.touches[0].clientX; }, { passive:true });
  lb.addEventListener('touchend', e=>{
    if(sx === null || !gal || gal.images.length < 2) return;
    const dx = e.changedTouches[0].clientX - sx; sx = null;
    if(Math.abs(dx) > 45) show(dx < 0 ? i+1 : i-1);
  });
})();
