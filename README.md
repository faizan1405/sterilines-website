# Sterilines website

Static site: plain HTML, CSS and JavaScript. No build step.

## Run locally

```
python3 -m http.server 8000
```

Open http://localhost:8000. Opening `index.html` directly from disk turns the glass and liquid effects off.

## Where to edit

| What | File |
|---|---|
| WhatsApp number, email, wiper timing, ranges, products, industries | `js/content.js` |
| Headings and page text | `index.html` |
| Colours, spacing, type | `css/site.css` |
| Hero glass and wiper | `js/glass.js` |
| Range beads | `js/beads.js` |
| Manufacturing ripples | `js/ripple.js` |
| Scroll, enquiry form, menu | `js/site.js` |

## Before launch

- Set `whatsapp` and `email` in `js/content.js`. Until then the enquiry form only offers a Copy button.
- Replace `assets/sterilines-logo.png` with the original logo artwork.
- Publish certifications only with proof from the client.
