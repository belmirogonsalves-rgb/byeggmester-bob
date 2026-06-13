# Byggmester BOB — landing page redesign

A modern redesign concept for [byggmester-bob.no](https://byggmester-bob.no/) — the Stavanger
roofing specialist *"Vi er best på tak"*. Built as a fast, standalone front-end with a signature
interactive **spherical project gallery**.

## Stack
- **Vite** + vanilla JS/CSS
- **Three.js** — the orbital "prosjektkulen" gallery section
- **GSAP + ScrollTrigger** — scroll choreography, counters, page transitions
- **Lenis** — smooth scrolling

Brand-faithful to BOB: red `#A92B2A`, ink `#1D1D1D`, fonts **Outfit / Poppins / Roboto Slab**,
and the real BOB logo.

## Develop
```bash
npm install
npm run dev      # http://localhost:5173
```

## Build
```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build
```

## Deploy to GitHub Pages
This repo ships a workflow at `.github/workflows/deploy.yml` that builds the site and publishes it
on every push to `main`. To enable it:

1. Go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` (or run the *Deploy to GitHub Pages* workflow manually).

The site is built with a relative base, so it works under the project path
(`https://<user>.github.io/<repo>/`) without further configuration.

## Notes
This is a prototype/concept. The contact form is a front-end demo (no backend), project copy is
illustrative, and gallery imagery mixes BOB's real projects with licensed stock roof photography.
