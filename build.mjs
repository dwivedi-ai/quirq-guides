// Builds the site into dist/: plain HTML, CSS and JavaScript, no dependencies.
//   node build.mjs
//   MEDIA_URL=https://… node build.mjs   when the films are served from another address
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import guides from "./src/guides.mjs";
import icons from "./src/icons.mjs";

const root = import.meta.dirname, dist = path.join(root, "dist"), src = path.join(root, "src");
const config = JSON.parse(fs.readFileSync(path.join(root, "site.config.json"), "utf8"));
const films = (process.env.MEDIA_URL || config.mediaUrl).replace(/\/$/, "");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rich = (s) => esc(s).replace(/`([^`]+)`/g, (_, c) => `<code${c.length > 30 ? ' class="long"' : ""}>${c}</code>`).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
const time = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
const two = (n) => String(n + 1).padStart(2, "0");
const icon = (name, cls = "") => `<span class="i i-${name}${cls ? ` ${cls}` : ""}">${icons[name]}</span>`;
const stamp = (file) => createHash("sha256").update(fs.readFileSync(path.join(src, file))).digest("hex").slice(0, 8);
const asset = (file) => `/assets/${file}?v=${stamp(file)}`;
const url = (g) => `/guides/${g.id}/`;
const media = (g) => { const at = `${films}/${g.id}/${g.id}`; return { video: `${at}-1080p.mp4`, poster: `${at}-poster.jpg`, captions: g.captions && `${at}.vtt` }; };
const image = (name, w, h, alt, more = "") => `<img src="${asset(`art/${name}.webp`)}" width="${w}" height="${h}" alt="${esc(alt)}"${more}>`;
const LAZY = ' loading="lazy"';
const MATERIAL = { video: "movie", pdf: "file", starter: "zip", data: "table", sources: "sources" };

function page({ title, description, body, header, cls, script, preload = "" }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#fbfaf7">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<link rel="icon" href="${asset("favicon.svg")}" type="image/svg+xml">
<link rel="preload" href="/assets/fonts/geist.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/caslon.woff2" as="font" type="font/woff2" crossorigin>${preload}
<link rel="stylesheet" href="${asset("site.css")}">
<script type="module" src="${asset(script)}"></script>
</head>
<body class="${cls}">
<a class="skip" href="#main">Skip to content</a>
${header}
<main id="main">
${body}
</main>
<div class="toast" role="status" aria-live="polite"></div>
</body>
</html>
`;
}

const brand = `<div class="brand"><a href="/" aria-label="Quirq Guides home"><span class="wordmark">${icons.wordmark}</span><span class="brand-rule"></span><span class="brand-name">Guides</span></a></div>`;
const masthead = `<header class="masthead"><div class="wrap">
${brand}
<form class="search" action="/guides/" role="search">${icon("search")}<input type="search" name="q" placeholder="Search guides, tools or outcomes" aria-label="Search guides, tools or outcomes" autocomplete="off" data-search><kbd aria-hidden="true">/</kbd></form>
<nav aria-label="Guides"><a class="nav-search" href="/guides/?q=" aria-label="Search guides">${icon("search")}</a><a href="/guides/">${icon("grid")}All guides</a></nav>
</div></header>`;
const mastheadLibrary = `<header class="masthead"><div class="wrap">
${brand}
<nav aria-label="Guides"><a href="/">${icon("back")}Guides home</a></nav>
</div></header>`;

// ---- home
const featured = guides.find((g) => g.ready);
const card = (g) => {
  const inner = `${image(g.id, 400, 236, g.art, ` class="art"${LAZY}`)}
<div class="card-title"><h3>${esc(g.title)}</h3>${g.ready ? icon("external") : '<span class="soon">Coming soon</span>'}</div>
<p>${esc(g.home)}</p>`;
  return g.ready ? `<li><a class="card" href="${url(g)}">${inner}</a></li>` : `<li class="card">${inner}</li>`;
};
const home = page({
  title: "Quirq Guides",
  description: "Follow a real project from the first instruction to a result you can check yourself.",
  cls: "home", script: "site.js", header: masthead,
  body: `<section class="hero wrap">
<h1>What will you <em>build${`<span class="underline">${icons.underline}</span>`}</em> with XO Cowork?</h1>
<p>Follow a real project from the first instruction to a result you can check yourself.</p>
</section>
<section class="featured wrap" aria-labelledby="featured">
<a class="featured-art" href="${url(featured)}" tabindex="-1" aria-hidden="true">${image(featured.id, 752, 452, featured.art, ' fetchpriority="high"')}</a>
<div class="lead">
<p class="label"><span class="burst">${icon("spark")}</span>Featured guide</p>
<h2 id="featured">${featured.titleLines.map(esc).join("<br>")}</h2>
<p class="outcome">${esc(featured.home)}</p>
<a class="button dark" href="${url(featured)}">Open guide${icon("arrow")}</a>
<p class="includes">${icon("movie")}${featured.materials.map((m) => `<span>${esc(m[1])}</span>`).join('<i aria-hidden="true">·</i>')}</p>
</div>
</section>
<section class="more wrap" aria-labelledby="more">
<div class="more-head"><h2 id="more">More to build</h2><a href="/guides/">Browse all guides${icon("arrow")}</a></div>
<ul class="cards">${guides.filter((g) => g !== featured).map(card).join("\n")}</ul>
</section>`,
});

