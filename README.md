# S P Nelson Roofing — website

First-draft site for S P Nelson Roofing (Guernsey). Plain HTML and Tailwind CSS v3, compiled to one stylesheet, with a little vanilla JS. No frameworks and no runtime CDNs. All paths are relative, so it works on GitHub Pages and on the client's own domain.

```
index.html            the home page (one page: hero, services, a flat roof start to finish, reviews, contact)
thanks.html           shown after the quote form is sent
404.html              page-not-found
assets/css/styles.css compiled Tailwind (committed; rebuild with npm run build)
assets/js/main.js     menu, header, hero entrance, scroll reveals, services preview, lightbox, form checks
assets/fonts/         self-hosted Zilla Slab (600, 700) and Work Sans (variable) + OFL licences
images/brand/         logo.svg, mark.svg, mark-on-dark.svg (redrawn from the Facebook profile picture)
images/work/          job photos as WebP, name.webp (1600px) + name-sm.webp (800px)
images/               favicons, og-image.jpg (share card), site.webmanifest
src/input.css         Tailwind source + the site's own styles
tailwind.config.js    brand colours named by role, with where each was sampled
_fb-pack/             the Facebook source pack (not published: underscore folders are skipped by Pages)
_shots/               desktop and mobile screenshots for the team
```

## Brand

| Name | Hex | Used for |
|---|---|---|
| action | `#C42A2B` | Call and quote buttons, links, focus rings (the logo's stepped-roof red `#DC3735`, deepened for contrast) |
| brand | `#93121B` / `#7E1018` | logo lettering; the reviews band |
| brand-dark | `#4D1211` | the dark roof band in the logo |
| night | `#2A1012` | hero, contact and footer ground (the logo band taken almost to black) |
| blush | `#E6A8A8` | small accents and links on dark grounds (from the logo) |
| slate | `#484C53` / `#E3E7EC` | the slates and sky in the cover photo; the flat-roof section |
| surface | `#F6F4F2` | light background (the logo's white, warmed slightly) |
| ink | `#26191A` | body text |

Fonts: **Zilla Slab** (headings; a sturdy slab that follows the logo's heavy roman capitals) and **Work Sans** (body). Both OFL, self-hosted.

Logo: the Facebook profile picture is a low-quality JPEG, so the stepped gable and wordmark were **redrawn as SVG** (same shape, lettering layout and colours). `mark-on-dark.svg` swaps the dark roof band for cream so it reads on the dark header.

## Editing

- **Text:** edit `index.html` (and `thanks.html` / `404.html`). Header and footer are repeated in each file.
- **Colours / fonts:** `tailwind.config.js`, then `npm install && npm run build`.
- **Adding a work photo:** save `name.webp` (~1600px wide) and `name-sm.webp` (~800px) in `images/work/`, add a thumbnail `<li>` under "More photos" in `index.html` with `data-lb-open="N"`, and add `['name', 'Caption']` at position N in the `photos` list in `assets/js/main.js`.
- **The four-stage flat roof:** the `#job` section in `index.html`; each card's `data-lb-open` points into the same `photos` list.
- **Hours:** the Facebook page lists no opening hours, so none are shown. If Steve gives some, add them to the contact section and to the JSON-LD (`openingHoursSpecification`).
- **Before/after:** not used. The before and finished photos of the flat roof were taken from different spots and in different shapes, so a slider would not line up. The four-stage sequence shows the change honestly instead.

## Going live — checklist

- [ ] Replace the two placeholder review cards with real reviews (first name + surname initial), or remove them. Only one written review was in the pack (Trish D.).
- [ ] Client buys their domain in their own name (roughly £10 a year for .com, £30–40 for .gg)
- [ ] Help the client create a free Cloudflare account in their name; connect this repo to Cloudflare Pages on their account (production branch `main`, no build command, output = repo root) and add their domain to the Pages project
- [ ] Swap the GitHub Pages URL for the real domain everywhere: canonical, og tags, JSON-LD, sitemap.xml, robots.txt, the form's `_next`
- [ ] Switch the form from the team's email to the client's (`spnelsonroofing@yahoo.co.uk`?) and activate FormSubmit
- [ ] Confirm phone/email; get Steve to sign off the services wording
- [ ] Assumptions to check with Steve: "Steve and his team" (from the review); "since 1999" (from the page's work history, 16 Aug 1999); that he covers the whole island; the stage captions on the flat roof job; that tiling and slating repairs are both offered
- [ ] Left out of the pack: follower and review counts, the "100% recommend" figure, the Bing map link (it only points at "Guernsey"); no posts had text
- [ ] Optional: transfer the repo to the client's own GitHub if they want it

Source: built from the Facebook pack in `_fb-pack/` (not published on the live site).
