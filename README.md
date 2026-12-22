# Little Banyan Preschool & Kindergarten — Website

A five-page static website for a fictional Indian preschool in Indiranagar, Bengaluru.

## Live site

- Production: https://little-banyan.vercel.app
- Repository: https://github.com/shubrat42/little-banyan-preschool

Vercel serves the site as static files (`vercel.json` sets the Other preset and clean URLs, so `/about.html` is available at `/about`). Pushes to `main` deploy automatically. `server.js` is only for local development and is not used in production.

## Pages

| Page | File |
| --- | --- |
| Home | `index.html` |
| About Us | `about.html` |
| Programs & Classes | `programs.html` |
| Teachers & Activities | `teachers-activities.html` |
| Admissions & Contact | `admissions-contact.html` |

## Run locally

No build step is needed. Either open `index.html` directly, or start the included static server:

```bash
npm start
# http://localhost:4173
```

Set `PORT` to change the port: `PORT=8080 npm start`.

## Project structure

```
index.html, about.html, programs.html, teachers-activities.html, admissions-contact.html
assets/
  css/style.css        shared styles, design tokens, responsive rules
  js/components.js     icons, header, mobile drawer, footer, quick-enquiry modal, lightbox shell
  js/main.js           drawer, modal, form validation, tabs, accordion, slider, gallery, lightbox
  fonts/               local Quicksand, Source Sans 3 and Kalam web fonts
  images/              optimised photos and small decorative shapes
server.js              optional zero-dependency static server
```

## Features

- Shared header, footer, icons and quick-enquiry pop-up are injected by `components.js`, so every page stays consistent.
- Enquiry forms (quick pop-up and full form on the Admissions page) validate on the client, show field-level errors and a success panel with a generated reference number.
- Forms are front-end only: no data leaves the browser. Connect `form[data-form]` handlers in `assets/js/main.js` to a backend or form service before using the site to receive real enquiries.
- `admissions-contact.html?enquiry=visit#enquiry` pre-selects "Booking a campus visit". A `?program=Playgroup` query pre-selects the program.
- Teachers & Activities page includes filterable gallery and a keyboard-friendly lightbox (arrow keys, Escape).
- Respects `prefers-reduced-motion`.

## Brand details

- Phone: +91 80 4712 3456 · Admissions: +91 98450 12345 · WhatsApp: +91 98450 12345
- Email: hello@littlebanyan.in · admissions@littlebanyan.in
- Main campus: No. 42, 12th Main Road, HAL 2nd Stage, Indiranagar, Bengaluru, Karnataka 560038
- HSR extension campus: No. 18, 27th Main Road, Sector 2, HSR Layout, Bengaluru, Karnataka 560102

## Credits

See [CREDITS.md](CREDITS.md).