// ---- library
const row = (g) => `<li class="row" data-id="${g.id}" data-materials="${g.materials.map((m) => m[0]).join(" ")}" data-words="${esc([g.title, g.home, g.library, g.keywords, ...(g.ready ? g.chapters : []).map((c) => c.title), ...g.materials.map((m) => m[1])].join(" "))}"${g.ready ? ` data-duration="${g.duration}" data-chapters="${esc(JSON.stringify(g.chapters.map((c) => [c.at, c.title])))}"` : ""}>
<div class="thumb">${image(`${g.id}-thumb`, 240, 136, "", LAZY)}<span class="seen" hidden><span></span></span></div>
<div class="about"><h3>${g.ready ? `<a href="${url(g)}">${esc(g.title)}</a>` : esc(g.title)}</h3>
<p data-text>${esc(g.library)}</p>
<ul class="materials">${g.materials.map(([k, label]) => `<li>${icon(MATERIAL[k])}${esc(label)}</li>`).join("")}</ul></div>
<div class="act">${g.ready ? `<a class="open" href="${url(g)}" aria-label="Open ${esc(g.title)}">${icon("arrow")}</a><div class="resume" hidden><a class="button dark" href="${url(g)}?resume">${icon("play")}<span>Resume at <b></b></span></a><p></p></div>` : '<span class="soon">Coming soon</span>'}</div>
</li>`;
const kinds = { video: "Video", pdf: "PDF", starter: "Starter files", data: "Sample data", sources: "Source list" };
const library = page({
  title: "Guide library · Quirq Guides",
  description: "Every Quirq guide, with its video, PDF and files.",
  cls: "library", script: "library.js", header: mastheadLibrary,
  body: `<section class="find wrap">
<h1><span class="book">${icons.book}</span>Guide library</h1>
<form class="finder" action="/guides/" role="search" id="search">
<label for="q">Search guides, tools or outcomes</label>
<div class="field">${icon("search")}<input id="q" type="search" name="q" autocomplete="off" data-search><button type="button" class="clear" aria-label="Clear search" hidden>${icon("close")}</button></div>
<div class="filter">${icon("filter")}<select name="material" aria-label="Show guides with"><option value="">All materials</option>${Object.entries(kinds).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select>${icon("down")}</div>
</form>
</section>
<section class="index wrap">
<h2 class="count" id="count" aria-live="polite">All guides</h2>
<ul class="rows" id="matches">${guides.map(row).join("\n")}</ul>
<div id="rest" hidden><h2 class="count">Other guides</h2><ul class="rows" id="others"></ul></div>
</section>`,
});

