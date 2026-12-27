# Ikram Jeelani — Engineering Portfolio

My personal portfolio: **[ikramjeelani.github.io/portfolio](https://ikramjeelani.github.io/portfolio/)**

Mechatronics engineering student — projects, skills, certifications,
and education.

Built with plain HTML, CSS, and JavaScript — no framework, no build step —
deployed straight to GitHub Pages.

## How it's put together

| File | Role |
|------|------|
| `data.js` | All site content (profile, sections, projects, certifications, …) as plain JS objects |
| `index.html`, `project.html` | Page shells: home, and one reusable project page (`?id=` selects the project) |
| `site.js` | Builds both pages from `data.js`: header, sections, project write-ups, certificate viewer, light/dark switch |
| `styles.css` | All styling: colours for both themes at the top, responsive layout |
| `assets/Resume.pdf` | The résumé shown in the Résumé pop-up. Replace the file to update it; the pre-commit hook redraws `assets/Resume-preview.jpg` |
| `assets/og-image.png` | Picture shown when the site is shared |
| `scripts/` | Pre-commit helpers (via `.githooks/`): project share pages and certificate previews. `generate-web-images.py` is run by hand and makes the light picture copies in the `web/` and `thumbs/` folders |

No dependencies at runtime: fonts are self-hosted, and nothing loads from other sites.

## Run locally

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

(Opening `index.html` directly also works for a quick look.)
