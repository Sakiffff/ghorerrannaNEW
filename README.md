# GhorerRanna site

Static site, no build step. Files: `index.html`, `privacy.html`, `terms.html`, `style.css`, `main.js`, `assets/`.

1. **Mascot:** save the chef mascot PNG as `assets/chef-mascot.png` (the page hides it if missing).
2. **Waitlist:** create a Google Sheet, Extensions → Apps Script, paste `apps-script.gs`, Deploy → Web app (Execute as: Me, Access: Anyone). Paste the URL into `ENDPOINT` at the top of `main.js`.
3. **Deploy:** push to a new GitHub repo, import into Vercel (no settings needed), add `ghorerrannaapp.com` under Settings → Domains.
