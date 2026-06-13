import * as THREE from 'three';
import gsap from 'gsap';

const TWO_PI = Math.PI * 2;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function shortestAngle(from, to) {
  let d = (to - from) % TWO_PI;
  if (d > Math.PI) d -= TWO_PI;
  if (d < -Math.PI) d += TWO_PI;
  return from + d;
}

function makeDomeTexture() {
  const c = document.createElement('canvas');
  c.width = 8; c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0.0, '#2a1714');   // warm red-brown crown
  g.addColorStop(0.4, '#1a1310');
  g.addColorStop(1.0, '#0e0a08');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 8, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function makeCardOverlayTexture() {
  const c = document.createElement('canvas');
  c.width = 4; c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0.0, 'rgba(0,0,0,0)');
  g.addColorStop(0.55, 'rgba(0,0,0,0)');
  g.addColorStop(1.0, 'rgba(10,7,6,0.72)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 4, 256);
  return new THREE.CanvasTexture(c);
}

export class SphereGallery {
  constructor(canvas, projects, callbacks = {}) {
    this.canvas = canvas;
    this.projects = projects;
    this.cb = callbacks;

    this.state = 'idle';
    this.cards = [];
    this.activeIndex = -1;
    this.centeredIndex = -1;
    this.visible = true;
    this.revealed = false;

    this.yaw = 0; this.pitch = 0;
    this.targetYaw = 0.35; this.targetPitch = -0.04;
    this.velYaw = 0; this.velPitch = 0;
    this.maxPitch = 1.12;
    this.sens = 0.0044;

    this.pointer = new THREE.Vector2(-2, -2);
    this.isDown = false; this.isDragging = false;
    this.downX = 0; this.downY = 0;
    this.lastX = 0; this.lastY = 0;
    this.lastInteract = 0;

    this.raycaster = new THREE.Raycaster();
    this.hovered = null;
    this.clock = new THREE.Clock();
    this._fwd = new THREE.Vector3();
    this._tmp = new THREE.Vector3();
    this._frameFrom = new THREE.Color(0x241a17);
    this._frameTo = new THREE.Color(0xA92B2A);

    this._initThree();
    this._buildEnvironment();
    this._buildCards();
    this._bindEvents();
    this._tick = this._tick.bind(this);
    this.renderer.setAnimationLoop(this._tick);
  }

  _size() {
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    return { w, h };
  }

