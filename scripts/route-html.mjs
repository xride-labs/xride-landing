// After `vite build`: write one HTML file per route with its own title,
// description, canonical and social tags, plus 404.html and sitemap.xml.
// The SPA still renders the page; this makes deep links return 200 on
// Vercel (cleanUrls maps /about to about.html) and gives link previews
// the right text.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const seo = JSON.parse(readFileSync(join(root, "src", "seo.json"), "utf8"));
const shell = readFileSync(join(dist, "index.html"), "utf8");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function render({ title, description, url, noindex = false }) {
  let html = shell
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(description)}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(description)}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(title)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(description)}$2`);
  if (url) {
    html = html
      .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
      .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`);
  }
  if (noindex) {
    html = html
      .replace(/\s*<link rel="canonical"[^>]*>/, "")
      .replace("</head>", '  <meta name="robots" content="noindex" />\n  </head>');
  }
  return html;
}

const urls = [];
for (const [path, meta] of Object.entries(seo.routes)) {
  const url = `${seo.site}${path}`;
  urls.push(url);
  const file = path === "/" ? "index.html" : `${path.slice(1)}.html`;
  writeFileSync(join(dist, file), render({ ...meta, url }));
}

writeFileSync(
  join(dist, "404.html"),
  render({
    title: "Page not found — XRide Labs",
    description: "This page does not exist on xride-labs.in.",
    noindex: true,
  }),
);

const today = new Date().toISOString().slice(0, 10);
writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`)
    .join("\n")}\n</urlset>\n`,
);

console.log(`route-html: wrote ${urls.length} route pages, 404.html, sitemap.xml`);
