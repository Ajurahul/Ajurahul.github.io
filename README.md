# Aju K – Portfolio

React + TypeScript + Vite + Tailwind static site for https://ajurahul.github.io/, deployed with GitHub Actions.

Every page is **prerendered to static HTML at build time**, so ATS crawlers, search engines and link previews read real content without running JavaScript. The browser then hydrates it into the interactive app.

## Local development
```bash
npm install
npm run dev        # http://localhost:5173
npm run lint
npm run build      # type-check, build, then prerender every page into dist/
npm run ats-check  # verify headings, metadata, structured data, links and keywords in dist/
npm run ats-check -- --jd job.txt   # also score keyword overlap against a job description
npm run preview    # serve the production build
```

## Updating content
All content lives in `src/data/` (the UI never hard-codes it):

| File | Content |
| --- | --- |
| `profile.ts` | name, contact details, links, about text, hero copy |
| `experience.ts` | Comcast / Sky and Infosys timeline |
| `projects.ts` | featured projects, architecture diagrams, smaller builds |
| `skills.ts` | skill groups |
| `recognition.ts` | awards and certifications |

To update the resume, replace `public/resume/Aju_K_Java_Full_Stack_Resume.pdf` (keep the file name). The full CV is available at `public/cv/index.html`; its downloadable DOCX is `public/resume/Aju_K_CV.docx`.
Photos are in `public/images/` (`portrait.webp` is used in the hero and About, `og-image.png` for link previews). Project cards use accessible, code-drawn workflow illustrations. The browser tab icon is `public/favicon.svg`.

## Deploying to GitHub Pages
1. Replace the contents of the `Ajurahul.github.io` repository with this project (keep the `.git` folder), then push to `main`.
2. In the repository go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` installs, lints, builds and deploys on every push to `main`.

The repository is a user site, so the base path is `/`. For a project repository, build with `VITE_BASE=/repo-name/ npm run build`.
Project pages are real prerendered paths (`/projects/logiq/`). Old hash links (`#/projects/logiq`) redirect to them.

## SEO and ATS details
| File | Purpose |
| --- | --- |
| `scripts/prerender.mjs` | writes `index.html`, `projects/<id>/index.html`, `404.html` and `sitemap.xml`, with per-page title, description, canonical, Open Graph, Twitter and JSON-LD |
| `src/lib/seo.ts` | page titles, descriptions and structured data (Person / ProfilePage / BreadcrumbList) |
| `src/lib/analytics.ts` | Google Analytics measurement ID (placeholder is skipped at build; or set `GA_MEASUREMENT_ID`) |
| `public/robots.txt`, `public/llms.txt` | crawler and AI-tool friendly site summary |
| `scripts/ats-check.mjs` | build-time checks, also run in CI |

Keep the resume (`public/resume/Aju_K_Java_Full_Stack_Resume.pdf`) in sync with the site: same job titles, dates and technologies.

`_legacy-site/` holds the old Bootstrap site (images, fonts, CSS, JS). It is not used by the build and can be deleted.
