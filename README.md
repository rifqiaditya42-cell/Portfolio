# Portfolio

Personal portfolio website (redesign in progress).

## Claude Code skills

`.claude/skills/` holds the design skills used when working on this site with Claude Code:

| Skill | Source |
|---|---|
| design-taste-frontend (tasteskill 2.5.1) | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) |
| frontend-design | [anthropics/skills](https://github.com/anthropics/skills) |
| no-ai-design-slop, audit-ai-design-slop, editorial-portfolio-chapters, build-awwwards-quality-sites, animation-on-scroll, gsap, tailwindcss | [mengto/skills](https://github.com/mengto/skills) |

## Website

Vite + React, GSAP ScrollTrigger and Lenis. Built from the approved Claude Design wireframe.

```bash
npm install
npm run dev      # local server
npm run build    # output in dist/
```

- `src/data/site.js`: home page copy, projects, case studies, testimonials.
- `src/data/details.js`: project detail pages (`/work/:id`), carried over from the previous site.
- `public/`: images, logos and showcase videos. New PNGs can be converted with `npm run optimize-images`.
- `netlify.toml`: build settings plus the SPA redirect so `/work/...` links don't 404.
- Motion respects `prefers-reduced-motion`: no smooth scroll, no reveals, static marquee, videos don't autoplay.
