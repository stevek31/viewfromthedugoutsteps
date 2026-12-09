# View from the Dugout Steps

Baseball talk and the numbers behind it. This repo holds the brand kit, the post templates, the website and the automation for **View from the Dugout Steps** (viewfromthedugoutsteps.com).

- X: @viewdugoutsteps
- Instagram / Threads: @viewfromthedugoutsteps

## What's in here

| Folder | What it is |
| --- | --- |
| `brand/` | Brand guide, color and font tokens, logo SVGs |
| `templates/` | HTML templates for the X header and the two Instagram post types |
| `posts/` | One markdown file per post; the render script turns these into Instagram cards |
| `scripts/` | `render.mjs`, which fills the templates and saves PNGs |
| `site/` | The website (plain HTML, deployed to GitHub Pages) |
| `.claude/skills/` | The brand skill, so Claude applies the branding consistently |
| `.github/workflows/` | Deploys the site and renders the cards |

## One-time setup

1. Push this repo to GitHub.
2. In the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. To use viewfromthedugoutsteps.com, add the custom domain under **Settings → Pages**, then point the domain's DNS at GitHub Pages as GitHub's instructions describe.
4. Placeholder copy to replace before launch: the intro line and the three sample post cards in `site/index.html`.

## Publishing a post

1. Copy `posts/_example-stat.md` or `posts/_example-headline.md` to a new file (for example `posts/seventh-inning.md`) and fill in the front matter.
2. Commit and push. The **Render social cards** workflow runs and saves the PNGs.
3. Open the workflow run in the **Actions** tab and download the `social-cards` artifact.
4. Post the PNG on Instagram and X. The caption and X post text can live in the body of the markdown file.

To render locally instead: `npm install`, `npx playwright install chromium`, then `npm run render`. PNGs land in `out/`.

## Keeping the branding consistent

The brand skill lives in `.claude/skills/dugout-steps-brand/`. Claude Code picks it up automatically from this repo. To use it in the Claude app, zip that folder and upload it under Customize → Skills. The brand rules themselves are in `brand/BRAND.md`.
