# Yeyo Beast — DIY Build Plans Website

A plain HTML/CSS static site (no build step, no framework, no required paid
services) for publishing free DIY build plans with Home Depot affiliate links,
a premium-plan upsell to Etsy, and a custom CAD design service.

## Structure

```
index.html                    Home page — plan grid, toolbox teaser, intro
about.html                    Bio, project timeline, toolbox detail, socials
cad-design.html                Custom CAD design service + request form
disclosure.html                Required FTC affiliate disclosure
plans/stairs.html              2-step wraparound box stairs plan (complete)
plans/patio-cover.html         16'x24' patio cover / pergola plan (complete)
plans/paver-patio.html         16'x24' paver patio plan (complete)
css/main.css                   Shared styling (cobalt / navy / amber palette, Inter font)
js/main.js                     Footer year, mobile menu, current-page highlight
js/design-request-form.js      Builds a mailto: link from the CAD request form
```

## Adding photos and videos

**Photos.** Keep your full-size originals in `Photos/` (this folder is git-ignored,
so it is never published — some originals contain GPS location data). Web-ready
copies (resized, metadata stripped) are made from them:

- `Photos/_web-ready/` holds a private web-ready copy of every photo, including the
  ones reserved for the paid PDFs. Nothing in this folder is published.
- `assets/img/` holds only the photos that appear on the public pages. Anything in
  this folder is public, so never put paid-pack photos here.
- `Photos/_photo-guide.html` (open it in your browser) lists every photo with its ID,
  where it is used, and notes. Use the IDs (like `pc-26`) when asking for changes.

To add a photo to a plan page, copy this block:

```html
<figure class="photo">
  <img src="../assets/img/paver-patio/08_p.jpg" width="1053" height="1400" loading="lazy" alt="Describe what's in the photo">
  <figcaption>Caption describing what's happening.</figcaption>
</figure>
```

Use `<div class="photo-grid">` around several `<figure>` blocks for a side-by-side row.

**Videos.** Upload the clip to YouTube, then replace a `video-placeholder` box with:

```html
<div class="video-embed">
  <iframe src="https://www.youtube.com/embed/VIDEO_ID" title="Short description" loading="lazy" allowfullscreen></iframe>
</div>
```

`VIDEO_ID` is the part after `v=` in the video's URL.

## Visitor stats

Stats are at https://yeyo23beast.goatcounter.com. The tracking code is in
`js/main.js`, which every page loads. Etsy button clicks show up as `etsy-...`
events, and local previews are not counted.

- To stop counting your own visits, open the live site once in each browser with
  `#toggle-goatcounter` on the end of the address.
- To see which app sent people, use `links.html?campaign=instagram` (or
  `tiktok`, `youtube`) as that app's bio link.

## Preview locally (free, no account needed)

From this folder, run:

```
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser. Stop the server with
Ctrl+C when you're done. No installs, no sign-ups, no cost.

## What's still a placeholder (search for these before going live)

- `href="#"` on affiliate links — swap in real Home Depot affiliate URLs
  once your application is approved (look for `affiliate-link` in each
  plan page; the RYOBI toolkit link already points to the real Home Depot
  product page and just needs affiliate tracking added).
- `href="#"` on "Get the Premium Pack on Etsy" buttons — swap in your Etsy
  listing URLs once they're published.
- `[Add photo: ...]` placeholders in `about.html` — swap in real photos
  when ready.
- The design-request form currently opens a pre-filled email (no backend
  needed) addressed to yeyoesparza23@gmail.com. If you deploy on Netlify,
  you can upgrade it to a real form handler for free by adding
  `data-netlify="true"` to the `<form>` tag.

## Deploying for free (no domain purchase required)

Either of these gives you a public URL at zero cost — no trial, no credit
card:

**GitHub Pages**
1. Create a free GitHub account and a new repository.
2. Push this folder's contents to that repository.
3. In the repo's Settings → Pages, set the source to the main branch.
4. Your site is live at `https://<username>.github.io/<repo>/`.

**Cloudflare Pages**
1. Create a free Cloudflare account.
2. Create a new Pages project and connect this repository (or use direct
   upload via the dashboard — no git required).
3. Leave the build command empty (this is a static site, nothing to build).
4. Your site is live at `https://<project>.pages.dev`.

A custom domain (~$10–15/year) is optional and can be added to either
option later — it is not required to have a free, working, public site.
