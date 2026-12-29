// Serves the built site, and each guide's film, poster and captions at /media/.
//   node serve.mjs [port]    or PORT; 4321 when neither is set. HOST is this machine only, unless set
//   MEDIA_DIR     the folder with <id>/<id>-1080p.mp4, <id>-poster.jpg and <id>.vtt; media/ unless set
//   SITE_DIR      the built site; dist/ unless set
// Only the films of guides on the built site are served, so a draft's film can wait in the media folder.
// A film is sent in the byte ranges the player asks for, so a jump to a chapter fetches only what it needs.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { pipeline } from "node:stream";

const root = import.meta.dirname, config = JSON.parse(fs.readFileSync(path.join(root, "site.config.json"), "utf8"));
const port = Number(process.argv[2] || process.env.PORT || config.port), host = process.env.HOST || "127.0.0.1";
const site = path.resolve(root, process.env.SITE_DIR || "dist"), films = path.resolve(root, process.env.MEDIA_DIR || config.mediaDir);
const TYPE = { ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".svg": "image/svg+xml", ".webp": "image/webp", ".jpg": "image/jpeg", ".woff2": "font/woff2", ".mp4": "video/mp4", ".vtt": "text/vtt; charset=utf-8", ".pdf": "application/pdf", ".zip": "application/zip", ".txt": "text/plain; charset=utf-8", ".csv": "text/csv; charset=utf-8", ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" };
const MEDIA = new Set([".mp4", ".vtt", ".jpg"]);
// A working example is a page an agent wrote, served from our own address. The browser gives it nothing but what is inside its file: no
// network, and with the sandbox no access to the site or what the site saved. Never add allow-same-origin. The examples listed as
// exampleDownloads in site.config.json say that their download button works in a browser, so those may also save a file.
const EXAMPLE = {
  "content-security-policy": "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; form-action 'none'; base-uri 'none'; frame-ancestors 'self'; sandbox allow-scripts",
  "referrer-policy": "no-referrer",
};

const SAVES = { ...EXAMPLE, "content-security-policy": `${EXAMPLE["content-security-policy"]} allow-downloads` };

const server = http.createServer((req, res) => {
  const end = (code, head = {}) => { res.writeHead(code, { "content-length": 0, ...head }); res.end(); };
  if (req.method !== "GET" && req.method !== "HEAD") return end(405, { allow: "GET, HEAD" });
  const [address, query] = req.url.split("?");
  let name;
  try { name = path.posix.normalize(decodeURIComponent(address)); } catch { return end(400); }
  if (name.includes("\0") || !name.startsWith("/")) return end(400);
  if (name === "/health") return end(200);

  const film = name.startsWith("/media/");
  if (film && (!MEDIA.has(path.extname(name)) || name.includes("/.") || !fs.existsSync(path.join(site, "guides", name.split("/")[2], "index.html")))) return end(404);
  let file = film ? path.join(films, name.slice(7)) : path.join(site, name), code = 200;
  let stat = fs.statSync(file, { throwIfNoEntry: false });
  if (!film && stat?.isDirectory()) {
    if (!name.endsWith("/")) return end(301, { location: `${name.replace(/^\/+/, "/")}/${query ? `?${query}` : ""}` });
    stat = fs.statSync((file = path.join(file, "index.html")), { throwIfNoEntry: false });
  }
  if (!stat?.isFile()) {
    if (film) return end(404);
    stat = fs.statSync((file = path.join(site, "404.html")));
    code = 404;
  }

  const etag = `"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`, modified = stat.mtime.toUTCString();
  const versioned = name.startsWith("/assets/") && /(^|&)v=/.test(query ?? "");
  const head = {
    "content-type": TYPE[path.extname(file)] ?? "application/octet-stream", "accept-ranges": "bytes", etag, "last-modified": modified, "x-content-type-options": "nosniff",
    "cache-control": code === 404 ? "no-cache" : versioned ? "public, max-age=31536000, immutable" : film || name.startsWith("/assets/") ? "public, max-age=3600" : "no-cache",
    ...(code === 200 && name.startsWith("/examples/") ? (config.exampleDownloads.includes(name.split("/")[2]) ? SAVES : EXAMPLE) : {}),
  };
  const { range: asked, "if-range": unless, "if-none-match": known, "if-modified-since": since } = req.headers;
  if (code === 200 && (known ? known.split(/,\s*/).includes(etag) : since && Date.parse(since) >= Math.floor(stat.mtimeMs / 1000) * 1000)) {
    res.writeHead(304, head);
    return res.end();
  }
  let from = 0, to = stat.size - 1;
  const range = code === 200 && (!unless || unless === etag || unless === modified) && /^bytes=(\d*)-(\d*)$/.exec(asked ?? "");
  if (range && (range[1] || range[2])) {
    if (range[1]) { from = Number(range[1]); if (range[2]) to = Math.min(to, Number(range[2])); } else from = Math.max(0, stat.size - Number(range[2]));
    if (from > to) return end(416, { "content-range": `bytes */${stat.size}` });
    code = 206;
    head["content-range"] = `bytes ${from}-${to}/${stat.size}`;
  }
  res.writeHead(code, { ...head, "content-length": to - from + 1 });
  if (req.method === "HEAD" || !stat.size) return res.end();
  pipeline(fs.createReadStream(file, { start: from, end: to }), res, () => {});
});
server.listen(port, host, () => console.log(`Quirq Guides: http://${host}:${port}/  (media from ${films})`));
for (const s of ["SIGTERM", "SIGINT"]) process.on(s, () => { server.close(() => process.exit(0)); server.closeAllConnections(); });