// ---- a guide
function guide(g) {
  const m = media(g), left = (t) => `${((t / g.duration) * 100).toFixed(3)}%`;
  const chip = (at) => `<a class="chip" href="?t=${Math.ceil(at)}" data-seek="${at.toFixed(3)}" aria-label="Play from ${time(at)}">${icon("play")}${time(at)}</a>`;
  const take = (label, copy, said, file) => `<div class="take"><button type="button" class="button light" data-copy="${esc(copy)}" data-copied="${said}">${icon("copy")}${label}</button>${file ? `<a href="/downloads/${file}" download aria-label="Download ${file}">${icon("download")}${file}</a>` : ""}</div>`;
  const everyAgent = g.agents.length > 1 ? g.agents.map((a) => `${a.name}\n\n${a.instructions}`).join("\n\n\n") : g.agents[0].instructions;
  const part = (b) => typeof b === "string" ? `<p>${rich(b)}</p>`
    : b.copy ? `<div class="message"><p>${esc(b.copy)}</p><button type="button" data-copy="${esc(b.copy)}" data-copied="Message copied" aria-label="Copy this message">${icon("copy")}</button></div>`
    : g.agents.map((a) => g.agents.length > 1 ? take(`Copy ${a.name} instructions`, a.instructions, `${a.name[0].toUpperCase() + a.name.slice(1)} instructions copied`, a.file) : take("Copy agent instructions", a.instructions, "Agent instructions copied", a.file)).join("\n");
  const step = (s, i) => `<section class="step" id="step-${i + 1}" aria-labelledby="h-${i + 1}">
<div class="do"><div class="step-head"><span class="num">${two(i)}</span><h2 id="h-${i + 1}">${esc(g.chapters[i].title)}</h2>${chip(g.chapters[i].at)}</div>
${s.body.map(part).join("\n")}</div>
<figure class="fig-${g.id}-${i + 1}"><div class="shot">${image(`${g.id}-step-${i + 1}`, ...s.picture.size, s.picture.alt, LAZY)}<button type="button" class="enlarge" data-zoom="${asset(`art/${g.id}-zoom-${i + 1}.webp`)}" data-w="${s.picture.zoom[0]}" data-h="${s.picture.zoom[1]}" aria-label="Enlarge screenshot">${icon("magnify")}</button></div>
<figcaption>${icon("caption")}<span>${rich(s.result)}</span></figcaption></figure>
</section>`;
  return page({
    title: `${g.title} · Quirq Guides`, description: g.promise.join(" "), cls: "guide", script: "guide.js", header: masthead,
    preload: `\n<link rel="preload" href="${m.poster}" as="image">`,
    body: `<section class="intro wrap"><div><h1>${esc(g.title)}</h1><p>${g.promise.map(esc).join(" <br>")}</p></div>
<button type="button" class="button light share">${icon("link")}Share guide</button></section>
<section class="watch wrap" aria-label="Video, chapters and resources">
<div class="player" id="player" data-id="${g.id}" data-duration="${g.duration}">
<video controls playsinline preload="metadata"${/^https?:/.test(m.video) ? ' crossorigin="anonymous"' : ""} poster="${m.poster}" src="${m.video}">${m.captions ? `<track kind="captions" srclang="en" label="English" src="${m.captions}">` : ""}</video>
<p class="caption" aria-hidden="true" hidden></p>
<button type="button" class="big-play" aria-label="Play the video" hidden>${icon("play")}</button>
<div class="failed" role="alert" hidden><p>The video can’t be loaded right now. The <a href="/downloads/${g.pdf.file}">PDF</a> covers the same steps.</p></div>
<div class="panel" hidden>
<div class="timeline"><div class="bar"><span class="elapsed"></span></div><span class="head"></span>
<input type="range" min="0" max="${g.duration}" step="0.1" value="0" aria-label="Seek">
${g.chapters.map((c, i) => `<button type="button" class="mark" style="left:${left(c.at)}" data-seek="${c.at.toFixed(3)}" aria-label="Chapter ${i + 1}: ${esc(c.title)}, ${time(c.at)}">${i + 1}</button>`).join("")}</div>
<div class="controls">
<button type="button" class="c-play" aria-label="Play">${icon("play")}<span class="pause" aria-hidden="true"></span></button>
<button type="button" class="c-mute" aria-label="Mute" aria-pressed="false">${icon("volume")}</button>
<span class="clock"><b>0:00</b> / ${time(Math.round(g.duration))}</span>
<button type="button" class="c-next" aria-label="Next chapter"><span>${esc(g.chapters[0].title)}</span>${icon("chevron")}</button>
<span class="gap"></span>
<button type="button" class="c-speed" aria-label="Playback speed: 1×">1×</button>
${m.captions ? `<button type="button" class="c-cc" aria-label="Captions" aria-pressed="false">${icon("cc")}</button>` : ""}
<button type="button" class="c-settings" aria-label="Settings" aria-expanded="false" aria-controls="settings">${icon("settings")}</button>
<button type="button" class="c-full" aria-label="Full screen">${icon("expand")}</button>
</div>
<div class="menu" id="settings" hidden>
<fieldset><legend>Speed</legend>${[0.75, 1, 1.25, 1.5, 2].map((v) => `<label><input type="radio" name="speed" value="${v}"${v === 1 ? " checked" : ""}><span>${v}×</span></label>`).join("")}</fieldset>
${m.captions ? '<label class="line">Captions<input type="checkbox" class="m-cc"></label>' : ""}
<label class="line">Volume<input type="range" class="m-volume" min="0" max="1" step="0.05" value="1"></label>
</div>
</div>
</div>
<aside>
<div class="aside-head"><h2>Chapters</h2><span>${icon("clock")}${time(Math.round(g.duration))}</span></div>
<ol class="chapters" style="--n:${g.chapters.length}">${g.chapters.map((c, i) => `<li><a href="?t=${Math.ceil(c.at)}" data-seek="${c.at.toFixed(3)}"${i ? "" : ' aria-current="true"'}><span class="dot">${two(i)}</span><span>${esc(c.title)}</span><time>${time(c.at)}</time></a></li>`).join("")}</ol>
<h2 class="res-head">Resources</h2>
<ul class="resources">
<li><a href="/downloads/${g.pdf.file}" target="_blank" rel="noopener">${icon("file")}<span>Read PDF</span><small>${g.pdf.note}</small>${icon("external")}</a></li>
<li><a href="/downloads/${g.zip.file}" download>${icon("zip")}<span>Download starter files</span><small>${g.zip.note}</small>${icon("download")}</a></li>
${g.prompts ? `<li><a href="/downloads/${g.prompts.file}" download>${icon("file")}<span>Download messages</span><small>${g.prompts.note}</small>${icon("download")}</a></li>
` : ""}<li><button type="button" data-copy="${esc(everyAgent)}" data-copied="Agent instructions copied">${icon("code")}<span>Copy agent instructions</span>${icon("copy")}</button></li>
</ul>
</aside>
</section>
<div class="steps wrap">
${g.steps.map(step).join("\n")}
<section class="verify" id="check" aria-labelledby="h-check">
<div class="do"><div class="step-head"><span class="num">${icon("check")}</span><h2 id="h-check">${esc(g.check.title)}</h2>${chip(g.check.at)}</div>
<p>${rich(g.check.body)}</p>
<ul>${g.check.results.map((r) => `<li>${icon("checked")}${esc(r)}</li>`).join("")}</ul></div>
${image(`${g.id}-check`, 494, 223, g.check.alt, LAZY)}
</section>
</div>
<nav class="reading${g.chapters.length > 4 ? " many" : ""}" aria-label="Steps in this guide"><div class="wrap">
<ol>${g.chapters.map((c, i) => `<li><a href="#step-${i + 1}"><span class="dot">${two(i)}</span><span class="name">${esc(c.title)}</span><time>${time(c.at)}</time></a></li>`).join("")}</ol>
<span class="reading-rule"></span>
<a class="button light" href="#player">${icon("movie")}Back to video</a>
</div></nav>
<dialog class="zoom" aria-label="Screenshot"><button type="button" class="zoom-close" aria-label="Close">${icon("close")}</button><div><img alt=""></div></dialog>
<script type="application/json" id="chapters">${JSON.stringify([...g.chapters, { at: g.check.at, title: g.check.title, after: true }])}</script>`,
  });
}

