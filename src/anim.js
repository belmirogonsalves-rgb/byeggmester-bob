import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setMaterial } from './render.js';
import { company } from './data.js';

gsap.registerPlugin(ScrollTrigger);
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initScroll(lenis) {
  // keep ScrollTrigger in sync with Lenis
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  initHeader(lenis);
  initAnchors(lenis);
  initMobileMenu(lenis);
  initMaterials();
  initForm();

  if (reduce) return;
  prepHero();
  initReveals();
  initCounters();
  initHeroParallax();

  // recompute trigger positions once fonts settle (ScrollTrigger auto-refreshes on window load)
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
}

/* ---- header solid-on-scroll + active link ---- */
function initHeader(lenis) {
  const header = document.getElementById('header');
  const links = [...document.querySelectorAll('#headerNav a')];
  const update = ({ scroll }) => {
    header.classList.toggle('is-scrolled', scroll > 60);
  };
  lenis.on('scroll', update);
  update({ scroll: window.scrollY });

  // active section highlighting
  const sections = links
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);
  sections.forEach((sec, i) => {
    ScrollTrigger.create({
      trigger: sec, start: 'top 45%', end: 'bottom 45%',
      onToggle: (self) => { if (self.isActive) setActive(links, i); },
    });
  });
}
function setActive(links, i) {
  links.forEach((l, k) => l.classList.toggle('is-current', k === i));
}

/* ---- smooth anchor scrolling ---- */
function initAnchors(lenis) {
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      document.body.classList.remove('menu-open');
      lenis.scrollTo(target, { offset: -10, duration: 1.2 });
    });
  });
}

/* ---- mobile menu ---- */
function initMobileMenu(lenis) {
  const burger = document.getElementById('burger');
  burger.addEventListener('click', () => {
    const open = document.body.classList.toggle('menu-open');
    burger.setAttribute('aria-expanded', String(open));
    if (open) lenis.stop(); else lenis.start();
  });
  document.querySelectorAll('[data-mobile-link]').forEach((a) =>
    a.addEventListener('click', () => { document.body.classList.remove('menu-open'); lenis.start(); })
  );
}

/* ---- materials tabs ---- */
function initMaterials() {
  document.querySelectorAll('#materialTabs button').forEach((b) =>
    b.addEventListener('click', () => setMaterial(Number(b.dataset.mat)))
  );
}

/* ---- befaring form (prototype) ---- */
function initForm() {
  const form = document.getElementById('befaringForm');
  const note = document.getElementById('formNote');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('f-name').value.trim();
    const phone = document.getElementById('f-phone').value.trim();
    if (!name || !phone) {
      note.classList.remove('is-ok');
      note.textContent = 'Fyll inn navn og telefon, så ringer vi deg.';
      return;
    }
    note.classList.add('is-ok');
    note.textContent = `Takk, ${name}! (Demo — skjemaet sender ikke ennå. Ring oss på ${company.phone}.)`;
    form.reset();
  });
}

/* ---- reveals ---- */
function initReveals() {
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 86%',
    onEnter: (els) => gsap.to(els, {
      opacity: 1, y: 0, duration: 0.95, stagger: 0.09, ease: 'power3.out', overwrite: true,
    }),
  });
}

/* ---- counters ---- */
function initCounters() {
  document.querySelectorAll('.stat__num').forEach((node) => {
    ScrollTrigger.create({
      trigger: node, start: 'top 92%', once: true,
      onEnter: () => {
        const target = Number(node.dataset.count);
        const suffix = node.dataset.suffix || '';
        const plain = node.dataset.plain === '1';
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target, duration: 1.6, ease: 'power2.out',
          onUpdate: () => {
            const val = Math.round(obj.v);
            node.innerHTML = plain ? String(val) : `${val}${suffix ? `<b>${suffix}</b>` : ''}`;
          },
        });
      },
    });
  });
}

/* ---- hero parallax ---- */
function initHeroParallax() {
  const img = document.getElementById('heroImg');
  if (!img) return;
  gsap.to(img, {
    yPercent: 18, ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
  });
}

/* ---- hero entrance (called after preloader) ---- */
export function prepHero() {
  gsap.set('.hero__title .line span', { yPercent: 118 });
  gsap.set(['.hero__kicker, .hero__sub, .hero__actions'], { y: 26, opacity: 0 });
}
export function heroIntro() {
  if (reduce) return;
  const tl = gsap.timeline({ delay: 0.15 });
  tl.to('.hero__kicker', { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, 0);
  tl.to('.hero__title .line span', { yPercent: 0, duration: 1.15, stagger: 0.1, ease: 'expo.out' }, 0.1);
  tl.to('.hero__sub', { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' }, 0.5);
  tl.to('.hero__actions', { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' }, 0.62);
}
