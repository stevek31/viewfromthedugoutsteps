---
name: dugout-steps-brand
description: Apply the View from the Dugout Steps brand (Night Game look) to posts, graphics, X headers, Instagram cards and web pages. Use for any on-brand content.
---

# View from the Dugout Steps: brand skill

Use this skill whenever you create or edit anything that carries the **View from the Dugout Steps** brand: Instagram cards, X headers and posts, website pages, captions, or graphics. Read `reference/brand-reference.md` in this folder for the exact values.

## Always

1. **Use the exact palette and fonts** from the reference file. Don't invent new colors or swap fonts.
2. **Use the real logo mark** (staircase of dots in a ring). Never redraw it differently, recolor it, or add effects.
3. **Name the source** on any stat. Never invent a number. If the data isn't available, keep the placeholder (for example `00.0`) and say so.
4. **Match the voice:** friendly and conversational, plain English first and the number second, no hype.
5. **Check contrast:** White or Mist text on Night or Slate; Night text on Floodlight yellow. No Data Blue text on yellow.

## Making a post

In this repo, each post is a markdown file in `posts/` with front matter, and `npm run render` (or the *Render social cards* workflow) turns it into a PNG using the templates in `templates/`.

- **Stat post:** `type: stat` with `stat`, `caption`, `source` (and optional `label`). Keep the stat to about five characters.
- **Headline post:** `type: headline` with `headline` and optional `tag`. Keep it under about 80 characters.
- Write the Instagram caption and the X post text in the body of the same file, in the brand voice.
- X posts: lead with the point, then the number. Use @viewdugoutsteps for the handle. Instagram and Threads: @viewfromthedugoutsteps.

## Sizes

- X header: 1500 × 500 (keep the bottom-left clear for the profile photo)
- Instagram post: 1080 × 1080
- Profile photo: 400 × 400, circular crop

## Before finishing

Confirm colors and fonts match the reference, the handle and source line are present, no number was made up, and the text fits inside the card without clipping.
