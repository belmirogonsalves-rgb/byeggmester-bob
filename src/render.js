import { company, nav, stats, services, materials, process, team, reviews } from './data.js';

const $ = (s) => document.querySelector(s);
const el = (id) => document.getElementById(id);

export function renderChrome() {
  // header nav
  el('headerNav').innerHTML = nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('');
  el('headerPhone').textContent = company.phone;
  el('headerPhone').href = company.phoneHref;
  $('.header__cta span').textContent = company.cta;

  // mobile menu
  el('mobileNav').innerHTML = nav.map((n) => `<a href="${n.href}" data-mobile-link>${n.label}</a>`).join('');
  el('mobileCta').innerHTML = `<span>${company.cta}</span>`;
  el('mobileContact').innerHTML = `
    <a href="${company.phoneHref}">${company.phone}</a>
    <a href="mailto:${company.email}">${company.email}</a>
    <span>${company.address}</span>`;

  // footer
  el('footerNav').innerHTML = nav.map((n) => `<a href="${n.href}">${n.label}</a>`).join('');
  el('footerContact').innerHTML = `
    <a href="${company.phoneHref}">${company.phone}</a>
    <a href="mailto:${company.email}">${company.email}</a>
    <span>${company.address}</span>
    <span>${company.hours}</span>`;
  el('year').textContent = '2026';
}

export function renderStats() {
  el('statsGrid').innerHTML = stats.map((s) => `
    <div class="stat">
      <div class="stat__num" data-count="${s.value}" data-suffix="${s.suffix}" data-plain="${s.plain ? 1 : 0}">0</div>
      <div class="stat__label">${s.label}</div>
    </div>`).join('');
}

export function renderServices() {
  el('servicesGrid').innerHTML = services.map((s) => `
    <article class="svc" data-reveal>
      <div class="svc__img"><img src="${s.image}" alt="${s.title}" loading="lazy" /></div>
      <div class="svc__body">
        <span class="svc__no">${s.no}</span>
        <h3 class="svc__title">${s.title}</h3>
        <p class="svc__text">${s.text}</p>
        <ul class="svc__points">${s.points.map((p) => `<li>${p}</li>`).join('')}</ul>
      </div>
    </article>`).join('');
}

export function renderMaterials() {
  el('materialTabs').innerHTML = materials
    .map((m, i) => `<button data-mat="${i}" class="${i === 0 ? 'is-active' : ''}">${m.name}</button>`)
    .join('');
  setMaterial(0);
}

export function setMaterial(i) {
  const m = materials[i];
  el('materialImg').src = m.image;
  el('materialImg').alt = m.name;
  el('materialBadge').textContent = m.name;
  el('materialTagline').textContent = m.tagline;
  el('materialName').textContent = m.name;
  el('materialText').textContent = m.text;
  el('materialSpec').innerHTML = m.spec.map((s) => `<li>${s}</li>`).join('');
  // re-trigger swap animation
  ['materialImg', 'materialName', 'materialText', 'materialSpec', 'materialTagline'].forEach((id) => {
    const node = el(id);
    node.removeAttribute('data-anim-swap');
    void node.offsetWidth;
    node.setAttribute('data-anim-swap', '');
  });
  document.querySelectorAll('#materialTabs button').forEach((b, k) => b.classList.toggle('is-active', k === i));
}

export function renderSolar() {
  el('solarList').innerHTML = [
    'Montert av takfolk — tett og pent integrert',
    'Bolig og næring, små og store anlegg',
    'Vi ordner søknad og nettmelding',
    'Solceller og nytt tak i én og samme jobb',
  ].map((t) => `<li>${t}</li>`).join('');
}

export function renderProcess() {
  el('processTrack').innerHTML = process.map((p) => `
    <div class="proc" data-reveal>
      <span class="proc__no">${p.no}</span>
      <h3 class="proc__title">${p.title}</h3>
      <p class="proc__text">${p.text}</p>
    </div>`).join('');
}

export function renderAbout() {
  el('aboutValues').innerHTML = ['Trygghet', 'Erfaring', 'Kvalitet'].map((v) => `<li>${v}</li>`).join('');
  el('teamGrid').innerHTML = team.map((t) => `
    <div class="member" data-reveal>
      <div class="member__mono">${t.name[0]}</div>
      <div class="member__name">${t.name}</div>
      <div class="member__role">${t.role}</div>
      <a class="member__link" href="${company.phoneHref}">${company.phone}</a>
    </div>`).join('');
}

export function renderReviews() {
  el('reviewsGrid').innerHTML = reviews.map((r) => `
    <figure class="review" data-reveal>
      <div class="review__stars">${'★'.repeat(r.stars)}</div>
      <blockquote class="review__quote">“${r.quote}”</blockquote>
      <figcaption class="review__who">
        <span class="review__avatar">${r.name[0]}</span>
        <span><span class="review__name">${r.name}</span><br><span class="review__place">${r.place}</span></span>
      </figcaption>
    </figure>`).join('');
}

export function renderContact() {
  el('contactDetails').innerHTML = `
    <li><b>Ring oss</b><a href="${company.phoneHref}">${company.phone}</a></li>
    <li><b>E-post</b><a href="mailto:${company.email}">${company.email}</a></li>
    <li><b>Besøk oss</b><span class="val">${company.address}</span></li>
    <li><b>Åpningstider</b><span class="val">${company.hours}</span></li>`;
}

export function renderAll() {
  renderChrome();
  renderStats();
  renderServices();
  renderMaterials();
  renderSolar();
  renderProcess();
  renderAbout();
  renderReviews();
  renderContact();
}
