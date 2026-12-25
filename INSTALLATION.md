# Installation Guide

Site: Albert Chiemele Olugu (React + Vite + TypeScript). Requires **Node.js 18+** (tested on 22) and npm.

---

## 1. Run it locally

```powershell
cd c:\laragon\www\albert
npm install          # first time only
npm run dev          # development server with hot reload
```

Open the address printed in the terminal, normally **http://localhost:5173**.

To preview the production build:

```powershell
npm run build        # outputs to dist/
npm run preview      # serves dist/ at http://localhost:4173
```

Notes:
- The contact form calls `/api/contact.php`. `npm run dev` and `npm run preview` don't run PHP, so locally the form will show its "could not be sent" message. This is expected. To test it fully, copy `dist/` and `api/` into a Laragon folder (see section 2, steps 2–3) and open it through Laragon's Apache.
- Photos are not included. Each empty slot shows "Photo pending" with its expected path; see `src/data/photos.ts`.

---

## 2. Deploy on cPanel (shared hosting with PHP)

Best option if you want the bundled PHP contact form.

1. **Build locally**
   ```powershell
   npm install
   npm run build
   ```
2. **Add photos first** (so they're included): put files in `public/images/...` and rebuild.
3. **Open cPanel → File Manager → `public_html`** (or the subdomain's folder).
4. **Upload the *contents* of `dist/`** (index.html, `assets/`, favicon.svg, `images/`) directly into `public_html`. Easiest: zip the contents of `dist/`, upload, then use *Extract*.
5. **Upload the `api/` folder** to `public_html/api/` (must contain `contact.php` and `.htaccess`). The `.htaccess` blocks public access to saved messages. Enable *Show Hidden Files* in File Manager's Settings to see it.
6. **Set the recipient email:** edit `public_html/api/contact.php` and change
   `$RECIPIENT = getenv('CONTACT_TO') ?: '';` to e.g. `$RECIPIENT = 'you@yourdomain.com';`.
   Use an address on your own domain for best email delivery.
7. **Make `api/` writable** (permissions `755` for the folder) so `messages.jsonl` can be created. Every message is saved there even if email fails.
8. **Enable SSL:** cPanel → *SSL/TLS Status* → run AutoSSL for the domain.
9. **Test:** open your domain, submit the contact form, and check for the email and for `api/messages.jsonl`.

Update later: rebuild, then re-upload the contents of `dist/` (don't overwrite `api/messages.jsonl`).

Alternative: no PHP? Use Formspree instead (see Vercel step 4) and skip the `api/` folder.

---

## 3. Deploy on Vercel

Vercel does **not** run PHP, so the contact form must use an external service such as [Formspree](https://formspree.io) (free tier available).

### A. Get a form endpoint
1. Create a Formspree account and a new form. Copy its URL, e.g. `https://formspree.io/f/xxxxxxxx`.

### B. Deploy via Git (recommended)
1. Push the project to GitHub/GitLab/Bitbucket. Make sure `node_modules` and `dist` are in `.gitignore`.
2. Go to vercel.com → **Add New → Project** → import the repository.
3. Settings (usually auto-detected):
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Under **Environment Variables** add:
   - `VITE_CONTACT_ENDPOINT` = your Formspree URL
5. Click **Deploy**. Every `git push` redeploys automatically.

### C. Or deploy with the CLI
```powershell
npm i -g vercel
vercel                # follow prompts (preview)
vercel env add VITE_CONTACT_ENDPOINT
vercel --prod
```

### D. Custom domain
Project → **Settings → Domains** → add your domain and set the DNS records Vercel shows. HTTPS is automatic.

> `VITE_` variables are baked in at build time. After changing one, redeploy.

---

## 4. Before going live checklist
- [ ] Add real, permitted photos under `public/images/` (see `src/data/photos.ts`) and `albert-og-share.jpg` (1200×630).
- [ ] Contact form tested end-to-end.
- [ ] Update the `canonical` and `og:image` URLs in `index.html` to your full domain (e.g. `https://yourdomain.com/`).
- [ ] Confirm the GOTNI conference 2025 dates and event details.

## Troubleshooting
| Problem | Fix |
|---|---|
| `npm` not found | Install Node.js LTS from nodejs.org, reopen the terminal |
| Blank page on cPanel | Files must be in the web root, not inside a `dist/` subfolder |
| Images show "Photo pending" | File name/path doesn't match `src/data/photos.ts` (case-sensitive on Linux hosts) |
| Form error on Vercel | `VITE_CONTACT_ENDPOINT` not set, or you didn't redeploy after setting it |
| Form error on cPanel | `api/contact.php` missing, or `api/` folder not writable |

