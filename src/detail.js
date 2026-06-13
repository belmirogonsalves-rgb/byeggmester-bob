import gsap from 'gsap';

const $ = (s) => document.querySelector(s);

export class ProjectDetail {
  constructor() {
    this.isOpen = false;
    this.onClose = null;   // -> gallery.closeCard
    this.onNext = null;    // -> gallery.goToNext
    this.el = {
      root: $('#detail'),
      bg: $('#detailBg'),
      img: $('#detailImg'),
      tag: $('#detailTag'),
      title: $('#detailTitle'),
      loc: $('#detailLoc'),
      year: $('#detailYear'),
      mat: $('#detailMat'),
      lead: $('#detailLead'),
      desc: $('#detailDesc'),
      specs: $('#detailSpecs'),
      close: $('#detailClose'),
      next: $('#detailNext'),
      inner: document.querySelector('.detail__inner'),
    };
    this.el.close.addEventListener('click', () => this.onClose && this.onClose());
    this.el.next.addEventListener('click', () => this.onNext && this.onNext());
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && this.isOpen) this.onClose && this.onClose(); });
  }

  _populate(p) {
    this.el.tag.textContent = `${p.material}${p.real ? ' · BOB-prosjekt' : ''}`;
    this.el.title.textContent = p.title;
    this.el.loc.textContent = p.location;
    this.el.year.textContent = p.year;
    this.el.mat.textContent = p.material;
    this.el.lead.textContent = p.lead;
    this.el.desc.textContent = p.description;
    this.el.bg.src = p.image;
    this.el.img.src = p.image;
    this.el.specs.innerHTML = p.specs.map((s) => `<li>${s}</li>`).join('');
  }

  open(project) {
    this.isOpen = true;
    this._populate(project);
    const d = this.el.root;
    d.classList.add('is-open');
    d.setAttribute('aria-hidden', 'false');

    const items = ['.detail__tag', '.detail__title', '.detail__meta span', '.detail__lead', '.detail__media', '.detail__copy > *'];
    gsap.killTweensOf([d.querySelector('.detail__bg'), this.el.close, ...items]);
    gsap.set(items, { clearProps: 'opacity,transform' });
    this.el.inner.scrollTop = 0;

    const tl = gsap.timeline();
    tl.fromTo(d.querySelector('.detail__bg'), { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 1.0, ease: 'expo.inOut' }, 0);
    tl.fromTo(this.el.bg, { scale: 1.32 }, { scale: 1.18, duration: 1.5, ease: 'power2.out' }, 0);
    tl.from('.detail__tag', { y: 24, opacity: 0, duration: 0.6, ease: 'power3.out' }, 0.5);
    tl.from('.detail__title', { y: 44, opacity: 0, duration: 0.9, ease: 'expo.out' }, 0.55);
    tl.from('.detail__meta span', { y: 20, opacity: 0, duration: 0.6, stagger: 0.07, ease: 'power3.out' }, 0.68);
    tl.from('.detail__lead', { y: 22, opacity: 0, duration: 0.7, ease: 'power3.out' }, 0.76);
    tl.from('.detail__media', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' }, 0.8);
    tl.from('.detail__copy > *', { y: 20, opacity: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out' }, 0.84);
    tl.to(this.el.close, { opacity: 1, duration: 0.6 }, 0.65);
  }

  swap(project) {
    const items = ['.detail__tag', '.detail__title', '.detail__meta', '.detail__lead', '.detail__cols'];
    const tl = gsap.timeline();
    tl.to(items, { opacity: 0, y: 18, duration: 0.32, ease: 'power2.in' }, 0);
    tl.add(() => { this._populate(project); this.el.inner.scrollTop = 0; });
    tl.fromTo(this.el.bg, { scale: 1.3 }, { scale: 1.18, duration: 1.2, ease: 'power2.out' }, 0.32);
    tl.to(items, { opacity: 1, y: 0, duration: 0.5, stagger: 0.04, ease: 'power3.out' }, 0.36);
  }

  close() {
    const d = this.el.root;
    const tl = gsap.timeline({
      onComplete: () => {
        d.classList.remove('is-open');
        d.setAttribute('aria-hidden', 'true');
        this.isOpen = false;
        gsap.set(['.detail__tag', '.detail__title', '.detail__meta', '.detail__lead', '.detail__cols'], { opacity: 1, y: 0 });
        gsap.set(this.el.close, { opacity: 0 });
      },
    });
    tl.to(this.el.close, { opacity: 0, duration: 0.3 }, 0);
    tl.to('.detail__inner > *', { y: 28, opacity: 0, duration: 0.4, ease: 'power2.in' }, 0);
    tl.to(d.querySelector('.detail__bg'), { clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'expo.inOut' }, 0.12);
  }
}
