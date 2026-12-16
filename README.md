# Amigos — website

Draft site for Amigos, the cocktail bar at 49 North Plantation, St Peter Port. Plain HTML with Tailwind CSS v3 (compiled and committed) and a small vanilla JS file. No frameworks, no CDNs, all paths relative.

```
index.html        Home: photo-panel hero with the AMIGOS wordmark, genre ticker, the bar, residents, bucket band, Devil's Breath, photo strip, reviews, find us, closing band
drinks.html       The Amigos bucket (spirit + mixer picker), Devil's Breath, cocktails
gallery.html      Photos and posters with filters and a lightbox
visit.html        Map (click to load), address, hours, contact details, message form
thanks.html       Shown after the form is sent
404.html          Page not found
assets/css/       styles.css, compiled from src/input.css (do not edit by hand)
assets/js/main.js Menu, hero entrance, header, reveals, map, bucket picker, gallery, form
assets/fonts/     Big Shoulders Display + Work Sans (woff2, self-hosted) and their OFL licences
images/brand/     mark.svg: the sombrero skull, redrawn as a clean SVG
images/work/      Photos and posters as WebP (name.webp large, name-sm.webp small). The crowd, DJ, neon sign and bucket photos are crops of the photographic parts of their Facebook posters; ask the client for original photos to replace them at higher resolution.
images/           Favicons, og-image.jpg (share card), site.webmanifest
src/input.css     Tailwind source and all custom styles
tailwind.config.js Brand colours (named by role) and fonts
sitemap.xml, robots.txt
_fb-pack/         The Facebook source pack (not published: folders starting with _ are skipped by GitHub Pages)
_shots/           Desktop and mobile screenshots for sharing
```

## Brand

| Name | Hex | Used for |
|---|---|---|
| night | `#161435` | Main background, from the Facebook banner |
| club | `#0b0a1a` | Main dark ground (banner blue taken near-black) |
| night-deep | `#0e0d24` | Footer |
| lime | `#c3fc87` | Action colour (Call, buttons, links), from the logo lettering and skull mark |
| lime-deep | `#3f6a12` | Lime-family text on light backgrounds |
| heat | `#e45714` | Devil's Breath band, from the banner's orange |
| paper | `#f3eee4` / `#e8e1d2` | Light sections |
| ink | `#17162b` | Body text on light sections |

Fonts: **Big Shoulders Display** (headings, tall condensed capitals like the AMIGOS lettering) and **Work Sans** (body), both OFL, self-hosted.
Logo: the profile picture only shows the mark small (about 160px), so the sombrero skull was **redrawn as an SVG** in the same lime line style. The AMIGOS name is set as live text in Big Shoulders Display.

## Editing

- **Text:** edit the HTML file for that page. The header and footer are repeated in every page, so change them in each file.
- **Colours / fonts:** `tailwind.config.js` and `src/input.css`, then `npm install` (once) and `npm run build`.
- **Adding a photo:** save a large (~1200px) and small (~600px) WebP as `images/work/name.webp` and `name-sm.webp`, then copy one of the `<button class="g-item">` blocks in `gallery.html` and change the file names, `data-cat` (nights, drinks or bar), alt text and caption.
- **Hours:** the "Monday to Sunday / From 9pm" rows on `index.html` and `visit.html`, plus `openingHoursSpecification` in the JSON-LD on `index.html`.
- **Bucket picker:** the spirit and mixer buttons are radio inputs in `drinks.html`; add or remove one by copying an `<input>` + `<label>` pair.

## Going live — checklist

- [ ] Get proper photos of the bar, crowd and DJs from the client (the current ones are cropped from posters and some are low resolution)
- [ ] Replace the two placeholder review cards with real reviews (first name + initial), or remove them. Only one written review was in the pack.
- [ ] Client buys their domain in their own name (roughly £10 a year for .com, £30–40 for .gg). Note: the pack lists amigos.gg and the banner says amigos.com, so check which they already own.
- [ ] Help the client create a free Cloudflare account in their name; connect this repo to Cloudflare Pages on their account (production branch main, no build command, output = repo root) and add their domain to the Pages project
- [ ] Swap the GitHub Pages URL for the real domain everywhere: canonical, og tags, JSON-LD, sitemap.xml, robots.txt, the form's `_next`
- [ ] Switch the form from the team's email to the client's and activate FormSubmit
- [ ] Phone numbers are deliberately left off the site (Toby's call); the header, hero and mobile bar use Message us and directions instead. Confirm the email. The page lists cristovao.santos2415@gmail.com under contact info; its "Send email" button uses amigos2017@yahoo.com. The site uses the gmail one.
- [ ] Confirm opening hours: the pack only says "9pm nightly". Get closing times (and any closed nights) and add them.
- [ ] Get the client to sign off the drinks wording, the DJ line-up (Sisco and Redeye, from past posters). Prices are deliberately left off the site (Toby's call); the pack had £14 for the bucket
- [ ] Assumptions: the review quote is shown exactly as written; "Gordans gin" / "Morgans spiced gold" were corrected to Gordon's / Morgan's.
- [ ] Left out on purpose: the Tennerfest drinks meal post (£15, seasonal and over), dated event posters' dates, review/follower counts, the Instagram handle (only seen on a poster)
- [ ] Optional: transfer the repo to the client's own GitHub if they want it

Source: built from the Facebook pack in `_fb-pack/` (not published on the live site).