const missing = page({
  title: "Page not found · Quirq Guides", description: "This page doesn’t exist.", cls: "missing", script: "site.js", header: masthead,
  body: `<section class="hero wrap"><h1>This page doesn’t exist</h1><p>The guide may have moved. <a href="/guides/">See all guides</a></p></section>`,
});

// A guide that is ready needs its film: stop here rather than publish a player with nothing to play.
if (films.startsWith("/")) for (const g of guides.filter((x) => x.ready)) for (const f of Object.values(media(g)).filter(Boolean)) {
  const file = path.resolve(root, process.env.MEDIA_DIR || config.mediaDir, f.slice(films.length + 1));
  if (!fs.existsSync(file)) throw new Error(`${g.id} is marked ready, but ${path.relative(root, file)} is missing`);
}

fs.rmSync(dist, { recursive: true, force: true });
const put = (file, text) => { const f = path.join(dist, file); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text); };
put("index.html", home);
put("guides/index.html", library);
for (const g of guides.filter((x) => x.ready)) put(`guides/${g.id}/index.html`, guide(g));
put("404.html", missing);
for (const f of ["site.css", "site.js", "library.js", "guide.js", "favicon.svg"]) fs.cpSync(path.join(src, f), path.join(dist, "assets", f));
for (const d of ["fonts", "art"]) fs.cpSync(path.join(src, d), path.join(dist, "assets", d), { recursive: true });
fs.cpSync(path.join(src, "downloads"), path.join(dist, "downloads"), { recursive: true });
console.log(`dist/ built, ${guides.filter((g) => g.ready).length} of ${guides.length} guides ready, films at ${films}/`);
