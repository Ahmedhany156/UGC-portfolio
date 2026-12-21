# Amira Nour: UGC Creator Portfolio
Static site (HTML, CSS, JavaScript). No build step: open `index.html`, or upload the folder to any host.

## Where to edit
- `js/config.js`: name, tagline, email, Instagram, TikTok, location, intro text, About bullets, "Why UGC" text, video rows, brands, services and process steps. An empty contact value hides its icon/line.
- Videos: put files in `videos/` and add `src: "videos/video-1.mp4"` to an item in `videos.hair` / `videos.life` (poster = a cover image). Empty rows are hidden.
- Brands section: names come from `brands` in `js/config.js` (name shows under each logo).
- Brand logos: `logos/<brand-name-slug>.png`; the name shows if a logo is missing.
- Photography polaroids: `photos` list in `js/config.js` (image + caption).
- Photos: `images/` (hero.jpg = top photo, framed.jpg = contact photo, gallery-1..6 = the rest).
- `css/style.css`: colours at the top (`--accent` is the coral script colour).

## The intro (css/intro.css, js/intro.js)
"Stop the Scroll": flashing words (edit `WORDS`), a wall of gallery photos, then the name and Enter. Plays once per visit; Skip/Esc close it; "Replay intro" is in the footer.
