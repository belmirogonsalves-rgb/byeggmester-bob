import './styles.css';
import gsap from 'gsap';
import Lenis from 'lenis';
import { projects } from './data.js';
import { renderAll } from './render.js';
import { initScroll, heroIntro } from './anim.js';
import { SphereGallery } from './gallery.js';
import { ProjectDetail } from './detail.js';

document.documentElement.classList.add('has-js');
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

// 1. build all section content from data
renderAll();
document.getElementById('hudTotal').textContent = String(projects.length).padStart(2, '0');

// 2. smooth page scroll
// autoRaf:false — we drive lenis.raf from gsap.ticker (avoids double-driving the scroll)
const lenis = new Lenis({ autoRaf: false, duration: 1.1, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });

// 3. scroll-driven animations + interactions
initScroll(lenis);

// 4. project detail overlay
const detail = new ProjectDetail();

// 5. floating hover label for gallery cards
const label = document.createElement('div');
label.className = 'card-label';
document.body.appendChild(label);
window.addEventListener('pointermove', (e) => { label.style.left = `${e.clientX}px`; label.style.top = `${e.clientY}px`; });

// 6. preloader
const preloader = document.getElementById('preloader');
const bar = document.getElementById('preloaderBar');
let loaderDone = false;
function setProgress(p) { bar.style.width = `${Math.round(p * 100)}%`; }
function finishLoad() {
  if (loaderDone) return;
  loaderDone = true;
  setProgress(1);
  // setTimeout (not gsap.ticker) so the preloader always dismisses,
  // even if rAF is paused (e.g. a backgrounded tab)
  setTimeout(() => {
    preloader.classList.add('is-done');
    heroIntro();
  }, 300);
}

// 7. spherical gallery
const hudIndex = document.getElementById('hudIndex');
const canvas = document.getElementById('gl');
const gallery = new SphereGallery(canvas, projects, {
  onProgress: setProgress,
  onLoaded: finishLoad,
  onHover: (project) => {
    if (project) { label.innerHTML = `${project.title}<b>${project.material}</b>`; label.classList.add('is-on'); }
    else label.classList.remove('is-on');
  },
  onCenter: (projectIndex) => { if (!detail.isOpen) hudIndex.textContent = String(projectIndex + 1).padStart(2, '0'); },
  onOpen: (project, projectIndex) => {
    hudIndex.textContent = String(projectIndex + 1).padStart(2, '0');
    label.classList.remove('is-on');
    lenis.stop();
    detail.open(project);
  },
});

// detail controls -> gallery
detail.onClose = () => { detail.close(); gallery.closeCard(); lenis.start(); };
detail.onNext = () => {
  const next = gallery.goToNext();
  if (!next) return;
  hudIndex.textContent = String(next.projectIndex + 1).padStart(2, '0');
  detail.swap(next.project);
};

// 8. reveal gallery + pause render when offscreen
const gallerySection = document.getElementById('prosjekter');
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    gallery.setVisible(entry.isIntersecting);
    if (entry.isIntersecting) gallery.reveal();
  });
}, { threshold: 0.08 });
io.observe(gallerySection);

// 9. safety: never let the preloader hang
setTimeout(finishLoad, 9000);

window.__bob = { gallery, detail, lenis };
