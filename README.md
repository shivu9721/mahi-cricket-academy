# Mahi Cricket Academy website
Static site: HTML5, CSS3, Vanilla JS, Bootstrap 5.3, Bootstrap Icons, Google Fonts. No build step.

## Before launch
1. **Domain**: canonical, Open Graph, JSON-LD and sitemap URLs use `https://shivu9721.github.io/mahi-cricket-academy`. When you move to a custom domain, run `python tools/set-domain.py https://www.yourdomain.com` from this folder.
2. **Contact details**: not published until verified. Provide phone, WhatsApp, email, hours and social links, then update the footer/contact blocks and `assets/js/config.js` (`whatsapp`).
3. **Forms**: set `formEndpoint` in `assets/js/config.js` (FormSubmit AJAX URL, EmailJS-backed proxy or Netlify Forms). Until set, forms say nothing was sent. Turf and indoor enquiries open WhatsApp once `whatsapp` is set. The hidden `_honey` field is spam protection. Never put private API keys in these files.
4. **Photos**: programme photos are in `assets/images/programmes/` (PNG; the beginner file is named `bigginer.png`). Still needed (JPEG): `assets/images/facilities/facility-3..6.jpg`, `turf/turf-1.jpg`, `indoor-games/indoor-1.jpg`. After uploading one, restore its commented-out `<img>` tag in `facilities.html` (and `index.html` for facility-3) and delete the placeholder next to it. Gallery: add files named `category_description.jpg` in `assets/images/gallery/` (categories: coaching, batting, bowling, fielding, turf, indoor, matches, events, teams, facilities, achievements) and rebuild/edit gallery.html. Photos are cropped to fit: 3:2 programmes/facilities/indoor, 16:9 turf, 4:3 about/gallery, 4:5 portraits, 16:10 teams, so keep the subject near the centre. Run `python tools/optimise-images.py`. Label any AI-generated images as illustrative and never use them as coach or player portraits.
5. **Analytics**: add the GA4 ID to `config.js` only after verified access and a consent notice is in place. No personal data is sent.

## Hosting
Keep the folder structure: `assets/` must sit next to `index.html`. On GitHub, drag the `assets` folder itself onto the upload page, not the files inside it.
Upload the folder contents to cPanel `public_html`, Hostinger, Netlify or GitHub Pages. Enable HTTPS and force https. Enable Gzip/Brotli and long browser caching for `assets/` (cPanel: `.htaccess` mod_deflate/mod_expires). `404.html` works for missing URLs at any depth on GitHub Pages and on a custom domain.

## Search setup (after launch)
Verify the site in Google Search Console and Bing Webmaster Tools, submit `/sitemap.xml`, inspect the home page URL, request indexing, then monitor Performance and Core Web Vitals. Nothing has been verified or submitted yet.

## Google Business Profile checklist (academy to complete)
Verify the profile; choose correct categories; add hours, website URL, phone; upload real photos; list confirmed services; keep name, address and phone identical to this site; collect genuine reviews. Not yet done.

## Maintenance
Back up the folder before edits. Keep `PENDING-INFORMATION.md` updated. Re-check JSON-LD at validator.schema.org after content changes.