  _initThree() {
    const { w, h } = this._size();
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
    this.renderer.setClearColor(0x17120f, 1);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(w, h, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog(0x17120f, 13, 33);

    this.camera = new THREE.PerspectiveCamera(56, w / h, 0.1, 80);
    this.camera.rotation.order = 'YXZ';
    this.camera.position.set(0, 0, 0);
  }

  _buildEnvironment() {
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(34, 48, 48),
      new THREE.MeshBasicMaterial({ map: makeDomeTexture(), side: THREE.BackSide, fog: true })
    );
    this.scene.add(dome);

    const N = 650;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      const v = new THREE.Vector3().randomDirection().multiplyScalar(14 + Math.random() * 16);
      pos[i * 3] = v.x; pos[i * 3 + 1] = v.y; pos[i * 3 + 2] = v.z;
    }
    const pg = new THREE.BufferGeometry();
    pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.particles = new THREE.Points(pg, new THREE.PointsMaterial({
      size: 0.07, color: 0x8a5a4a, transparent: true, opacity: 0.5, sizeAttenuation: true, fog: true, depthWrite: false,
    }));
    this.scene.add(this.particles);
  }

  _buildCards() {
    const loader = new THREE.TextureLoader();
    const manager = THREE.DefaultLoadingManager;
    if (this.cb.onProgress) manager.onProgress = (_u, l, t) => this.cb.onProgress(l / t);
    if (this.cb.onLoaded) manager.onLoad = () => this.cb.onLoaded();

    const overlayTex = makeCardOverlayTexture();
    const projCount = this.projects.length;
    const n = 48;
    const R = 9.4;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const texCache = new Map();
    const loadTex = (src) => {
      if (!texCache.has(src)) {
        texCache.set(src, loader.load(src, (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace;
          tex.anisotropy = this.renderer.capabilities.getMaxAnisotropy();
        }));
      }
      return texCache.get(src);
    };

    for (let i = 0; i < n; i++) {
      const projectIndex = i % projCount;
      const project = this.projects[projectIndex];
      const t = i / (n - 1);
      const y = (1 - t * 2) * 0.86;
      const rad = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      const dir = new THREE.Vector3(Math.cos(theta) * rad, y, Math.sin(theta) * rad).normalize();

      const radius = R + Math.sin(i * 12.9898) * 0.55;
      const sizeJ = 0.92 + ((Math.sin(i * 78.233) * 0.5) + 0.5) * 0.22;
      const w = 1.66 * sizeJ;
      const h = w * (4 / 3);

      const group = new THREE.Group();
      group.position.copy(dir).multiplyScalar(radius);
      group.lookAt(0, 0, 0);
      group.rotateZ((Math.sin(i * 41.17) * 0.5) * 0.05);

      const frameMat = new THREE.MeshBasicMaterial({ color: 0x241a17, fog: true, transparent: true });
      const frame = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.07, h + 0.07), frameMat);
      frame.position.z = -0.03;
      group.add(frame);

      const imgMat = new THREE.MeshBasicMaterial({ color: 0xd9d4cc, map: loadTex(project.image), fog: true, transparent: true, side: THREE.FrontSide });
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), imgMat);
      group.add(plane);

      const ovMat = new THREE.MeshBasicMaterial({ map: overlayTex, transparent: true, opacity: 0.62, depthWrite: false, fog: true });
      const overlay = new THREE.Mesh(new THREE.PlaneGeometry(w, h), ovMat);
      overlay.position.z = 0.01;
      group.add(overlay);

      this.scene.add(group);
      const card = { group, plane, frame, overlay, imgMat, frameMat, ovMat, index: i, projectIndex, project, home: group.position.clone(), dir: dir.clone(), hover: 0, targetHover: 0 };
      plane.userData.card = card;
      this.cards.push(card);
    }
    this.cards.forEach((c) => c.group.scale.setScalar(0.001));
  }

  _bindEvents() {
    const el = this.canvas;
    el.addEventListener('pointerdown', this._onDown.bind(this));
    window.addEventListener('pointermove', this._onMove.bind(this));
    window.addEventListener('pointerup', this._onUp.bind(this));
    el.addEventListener('pointerleave', () => { if (this.hovered) this._setHover(null); });
    this._ro = new ResizeObserver(() => this._onResize());
    this._ro.observe(el);
    window.addEventListener('resize', () => this._onResize());
  }

  _onResize() {
    const { w, h } = this._size();
    if (w === 0 || h === 0) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h, false);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  }

  _updatePointer(e) {
    const r = this.canvas.getBoundingClientRect();
    this.pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    this.pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
  }

  _onDown(e) {
    if (this.state !== 'idle' || e.button !== 0) return;
    this.isDown = true; this.isDragging = false;
    this.downX = this.lastX = e.clientX; this.downY = this.lastY = e.clientY;
    this.velYaw = 0; this.velPitch = 0;
    this.lastInteract = performance.now();
  }

  _onMove(e) {
    this._updatePointer(e);
    if (this.isDown && this.state === 'idle') {
      this.lastInteract = performance.now();
      const dx = e.clientX - this.lastX, dy = e.clientY - this.lastY;
      this.lastX = e.clientX; this.lastY = e.clientY;
      if (!this.isDragging && Math.hypot(e.clientX - this.downX, e.clientY - this.downY) > 5) {
        this.isDragging = true; this.canvas.classList.add('is-dragging');
      }
      if (this.isDragging) {
        this.targetYaw -= dx * this.sens;
        this.targetPitch -= dy * this.sens;
        this.targetPitch = THREE.MathUtils.clamp(this.targetPitch, -this.maxPitch, this.maxPitch);
        this.velYaw = -dx * this.sens; this.velPitch = -dy * this.sens;
      }
    }
  }

  _onUp() {
    if (this.state === 'idle' && this.isDown && !this.isDragging && this.hovered) {
      this.openCard(this.hovered.index);
    }
    this.isDown = false; this.isDragging = false;
    this.canvas.classList.remove('is-dragging');
  }

  _setHover(card) {
    if (this.hovered === card) return;
    if (this.hovered) this.hovered.targetHover = 0;
    this.hovered = card;
    if (card) card.targetHover = 1;
    this.canvas.classList.toggle('is-hot', !!card);
    if (this.cb.onHover) this.cb.onHover(card ? card.project : null);
  }

  _raycastHover() {
    if (this.state !== 'idle') { if (this.hovered) this._setHover(null); return; }
    if (this.isDragging) { if (this.hovered) this._setHover(null); return; }
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hits = this.raycaster.intersectObjects(this.cards.map((c) => c.plane), false);
    this._setHover(hits.length ? hits[0].object.userData.card : null);
  }

  setVisible(v) { this.visible = v; }

  reveal() {
    if (this.revealed) return;
    this.revealed = true;
    const focus = this._fwdForYawPitch(this.targetYaw, this.targetPitch);
    const order = this.cards.map((c, i) => ({ i, d: c.dir.distanceTo(focus) })).sort((a, b) => a.d - b.d);
    order.forEach((o, k) => {
      gsap.to(this.cards[o.i].group.scale, { x: 1, y: 1, z: 1, duration: 1.3, delay: k * 0.03, ease: 'expo.out' });
    });
  }

  _fwdForYawPitch(y, p) {
    return new THREE.Vector3(-Math.cos(p) * Math.sin(y), Math.sin(p), -Math.cos(p) * Math.cos(y));
  }

  openCard(index) {
    if (this.state !== 'idle') return;
    const card = this.cards[index];
    if (!card) return;
    this.state = 'opening';
    this.activeIndex = index;
    this._setHover(null);
    this.canvas.classList.remove('is-hot');

    const dir = card.home.clone().normalize();
    const ty = shortestAngle(this.yaw, Math.atan2(-dir.x, -dir.z));
    const tp = Math.asin(THREE.MathUtils.clamp(dir.y, -1, 1));

    const tl = gsap.timeline({ onComplete: () => { this.state = 'open'; } });
    tl.to(this, { yaw: ty, pitch: tp, duration: 1.1, ease: 'power3.inOut', onUpdate: () => { this.targetYaw = this.yaw; this.targetPitch = this.pitch; } }, 0);
    const target = dir.multiplyScalar(3.0);
    tl.to(card.group.position, { x: target.x, y: target.y, z: target.z, duration: 1.15, ease: 'power3.inOut' }, 0);
    tl.to(card.group.scale, { x: 1.7, y: 1.7, z: 1.7, duration: 1.15, ease: 'power3.inOut' }, 0);
    tl.to(card.imgMat, { opacity: 1, duration: 0.5 }, 0);
    tl.to(card.imgMat.color, { r: 1, g: 1, b: 1, duration: 0.6 }, 0);
    tl.to(card.ovMat, { opacity: 0.1, duration: 0.6 }, 0);
    this.cards.forEach((c) => {
      if (c === card) return;
      tl.to([c.imgMat, c.frameMat, c.ovMat], { opacity: 0, duration: 0.55, ease: 'power2.in' }, 0);
      tl.to(c.group.scale, { x: 0.82, y: 0.82, z: 0.82, duration: 0.7, ease: 'power2.in' }, 0);
    });
    tl.to(this.particles.material, { opacity: 0.1, duration: 0.6 }, 0);
    tl.call(() => { if (this.cb.onOpen) this.cb.onOpen(card.project, card.projectIndex); }, null, 0.45);
  }

  closeCard() {
    if (this.state !== 'open' && this.state !== 'opening') return;
    const card = this.cards[this.activeIndex];
    this.state = 'closing';
    const tl = gsap.timeline({ onComplete: () => { this.state = 'idle'; this.activeIndex = -1; } });
    if (card) {
      tl.to(card.group.position, { x: card.home.x, y: card.home.y, z: card.home.z, duration: 1.0, ease: 'power3.inOut' }, 0);
      tl.to(card.group.scale, { x: 1, y: 1, z: 1, duration: 1.0, ease: 'power3.inOut' }, 0);
      tl.to(card.ovMat, { opacity: 0.62, duration: 0.6 }, 0);
      tl.to(card.imgMat.color, { r: 0.85, g: 0.83, b: 0.8, duration: 0.6 }, 0);
    }
    this.cards.forEach((c) => {
      if (c === card) return;
      tl.to([c.imgMat, c.frameMat], { opacity: 1, duration: 0.7, ease: 'power2.out' }, 0.15);
      tl.to(c.ovMat, { opacity: 0.62, duration: 0.7 }, 0.15);
      tl.to(c.group.scale, { x: 1, y: 1, z: 1, duration: 0.8, ease: 'power3.out' }, 0.1);
    });
    tl.to(this.particles.material, { opacity: 0.5, duration: 0.7 }, 0.1);
  }

  goToNext() {
    if (this.activeIndex < 0) return null;
    const prev = this.cards[this.activeIndex];
    const nextIndex = (this.activeIndex + 1) % this.cards.length;
    const next = this.cards[nextIndex];
    gsap.set(prev.group.position, { x: prev.home.x, y: prev.home.y, z: prev.home.z });
    gsap.set(prev.group.scale, { x: 1, y: 1, z: 1 });
    gsap.set(prev.imgMat, { opacity: 1 });
    gsap.set(prev.imgMat.color, { r: 0.85, g: 0.83, b: 0.8 });
    gsap.set(prev.ovMat, { opacity: 0.62 });

    this.activeIndex = nextIndex;
    const dir = next.home.clone().normalize();
    this.yaw = this.targetYaw = shortestAngle(this.yaw, Math.atan2(-dir.x, -dir.z));
    this.pitch = this.targetPitch = Math.asin(THREE.MathUtils.clamp(dir.y, -1, 1));
    const target = dir.clone().multiplyScalar(3.0);
    gsap.set(next.group.position, { x: target.x, y: target.y, z: target.z });
    gsap.set(next.group.scale, { x: 1.7, y: 1.7, z: 1.7 });
    gsap.set(next.imgMat, { opacity: 1 });
    gsap.set(next.imgMat.color, { r: 1, g: 1, b: 1 });
    gsap.set(next.ovMat, { opacity: 0.1 });
    return { project: next.project, projectIndex: next.projectIndex };
  }

  _tick() {
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const now = performance.now();
    if (!this.visible) return;       // pause rendering when section offscreen

    if (this.state === 'idle') {
      if (!this.isDragging) {
        this.targetYaw += this.velYaw; this.targetPitch += this.velPitch;
        this.targetPitch = THREE.MathUtils.clamp(this.targetPitch, -this.maxPitch, this.maxPitch);
        this.velYaw *= 0.94; this.velPitch *= 0.94;
        if (Math.abs(this.velYaw) < 1e-5) this.velYaw = 0;
        if (Math.abs(this.velPitch) < 1e-5) this.velPitch = 0;
      }
      if (!reduceMotion && !this.isDown && this.velYaw === 0 && now - this.lastInteract > 2600) {
        this.targetYaw += 0.0006;
      }
      const k = 1 - Math.pow(1 - 0.09, dt * 60);
      this.yaw += (this.targetYaw - this.yaw) * k;
      this.pitch += (this.targetPitch - this.pitch) * k;
    }

    this.camera.rotation.set(this.pitch, this.yaw, 0);

    this._raycastHover();
    if (this.state === 'idle') {
      const hk = 1 - Math.pow(1 - 0.16, dt * 60);
      this.cards.forEach((c) => {
        c.hover += (c.targetHover - c.hover) * hk;
        if (c.hover > 0.001 || c.targetHover > 0) {
          c.group.scale.setScalar(1 + c.hover * 0.15);
          const b = 0.85 + c.hover * 0.15;
          c.imgMat.color.setRGB(b, b * 0.985, b * 0.965);
          this._frameFrom.set(0x241a17);
          c.frameMat.color.copy(this._frameFrom).lerp(this._frameTo, c.hover);
          c.ovMat.opacity = 0.62 - c.hover * 0.45;
        }
      });
    }

    this.particles.rotation.y += dt * 0.01;

    this.camera.getWorldDirection(this._fwd);
    let best = -1, bestDot = -2;
    for (let i = 0; i < this.cards.length; i++) {
      const d = this._fwd.dot(this._tmp.copy(this.cards[i].dir));
      if (d > bestDot) { bestDot = d; best = i; }
    }
    if (best !== this.centeredIndex) {
      this.centeredIndex = best;
      const c = this.cards[best];
      if (this.cb.onCenter && c) this.cb.onCenter(c.projectIndex, c.project);
    }

    this.renderer.render(this.scene, this.camera);
  }
}
