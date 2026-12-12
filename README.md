# S P Nelson Roofing — website

A one-page site for S P Nelson Roofing (Guernsey) in plain HTML, with Tailwind CSS v3 compiled to a static stylesheet and a little vanilla JavaScript. It has no framework and loads nothing from a CDN.

## Folder layout

```
index.html            The site (hero, services, recent flat roof, contact + quote form)
thanks.html           Shown after the quote form is sent
404.html              Not-found page
assets/css/styles.css Compiled Tailwind (committed; rebuild with npm run build)
assets/js/main.js     Header shadow, active nav, photo reveal, lightbox, form validation
assets/fonts/         Self-hosted woff2 + OFL licences
images/brand/mark.svg Logo mark, redrawn as SVG from the Facebook profile image
images/work/          Job photos, WebP in two sizes (name.webp + name-sm.webp)
images/               Favicons, og-image.jpg (share card), site.webmanifest
src/input.css         Tailwind source + custom CSS
tailwind.config.js    Brand colours (named by role, with where each was sampled) and fonts
sitemap.xml, robots.txt
_fb-pack/             The Facebook source pack (not published: underscore folder)
_shots/               Screenshots for the team (not published)
```

## Brand

| Name | Hex | Used for |
|---|---|---|
| action | `#93121B` | Call / quote buttons, links, focus rings (logo lettering) |
| brand | `#BE1109` | Step numbers, nav underline (logo's stepped tiles) |
| maroon | `#4E1011` | Footer (logo's dark roof line) |
| ink | `#1E2227` | Text, hero overlay tint (cover photo slate, darkened) |
| surface | `#F3F4F5` / `#E3E7EC` | Page ground / work section band (banner sky and lead) |

Fonts: **Libre Baskerville** (headings; picked to echo the heavy roman capitals in the logo) and **Libre Franklin** (body). Both are OFL and self-hosted from @fontsource.

Logo: the Facebook logo is a flyer-style image with the phone number baked in, so the roof mark was **redrawn as a clean SVG** (`images/brand/mark.svg`) in the same colours. The name beside it is live text in Libre Baskerville capitals.

## Editing

- **Text:** edit `index.html` (and `thanks.html` / `404.html`).
- **Colours or fonts:** edit `tailwind.config.js`, then `npm install && npm run build`.
- **Adding a work photo:** export `name.webp` (about 1600px wide) and `name-sm.webp` (about 800px) into `images/work/`, then copy one `<li>` in the `#work` list and change the `href`, `src`, `alt`, `data-caption` and step text. Every `<a data-lb>` is picked up by the lightbox automatically.
- **Hours:** the Facebook page lists no opening hours, so none are shown. If Steve wants them, add a plain list in the contact section and `openingHoursSpecification` to the JSON-LD in `index.html`.
- There is no before/after slider. The flat roof job is shown as four stages instead, because the before and after photos are taken from different angles.

## Going live — checklist

- [ ] Client buys their domain in their own name (roughly £10 a year for .com, £30–40 for .gg)
- [ ] Help the client create a free Cloudflare account in their name; connect this repo to Cloudflare Pages on their account (production branch `main`, no build command, output = repo root) and add their domain to the Pages project
- [ ] Swap `https://sarniasites.github.io/s-p-nelson-roofing/` for the real domain everywhere: canonical, og tags, JSON-LD, sitemap.xml, robots.txt, the form's `_next`
- [ ] Switch the form from the team's email to the client's (`spnelsonroofing@yahoo.co.uk`?) and activate FormSubmit
- [ ] Confirm phone/email; get Steve to sign off the services wording (the pack only says "Slating, tiling, flat roofs" and "contractor and sub contractor")
- [ ] Assumptions to confirm: Steve is the owner (named in a review; "S P" initials); "since 1999" comes from the page's work entry "16 Aug 1999 – Present"; the four flat roof photos are one job in order; area covered is all of Guernsey
- [ ] Left out of the pack: the review counts, the single review (a testimonials section needs at least three), photo `img-008` (an old flat roof with no matching after shot) and near-duplicate photos `img-002`, `img-003`, `img-007`
- [ ] Optional: transfer the repo to the client's own GitHub if they want it

Source: built from the Facebook pack in `_fb-pack/` (not published on the live site).
