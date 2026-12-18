<h1 align="center">STRIDE</h1>

<p align="center"><em>Own every stride.</em></p>

<p align="center">
  <a href="https://stride.techabdullahi.tech"><strong>Live demo</strong></a> ·
  <a href="#features">Features</a> ·
  <a href="#getting-started">Getting started</a> ·
  <a href="#deployment">Deployment</a>
</p>

![STRIDE One sneaker in black and electric lime, floating against a dark studio background](docs/hero.svg)

## Overview

**STRIDE** is a concept landing page for an imaginary premium running
sneaker brand. The page is built as a scroll-driven product story: a
floating hero shoe over giant typography, a speed marquee, a manifesto, an
interactive colourway switcher, a foam-technology section with animated
stats, a full-bleed runner moment, and a working waitlist form.

It is a single-page site written in plain HTML, CSS and JavaScript. Vite
handles development and bundling, GSAP with ScrollTrigger drives the
animation, and Lenis provides smooth scrolling. All product imagery was
generated for this concept, including the STRIDE lettering on the shoe.

**Live demo:** https://stride.techabdullahi.tech

> STRIDE is a fictional brand created as a portfolio piece. There is no
> real product, price, or checkout.

## Features

- **Floating hero shoe:** the STRIDE One drifts with an idle bob, follows
  your pointer with parallax tilt, and sinks as you scroll away, layered
  over solid and outlined giant typography.
- **Speed marquee:** an infinite strip of race-day phrases between the
  hero and the manifesto.
- **Colourway switcher:** three colourways (Volt Lime, Ember Orange,
  Arctic Blue) swap the shoe image, copy, and the whole page's accent
  colour with a slide-and-fade transition.
- **Technology section:** macro foam photography, three feature cards
  (StrideFoam™, carbon propulsion plate, AeroMesh upper), and animated
  stat counters for energy return, weight, stack height, and race life.
- **Runner moment:** full-bleed sprint photography with scroll parallax
  and a concept-athlete quote.
- **Waitlist form:** client-side email validation with a live status
  message. Nothing is sent or stored.
- **Accessible motion:** respects `prefers-reduced-motion`, keyboard
  focus states, skip link, semantic landmarks, and alt text throughout.
- **Fully responsive:** designed phone-first, tested at mobile and
  desktop widths.

## Tech stack

| Area | Tools |
| --- | --- |
| Markup | Semantic HTML5 with ARIA attributes |
| Styling | Hand-written CSS with custom properties, `clamp()`, `svh` units and media queries |
| Scripting | Vanilla JavaScript (ES modules), no UI framework |
| Animation | [GSAP](https://gsap.com/) 3 with the ScrollTrigger plugin |
| Smooth scroll | [Lenis](https://github.com/darkroomengineering/lenis) |
| Fonts | Self-hosted with [Fontsource](https://fontsource.org/): Oswald and Outfit |
| Imagery | AI-generated product renders created for this concept |
| Build tool | [Vite](https://vite.dev/) 8 |

## Project structure

```
stride/
├── docs/
│   └── hero.svg          # README hero image
├── public/
│   ├── favicon.svg        # Site icon
│   └── images/            # Generated product photography
├── src/
│   ├── main.js            # Intro, parallax, switcher, counters, form
│   └── styles.css         # All page styles and responsive rules
├── index.html             # Page markup and meta tags
├── vite.config.js         # Vite config (relative base path)
├── package.json
├── package-lock.json
├── LICENSE
└── README.md
```

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) **20.19+ or 22.12+** (required by Vite 8)
- npm (bundled with Node.js)
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/Crypto001-ai/stride.git
cd stride

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Open the local URL printed in the terminal (by default http://127.0.0.1:5173).

### Production build

```bash
npm run build     # outputs the static site to dist/
npm run preview   # serves dist/ locally to check the build
```

## Deployment

The Vite config sets `base: "./"`, so the built files in `dist/` use
relative asset paths and work from any folder or subpath. Deploy `dist/`
to any static host — Vercel, Netlify, Render, or GitHub Pages — with the
build command `npm run build` and output directory `dist`.

## License

[MIT](LICENSE) © Adeniran Abdullahi
