# Viraj Srivastav — Portfolio (React + Vite)

The single-file HTML portfolio, rebuilt as a proper component-based React app.
Same design, same animations — now organised into reusable components, data
files and custom hooks.

## Run it

```bash
npm install
npm run dev       # local dev server (http://localhost:5173)
npm run build     # production build → dist/
npm run preview   # preview the production build
```

Needs Node 18+.

## Project structure

```
viraj-portfolio-react/
├── index.html                  # Vite entry + fonts/meta (from the original <head>)
├── vite.config.js
├── package.json
├── public/
│   └── Viraj_Srivastav_Resume.pdf   # ← drop your real resume here (see below)
└── src/
    ├── main.jsx                # React entry
    ├── App.jsx                 # composes everything, owns theme + accent + ⌘K state
    ├── styles.css              # the full stylesheet (unchanged design tokens)
    ├── data.js                 # ALL content lives here (edit text/projects/etc.)
    ├── hooks/
    │   ├── useInView.js        # scroll-reveal / animate-on-view
    │   └── useMagnetic.js      # magnetic hover for buttons
    └── components/
        ├── Preloader.jsx       # count-up loader
        ├── CustomCursor.jsx    # dot + trailing ring
        ├── ScrollProgress.jsx  # top progress bar
        ├── NetworkCanvas.jsx   # particle network background
        ├── TopBar.jsx          # nav + scroll-spy + theme toggle + search
        ├── Hero.jsx            # scramble headline + typewriter + counters
        ├── Marquee.jsx
        ├── Skills.jsx          # donut chart + animated bars
        ├── AIWorkflow.jsx
        ├── Experience.jsx
        ├── Projects.jsx        # 3D tilt cards
        ├── ComponentLab.jsx    # live accent / elevation / radius controls
        ├── Learning.jsx
        ├── Contact.jsx         # controlled form + links
        ├── Footer.jsx
        ├── BackToTop.jsx
        ├── Reveal.jsx          # wrapper that fades sections in on scroll
        └── CommandPalette.jsx  # ⌘K palette
```

## How the vanilla JS became React

| Original (vanilla)                    | React version                                   |
|---------------------------------------|-------------------------------------------------|
| `document.getElementById` + listeners | `useRef` + `useEffect`                          |
| Single global IntersectionObserver    | `useInView` hook + `Reveal` component           |
| Global `ACCENT` / `NODE` variables    | `accent` / `theme` state in `App`, passed down  |
| Inline DOM string building            | `.map()` over arrays in `data.js`               |
| `localStorage` theme                  | `useState` initialiser + `useEffect` persist    |
| `⌘K` global keydown                   | `useEffect` keydown in `App`                    |

## Edit your content

Almost everything (projects, experience, skills, links, nav) is in
**`src/data.js`** — change it there and every section updates. No JSX editing
needed for normal updates.

## Add your resume

The hero "Resume" button links to `/Viraj_Srivastav_Resume.pdf`.
Put your PDF at `public/Viraj_Srivastav_Resume.pdf` and it'll be served at that
path automatically.

## Contact form on Netlify

The form keeps Netlify's attributes, but a Vite SPA needs a static copy of the
form so Netlify can detect it at build time. Add this hidden form inside
`<body>` in `index.html` if you deploy to Netlify:

```html
<form name="contact" netlify netlify-honeypot="bot-field" hidden>
  <input type="text" name="name" />
  <input type="email" name="email" />
  <textarea name="message"></textarea>
</form>
```

If you deploy elsewhere, swap the submit handler in `src/components/Contact.jsx`
for your own endpoint (Formspree, EmailJS, etc.).

## Deploy

Any static host works — build and upload `dist/`:

- **Vercel / Netlify:** import the repo, framework preset "Vite", build
  command `npm run build`, output `dist`.
- **GitHub Pages:** build, then publish `dist/` (set `base` in `vite.config.js`
  if serving from a sub-path).
