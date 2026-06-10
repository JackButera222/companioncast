# CompanionCast — Website

A fast, dependency-free static site for [companioncast.net](https://companioncast.net).
No WordPress, no build step — just three files.

## Structure

- `index.html` — all content (hero, stats, shows, services, about, testimonials, contact)
- `styles.css` — design system (Fraunces + Inter, cream/plum/raspberry palette)
- `script.js` — show roster data, scroll reveals, stat counters, testimonial carousel, mobile nav

## Run locally

```sh
python3 -m http.server 4173
# open http://localhost:4173
```

## Edit content

- **Shows**: edit the `SHOWS` array at the top of `script.js`.
- **Testimonials / team / copy**: edit `index.html` directly.
- **Contact email**: search for `hello@companioncast.net` in `index.html` and replace.

## Deploy

Upload the folder to any static host — Netlify, Vercel, Cloudflare Pages, or GitHub Pages.
Point the `companioncast.net` DNS at the host and you're done.
