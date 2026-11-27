# Kinda Jallad — Portfolio

Personal portfolio of **Kinda Jallad**, Software Engineer and Computer Systems Engineering student. It's a single-page site that presents my projects, skills and training. I designed it and built it from scratch with **React** and **hand-written CSS**, without CSS frameworks or UI kits.

![Portfolio — hero section, dark theme](docs/preview-home.webp)

> **Live site:** [kinda-jallad.vercel.app](https://kinda-jallad.vercel.app)

---

## Highlights

- **Custom design system.** Colors, type scale, spacing, radii, shadows and motion are CSS custom properties, documented in [`docs/design-system.md`](docs/design-system.md).
- **Dark and light themes.** The first visit follows the system preference, the visitor's choice is saved, and a script in `index.html` applies the theme before first paint so there's no flash.
- **Data-driven content.** Projects, skills, training, social links and profile text all live in `src/data/`. Adding a project means adding an object, not editing components.
- **Project filtering** with equal-size project cards. UI/UX case studies open on Behance, and development projects open an accessible details dialog built on the native `<dialog>` element.
- **Responsive from 360px to wide desktops.** Fluid typography uses `clamp()`, layouts use CSS Grid and Flexbox, and there's no horizontal overflow.
- **Accessible by default.** The site uses semantic landmarks, a skip link, visible focus states, labelled controls and keyboard-friendly dialogs and menus, and it respects `prefers-reduced-motion`.
- **Performance-minded.** Images are WebP with `srcset`, non-critical images lazy-load, and the only runtime dependency besides React is an icon set.

![Projects section](docs/preview-projects.webp)

## Tech stack

| Area | Tools |
|---|---|
| UI | React 18, JSX |
| Build | Vite 6 |
| Styling | Plain CSS: custom properties, Grid, Flexbox, `clamp()` |
| Icons | Lucide React, plus inline SVG brand icons |
| Fonts | Cormorant Garamond and Manrope (Google Fonts) |
| Tooling | Node scripts driving headless Chrome (smoke test and screenshots), Python + Pillow for image processing |

## Project structure

```
├── public/
│   ├── images/              # profile photo, project covers, certificates (WebP/JPG)
│   ├── favicon.svg
│   └── og-image.png         # social sharing preview
├── src/
│   ├── data/                # all site content: profile, skills, projects, experience, links
│   ├── hooks/               # useTheme, useActiveSection, useScrolled
│   ├── components/
│   │   ├── common/          # Reveal, SectionHeader, BrandIcon, ThemeToggle
│   │   ├── navigation/      # Header with mobile menu
│   │   ├── sections/        # Hero, About, Skills, Projects, Experience, Contact
│   │   ├── projects/        # ProjectCard, ProjectFilter, ProjectModal
│   │   └── layout/          # Footer
│   ├── styles/              # design tokens, global styles, typography, animations
│   ├── App.jsx
│   └── main.jsx
├── scripts/                 # image processing (covers, certificates)
├── tests/                   # smoke test and screenshot scripts
└── docs/                    # design system notes and README previews
```

Each component keeps its stylesheet next to it (`Hero.jsx` + `Hero.css`). Shared tokens and base styles live in `src/styles/`.

## Getting started

Requires **Node.js 18+**.

```bash
npm install
npm run dev        # start the dev server at http://localhost:5173
npm run build      # production build to dist/
npm run preview    # serve the production build locally
```

## Updating content

All content is plain JavaScript in `src/data/`. Components read from these files, so counts, filters and layouts update on their own.

| File | Contains |
|---|---|
| `profile.js` | Name, title, photo, hero and About text, "What I bring", personal info |
| `skills.js` | Skill groups and items |
| `projects.js` | Projects, filters, covers and links. The field reference is at the top of the file |
| `experience.js` | Training entries, related projects, certificates |
| `socialLinks.js` | LinkedIn, GitHub, YouTube, Behance, Instagram |
| `navigation.js` | Header and footer navigation |

### Add a project

1. Put the case-study header in `assets-src/headers/<name>.png` and run `python scripts/process-headers.py`.
   This creates `public/images/projects/<name>-cover-800.webp` and `-1600.webp`.
2. Append an object to `projects` in `src/data/projects.js`:

```js
// A UI/UX case study (the button opens Behance)
{
  id: 'my-app',
  name: 'My App',
  tagline: 'One sentence about the product.',
  kind: 'Booking app · Mobile',
  categories: ['uiux'],
  tags: ['User Research', 'Mobile', 'Figma'],
  cover: { ...coverImg('my-app'), alt: 'My App case study header' },
  links: { behance: 'https://www.behance.net/gallery/…' },
},
```

A development project uses `links: { live, repos }` instead. Its button then opens the in-site details dialog, so it can also have `summary`, `roles`, `gallery`, `stack` and `caseStudy` (see `modeljudge` for a full example).

The filter counts and the grid update automatically. To add a new filter, add `{ id, label }` to `projectFilters` and use that id in `categories`.

### Add a training entry

Append to `experience` in `src/data/experience.js`: `role`, `org`, `program`, `status`, `type`, `summary` and `points`. Optional fields:

- `projects`: project ids, shown as a gallery inside the entry
- `certificate`: `{ image, url }`. Put the original in `assets-src/certificates/` and run `python scripts/process-certificates.py`.

### Add a skill

Add the item to a group's `items` in `src/data/skills.js`, or add a new group. `span: 'wide'` makes a group take two columns on desktop.

## Quality checks

```bash
npm run build
npm run screens      # quick screenshots of key sections → tests/output/screens
npm run test:smoke   # full browser check: themes, navigation, filters, dialogs,
                     # mobile menu, horizontal overflow at 4 widths, console errors
```

Both scripts start a local preview server and drive headless Chrome over the DevTools protocol. They need no extra dependencies. Set `CHROME_PATH` if Chrome isn't installed in the default Windows location.

## Image pipeline

Original exports are kept locally in `assets-src/`, which isn't tracked. They are converted into optimized files in `public/images/`:

```bash
python scripts/process-headers.py       # case-study headers → responsive WebP covers (800w / 1600w)
python scripts/process-certificates.py  # certificates → high-quality WebP
```

## Deployment

The site is a static Vite build, so any static host works. On **Vercel**:

1. Import the GitHub repository.
2. Keep the detected settings: build command `npm run build`, output directory `dist`.
3. Deploy, then add the live URL at the top of this README.

## License

© Kinda Jallad. All rights reserved. The code is shared for viewing. The personal content, images and case studies may not be reused without permission.
