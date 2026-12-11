# Harshil Dalal — Personal Website

A responsive one-page portfolio, built with React, TypeScript, Vite and CSS. The four sections share one continuous canyon landscape and are linked by a persistent navigation bar.

## Run on your Mac

1. Unzip the project and open the `personal-website` folder in Terminal or your editor.
2. Install Node.js 22 or newer (https://nodejs.org/) if `node -v` does not show a supported version.
3. Run:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173). Stop the server with Control-C.

## Production check

```sh
npm run build
npm run preview
```

The build command checks TypeScript and generates `dist/`. `npm install` will create `package-lock.json`; keep it in Git. No dependencies or lockfile were bundled because the package registry was inaccessible during generation. Run the actual production check locally before publishing.

## Edit the website

- `src/content.ts` — experience cards, company links, contact details.
- `src/main.tsx` — section markup, navigation, scroll progress and contact icons.
- `src/styles.css` — spacing, glass material, responsive behavior and background positioning.
- `public/images/narrows.webp` — latest locally hosted user-supplied canyon photograph (see DESIGN.md for attribution status).
- `public/images/logos/` — three cropped supplied marks and locally drawn SVG approximations for Google, Snapchat and Uber. Verify brand marks before public launch if exact artwork is important.
- `design/` — approved mockup and original supplied logo files; not served by Vite production builds.
- `index.html` — SEO metadata and page title.

## GitHub (you run these commands yourself)

Create an empty repository at https://github.com/new named `personal-website` in your account. Verify your identity and review files before committing. No commits or pushes have been made for you.

```sh
git init
git config user.name "Harshil Dalal"
# Set the email to your verified GitHub email or GitHub noreply address:
git config user.email "YOUR_VERIFIED_GITHUB_EMAIL"
git add .
git status
git commit -m "Initial personal website"
git branch -M main
git remote add origin https://github.com/harshildalall/personal-website.git
git push -u origin main
```

If using a different GitHub account or repository name, adjust the remote URL. Use your own credentials. Future updates: `git add .`, `git commit -m "Describe the update"`, `git push`.

## Vercel

1. Sign in to Vercel with GitHub and import the repository.
2. Select Vite as the framework, project root `.`, build command `npm run build`, output `dist`. No environment variables are needed. Vercel can detect the included config. After the lockfile exists, use `npm ci` for reproducible installs.
3. Deploy and inspect the temporary `.vercel.app` URL on desktop and mobile.
4. Add your purchased domain under project settings > Domains; follow the exact DNS records Vercel provides for your domain registrar. Wait for verification and HTTPS issuance.
5. Once the domain is set, optionally add canonical URL, absolute social preview image URL, and sitemap using that real domain. Do not invent a domain beforehand.

Before publishing, verify all role information is cleared for public sharing and test all external links. The real Narrows background is bundled locally. See DESIGN.md and AGENTS.md.


V1.4 update: transparent sandstone canyon silhouette with blue-green river replaces the HD favicon at `public/favicon.svg`.

V1.5 update: single serif H favicon replaces the canyon silhouette.


V1.8: mobile-only stacked full dates, two-row glass navigation with 44px targets, proximity snapping for tall cards, adaptive background crop (up to 155% of viewport height) with high-density static fallback, reduced-motion support. Latest uploaded photo preserved byte-for-byte; source and reuse rights still unconfirmed. Desktop layout unchanged.
