# Tirtha India — Discover the Soul of India

An editorial travel, yoga, and spirituality website celebrating ancient Indian traditions, sacred landscapes, living craftsmanship, and mindful journeys across six regions: **Himalayas**, **Rajasthan**, **Hampi**, **Odisha**, **Uttar Pradesh**, and **Bihar**.

## Stack

- **React 19** + **TypeScript** + **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **GSAP + ScrollTrigger** for parallax, clip-path reveals, and entrance choreography
- **Lenis** for smooth scrolling (with `prefers-reduced-motion` support)
- **React Router** for destination directory and detail routes
- **Lucide React** for minimal icons

## Features

- Floating docked pill navigation with expandable numbered menu (`01.`–`06.`)
- Arch-framed hero section with editorial serif typography (`Cormorant Garamond`, `Italiana`, `DM Sans`)
- Sticky philosophy pull-quote with parallax floating photography lanes
- Full-bleed textured marquee dividers (`Journey Within`, `Destinations`)
- Alternating Roman-numeral Experiences showcase (`I.`–`VI.`)
- Asymmetric Selected Journeys grid with custom `View` cursor follower and dedicated destination detail pages (`/destinations/:slug`)
- Editorial Journal with category filtering and article reader modal
- Deep forest-green Newsletter band with validation and curated 2×2 material moodboard
- Minimal hairline-underline Contact & Journey Inquiry form with validation
- Responsive layouts verified across desktop (`1440×900`), tablet (`768×1024`), and mobile (`390×844`)

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Notes

- Newsletter and contact forms currently perform client-side validation and confirmation states only; connect them to an email/CRM backend for live submissions.
- Uploaded documentary yoga photographs live in `public/images/uploaded/` and supplementary editorial destination/experience photography lives in `public/images/editorial/`. Image paths are centralized in `src/data/content.ts`.
