# Albert Chiemele Olugu — personal brand site

React + TypeScript + Tailwind + GSAP/ScrollTrigger + Framer Motion + Lenis + Three.js.

    npm run dev      # develop
    npm run build    # typecheck + production build to dist/

## Photographs (action required)
No authentic photos could be collected: LinkedIn/Facebook are login-gated, gloopla.com returned 403, and gotni.africa's
public page had no photos of Albert. Per the brief, nothing was scraped or bypassed and no stand-in faces were used.
Every slot shows a labelled "Photo pending" placeholder until a file is dropped at the path listed in
`src/data/photos.ts` (e.g. `public/images/albert/albert-portrait-hero.jpg`). Use photos you own or have permission to use,
compress to ~1600px wide (≤300 KB). Also add `public/images/albert/albert-og-share.jpg` (1200×630) for social sharing.

## Contact form
POSTs JSON to `VITE_CONTACT_ENDPOINT` (e.g. Formspree) or, by default, `/api/contact.php` (included). The PHP handler stores
messages in `api/messages.jsonl` and emails `CONTACT_TO` if set (left blank — no address was invented).
Host `dist/` with the `api/` folder (Laragon/Apache) for it to work; otherwise the form shows a clear error.

## Content notes
Venture associations are described as "publicly associated" (GOTNI introduction) with no ownership claims. GOTNI Conference
2025 exact dates are unconfirmed and shown as "2025". Mindset themes are labelled as editorial reflections; only the
LinkedIn sentence is quoted, with attribution.

