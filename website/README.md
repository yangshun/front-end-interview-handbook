# Website

This website is built using Docusaurus 2, a modern static website generator.

Run the following commands from the repository root.

### Installation

```
$ vp install
```

### Local Development

```
$ vp run dev
```

This command starts a local development server and open up a browser window. Most changes are reflected live without having to restart the server.

### Build

```
$ vp run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

### Social images

The site serves the 1200 × 630 PNGs in [static/social](static/social). Rendering them is a separate local step that requires Google Chrome. A normal site build uses the checked-in images.

- Open [social/card.html](social/card.html) in a browser after installation to experiment with the JavaScript guide. Edit the SVG groups and CSS there to change the shared layout, typography, or company badge.
- Edit [social/highlighter.svg](social/highlighter.svg) for the paper, tangerine background, and doodles. Page illustrations live in [static/img/chapters](static/img/chapters), with [company logos](static/img/companies) and the [handbook logo](static/img/logo.svg) alongside them.
- [social/generate.mjs](social/generate.mjs) reads the headings and artwork from the production build. The optional `breaks` entries specify how many words go on each line before the final line. Translated guides use their own headings.

Run these commands from the repository root. Reuse an existing full build when only the design changes.

```sh
pnpm --dir website run build
pnpm --dir website run social --preview
```

Open `website/social/generated/index.html` to review the gallery. Each card has a standalone HTML file with automatic title fitting and an SVG with editable text and paths. The files embed their artwork and Mona Sans. Copy a card outside `generated/` before editing it individually. This directory is ignored by Git and is refreshed on each run.

When the layout is ready, update the PNGs, rebuild all locales, and check the published Open Graph and Twitter image URLs.

```sh
pnpm --dir website run social
pnpm --dir website run build
pnpm --dir website run social:check
```

### Deployment

```
$ GIT_USER=<Your GitHub username> USE_SSH=1 vp run deploy
```

If you are using GitHub pages for hosting, this command is a convenient way to build the website and push to the `gh-pages` branch.
