# Aju K – Portfolio

React + TypeScript + Vite + Tailwind static site for https://ajurahul.github.io/, deployed with GitHub Actions.

## Local development
```bash
npm install
npm run dev        # http://localhost:5173
npm run lint
npm run build      # type-check + production build into dist/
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

To update the resume, replace `public/resume/Aju_K_Resume.pdf` (keep the file name).
Photos are in `public/images/` (`portrait.webp` is used in the hero and About, `og-image.png` for link previews). Project cards use accessible, code-drawn workflow illustrations. The browser tab icon is `public/favicon.svg`.

## Deploying to GitHub Pages
1. Replace the contents of the `Ajurahul.github.io` repository with this project (keep the `.git` folder), then push to `main`.
2. In the repository go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` installs, lints, builds and deploys on every push to `main`.

The repository is a user site, so the base path is `/`. For a project repository, build with `VITE_BASE=/repo-name/ npm run build`.
Project pages use hash routes (`#/projects/logiq`), so no server rewrites are needed.
