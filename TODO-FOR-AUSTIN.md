# TODO for Austin

## Decisions I need from you
1. **Bundle.** You asked me to copy the average price. I found no vendor that sells a website plus missed-call text-back as one package, so there is no average to copy. Standalone text-back runs about $17 to $297 a month (mostly $79 to $97); freelancer 5-page sites run about $1,500 to $5,000 (all vendor pages, unverified). Your $1,495 and $97/month are already at market, so I removed the $497/month bundle and left Business plus the text-back add-on. If you want a bundle discount, give me an exact price.
2. **Upgrade credit window.** I used 12 months ("what you've paid counts toward Business"). Change `pricing.upgradeCreditMonths` in `site.json` if you want a different number. Check that you can honor it.
3. **Reply time.** The site now says "within 1 business day." Change `replyTime` in `site.json` if that's wrong.
4. **Phone number on privacy and SMS-terms pages.** I changed (901) 403-7582 to (901) 321-0023. **Check your Twilio / carrier (A2P 10DLC) registration before deploying**: if the submitted policy pages listed 403-7582, a mismatch could matter.
5. **Cloudflare "JavaScript detections".** With `unsafe-inline` gone, the browser blocks the one inline script Cloudflare injects on each page. That logs one console error per page, which visitors don't see. **Decided 28 Dec 2026: leave it, nothing to do.** Cloudflare won't turn JavaScript detections off while Bot Fight Mode is on, and Bot Fight Mode is worth keeping.
6. **Service terms.** Answer the `[AUSTIN: ...]` items in `docs/website-service-terms-DRAFT.md`, then give it to a Tennessee attorney.

## Content I need (nothing is invented; each slot stays hidden until filled)
- Your photo: add the file under `assets/`, set `aboutPhoto` in `src/data/site.json` (`src`, `alt`, `width`, `height`). Alt text should say who is pictured and where.
- Reviews: add entries to `src/data/testimonials.json` (`quote`, `name`, `business`, `town`), real and with permission.
- Client work: add entries to `src/data/client-examples.json` with the owner's OK.
- City pages: local detail is from general public geography (road names, east-of-Bartlett/I-40 and Highway 70 positions), not firsthand. **Please verify all of it**. Arlington and Lakeland are thin: add anything real you know (businesses you've worked with, local events, drive times). The "about 20 minutes" and "about 15 minutes" figures were already on the site.
- Hero image is a sample site. Swap in your own photo or a real client screenshot when you have one.

## Accounts and settings to do
- **Email on your domain.** Cloudflare Email Routing is already set up (MX records exist). Create e.g. `hello@bartlettwebsitedesign.online` forwarding to your Gmail, add "Send mail as" in Gmail, then change `email` in `src/data/site.json`, run `npm run build`. Also update the DMARC `rua` address in DNS and the receiving address in your Web3Forms dashboard.
- **`www.bartlettwebsitedesign.online`** points to Netlify and has no working HTTPS. Either delete that CNAME or fix it (redirect to the apex, with a certificate). After that, tell me and I'll add `includeSubDomains` to HSTS (demo already sends it). I won't add `preload` without asking: it is hard to undo.
- **Turnstile.** Web3Forms supports it only on **Pro**. If you upgrade: create a Turnstile widget in Cloudflare, put the site key in the form and the secret key in the Web3Forms dashboard, and I'll wire it in (it needs a CSP entry for `challenges.cloudflare.com`). The honeypot stays either way.
- **DMARC** is `p=none` (monitor only). After a few weeks of clean reports, move to `quarantine`.
- **Lighthouse.** Not installed. Command is in `CHANGES.md`.

## Turn on two-factor sign-in (authenticator app or passkey, not SMS)
Cloudflare (DNS, Workers, Email Routing, Registrar if used) · GitHub (`troxerr/site-builder`: pushing to the production branch deploys the site) · the Gmail account `bartlett.website.design@gmail.com` (it receives form leads and resets passwords) · your domain registrar · Web3Forms · Twilio (SMS, and the `_twilio` DNS verification) · Render (demo host) · Netlify (www) · Google Business Profile and Search Console · Facebook page · any n8n / automation account that holds Twilio or form keys. Keep recovery codes offline. The Web3Forms access key in the form is public by design: in Web3Forms Pro you can restrict it to your domain.

## Before you deploy
- The branch is not pushed. Merging or pushing to `homepage-conversion-pass` deploys immediately.
- Spot-check on a Cloudflare preview build first: the home page, `/text-back/`, `/about/`, `/faq/`, `/demos/#showcase`, and the form (use the preview, not the live form, to test).
