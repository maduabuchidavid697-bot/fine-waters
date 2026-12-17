# FINE WATERS — Next.js + Tailwind CSS

A responsive multi-page demo website for FINE WATERS.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Pages
- `/` — Home / company overview
- `/products` — Bottled, sachet and dispenser water
- `/how-its-made` — Illustrative production journey
- `/faq` — Frequently asked questions
- `/inquire` — Enquiry form with WhatsApp or email handoff

## Before publishing
- The figures on the home page are illustrative demo figures, not verified company performance data.
- The production steps are generic examples. Replace them with the actual Fine Waters process before publishing.
- Confirm that you own or have permission to use every supplied photograph. Some supplied images may show third-party facilities, staff or branding. The site currently uses w1, w2, w3 and w5; the other supplied images are retained in `public/images` but not displayed.
- No NAFDAC number or certification claim has been invented.
- The enquiry form does not store submissions or send them to a server. It opens WhatsApp or the visitor's email app for review and sending.
- Confirm the WhatsApp number and email address before launch.

## Design notes
- Display font: DM Serif Display; interface font: Manrope. Both load from Google Fonts.
- Navigation opens separate routes rather than scrolling to page sections.
- The product strip advances automatically and also has manual position controls.
- Counters animate when the stats section enters view. The two supply-volume counters are explicitly marked as demo figures.
- Security response headers are configured in `next.config.mjs`.


## Supplied photo gallery
Seven additional Fine Waters photographs are stored in `public/images/` and used in the automatically advancing homepage gallery. Replace these files with licensed company photography when ready.
