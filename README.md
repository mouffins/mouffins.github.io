# mouffins.com

Static site (no build step). Files: index / blog / works / contact .html, style.css, hero.js (scribble title), site.js (works + blog data).

## Deploy on GitHub Pages
1. Put these files at the root of your Pages repo (mouffins.github.io) — keep your existing posts/ folder.
2. Settings → Pages → Custom domain: `mouffins.com` → Save, then tick Enforce HTTPS once the certificate is issued.
3. At your domain registrar add four A records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153, plus a CNAME `www` → `mouffins.github.io`. Remove any old A/CNAME records first. DNS can take up to 24 h.

## Adding content
- Objects / videos: edit ITEMS in site.js. `href` is where a card links (a page on this site or e.g. a YouTube URL); `img`/`srcset` are optional.
- Blog: edit POSTS in site.js.

- Photos of you (home page): edit PHOTOS in site.js, e.g. `{src:'img/me-1.webp',alt:'...'}`.

- Detail pages: works/*.html (one per item) and blog/*.html (one per post). Copy any of them as a starting point, then link it from ITEMS / POSTS in site.js. Icon: favicon.svg.

- New work: copy works/_template.html to works/your-name.html, edit the text/images, then add one line to ITEMS in site.js with `href:'works/your-name.html'`. "More works" on every work page fills itself (same type first, 3 items).

- The scribble title animation (hero.js) runs on index.html only; other pages use a plain header.

- New blog post: copy blog/_template.html to blog/your-post.html, write it, then add one line to POSTS in site.js (`{date:'YYYY-MM-DD',title:'...',url:'blog/your-post.html'}`). The blog list and the previous/next links update themselves.

- Site-wide: the top nav (links and order), footer and email address live in `SITE` at the top of site.js and are written into every page, so you never edit them page by page. The nav/footer in each HTML file is only a fallback.

- Project images: put a file named `hero.png` (or .jpg / .webp) in `img/<project>/`, where <project> is the page's file name (`works/afterimage.html` -> `img/afterimage/hero.png`). Nothing to list in site.js. The hero becomes the card in Works / Recent / More works and the first image on the project page. Extra images: add `<figure class="dmedia nat"><img src="../img/afterimage/detail-1.png" alt="..." loading="lazy"></figure>` to that project's page.
