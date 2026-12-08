# Pavan Rathod — Portfolio

Personal site of Pavan Rathod: software developer working across web development, AI automation and digital growth.

**Live:** https://pavanrr25.github.io/pavanportfolio/

## Stack

Plain HTML, CSS and vanilla JavaScript. No build step and no dependencies, so it deploys to GitHub Pages as-is.

- Inter + JetBrains Mono (Google Fonts)
- Technology icons from Devicon (jsDelivr CDN)
- Dark theme by default, with a light-theme toggle (saved in localStorage)

## Structure

```
.
├── index.html        # All sections: hero, about, what I do, skills, experience, projects, education, contact
├── styles.css        # Design tokens, layout, components, responsive rules
├── main.js           # Sticky nav, mobile menu, theme toggle, scroll reveal, active link, form validation
├── favicon.svg
├── .nojekyll
└── assets/
    ├── pavan.webp / pavan.jpg     # Profile photo
    ├── og.png                     # Social share image (1200×630)
    └── Pavan-Rathod-Resume.pdf    # Resume download
```

## Run locally

```bash
git clone https://github.com/Pavanrr25/pavanportfolio.git
cd pavanportfolio
python3 -m http.server 8000   # or: npx serve .
```

Then open http://localhost:8000.

## Deploy (GitHub Pages)

1. Commit and push to the `main` branch.
2. On GitHub: **Settings → Pages → Build and deployment → Deploy from a branch**, branch `main`, folder `/ (root)`.
3. The site updates at https://pavanrr25.github.io/pavanportfolio/ within a minute or two.

## Contact form

The form validates input in the browser and then opens the visitor's email app with the message pre-filled (no backend needed). To receive messages directly instead, point the form at a service such as Formspree and replace the `mailto:` step in `main.js`.
