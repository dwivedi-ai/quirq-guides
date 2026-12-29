// Builds the site into dist/ from the folders in guides/: plain HTML, CSS and JavaScript, no dependencies.
//   node build.mjs
//   node build.mjs --drafts              the same, with every complete draft, into work/drafts for a look on this machine
//   MEDIA_URL=https://… node build.mjs   when the films are served from another address
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { checkGuide } from "./src/check-guide.mjs";
import { imageSize } from "./src/files.mjs";
import icons from "./src/icons.mjs";
import { PRIVATE, readGuide } from "./src/read-guide.mjs";

const root = import.meta.dirname, src = path.join(root, "src"), drafts = process.argv.includes("--drafts");
const dist = path.resolve(root, process.env.SITE_DIR || (drafts ? "work/drafts" : "dist")), shelf = path.resolve(root, process.env.GUIDES_DIR || "guides");
const config = JSON.parse(fs.readFileSync(path.join(root, "site.config.json"), "utf8"));
const films = (process.env.MEDIA_URL || config.mediaUrl).replace(/\/$/, ""), reels = path.resolve(root, process.env.MEDIA_DIR || config.mediaDir);
const time = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

// ---- the guides. One marked ready with anything missing stops the build; a draft is never part of the site.
const guides = [], refused = [], published = new Map();
for (const id of fs.readdirSync(shelf, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name)) {
  const g = readGuide(path.join(shelf, id), id), { problems, notes } = checkGuide(g, { config, stage: "site", films: films.startsWith("/") ? path.join(reels, id) : films });
  for (const n of notes) console.log(`${id}: ${n}`);
  if (g.status === "draft") {
    console.log(`${id}: draft, not published${problems.length ? `. ${problems.length} to fix${drafts ? `\n${problems.map((p) => `  ✗ ${p}`).join("\n")}` : ""}` : ", complete"}`);
    if (!drafts || problems.length) continue;
    g.ready = true;
  } else if (problems.length) refused.push(`${id} is marked ${g.status}, but:\n${problems.map((p) => `  ✗ ${p}`).join("\n")}`);
  guides.push(g);
}
if (refused.length) { console.error(`\nNothing was built.\n${refused.join("\n")}`); process.exit(1); }
/** Curly quotes and apostrophes in the words around the messages. Messages, code and file names stay as typed. */
const curl = (s) => s.replace(/`[^`]*`|["']/g, (m, i) => {
  if (m.length > 1) return m;
  const opens = /^$|[\s([“‘*—–/]/.test(s[i - 1] ?? "") && /[\p{L}\p{N}`*₹$"'“‘]/u.test(s[i + 1] ?? "") && !/^'\d\ds?\b/.test(s.slice(i));
  return m === '"' ? (opens ? "“" : "”") : opens ? "‘" : "’";
});
for (const g of guides) {
  for (const k of ["title", "home", "library", "art"]) g[k] = curl(g[k]);
  g.promise = g.promise.map(curl); g.honest = g.honest.map(([what, text]) => [what, curl(text)]);
  g.chapters = g.chapters.map((c) => ({ ...c, title: curl(c.title) }));
  for (const s of [...g.steps, ...(g.check ? [g.check] : [])]) { for (const k of ["title", "result", "picture"]) s[k] = curl(s[k]); s.results = s.results.map(curl); s.body = s.body.map((b) => (typeof b === "string" ? curl(b) : b)); }
  for (const c of g.sources) { c.what = curl(c.what); c.who = curl(c.who); }
}
const place = (g) => { const k = config.originals.indexOf(g.id); return k < 0 ? 100 + Number(g.number.slice(1)) : k; };
guides.sort((a, b) => place(a) - place(b));
for (const g of guides) {
  const messages = [...g.steps, ...(g.check ? [g.check] : [])].flatMap((s) => s.body.filter((p) => p.copy).map((p) => [s.title, p.copy]));
  g.agents = g.agents.map((file) => {
    const t = fs.readFileSync(path.join(g.folder, "agents", file), "utf8").trim();
    return { file: g.inStarter.has(file) ? null : file, name: t.split("\n")[1], instructions: t.split(/^Instructions\n/m)[1].split(/^\nSettings\n/m)[0].trim() };   // one in the ZIP needs no download of its own
  });
  if (g.ready && !g.messages && g.number && messages.length) { g.messages = `${g.id}-messages.txt`; published.set(g.messages, `${g.title}\n\n${messages.map(([step, text]) => `${step}\n\n${text}`).join("\n\n\n")}\n`); }
  g.materials = g.ready ? [["video", `${time(Math.round(g.duration))} video`], ["pdf", `${g.pages}-page PDF`], ["starter", "Starter files"], ...(g.example ? [["example", "Working example"]] : []), ...(g.answer ? [["answer", "Answer key"]] : [])]
    : g.comingWith.map((label) => [{ Video: "video", PDF: "pdf", "Sample data": "data", "Source list": "sources" }[label] ?? "starter", label]);
}
const topics = config.topics.map((name) => ({ name, id: name.toLowerCase().replace(/[^a-z]+/g, "-"), guides: guides.filter((g) => g.topic === name).sort((a, b) => Boolean(b.ready) - Boolean(a.ready)) })).filter((t) => t.guides.length);   // what can be opened comes first
const many = guides.length >= config.manyFrom, bodyClass = many ? " many" : "";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rich = (s) => esc(s).replace(/`([^`]+)`/g, (_, c) => `<code${c.length > 30 ? ' class="long"' : ""}>${c}</code>`).replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>");
const two = (n) => String(n + 1).padStart(2, "0");
const icon = (name, cls = "") => `<span class="i i-${name}${cls ? ` ${cls}` : ""}">${icons[name]}</span>`;
const stamp = (file) => createHash("sha256").update(fs.readFileSync(path.join(src, file))).digest("hex").slice(0, 8);
const asset = (file) => `/assets/${file}?v=${stamp(file)}`;
const url = (g) => `/guides/${g.id}/`;
const media = (g) => { const at = `${films}/${g.id}/${g.id}`; return { video: `${at}-1080p.mp4`, poster: `${at}-poster.jpg`, captions: `${at}.vtt` }; };
const picture = (g, name) => { const file = path.join(g.folder, "pictures", `${name}.webp`); return { size: imageSize(file), url: `/assets/art/${g.id}-${name}.webp?v=${createHash("sha256").update(fs.readFileSync(file)).digest("hex").slice(0, 8)}` }; };
const hasPicture = (g, name) => fs.existsSync(path.join(g.folder, "pictures", `${name}.webp`));   // only the check's larger view may be left out
const image = (g, name, w, h, alt, more = "") => `<img src="${picture(g, name).url}" width="${w}" height="${h}" alt="${esc(alt.replace(/\*\*([^*]+)\*\*|`([^`]+)`/g, "$1$2"))}"${more}>`;   // a description is read out, so without bold and code marks
const LAZY = ' loading="lazy"';
const MATERIAL = { video: "movie", pdf: "file", starter: "zip", data: "table", sources: "sources", example: "external", answer: "check" };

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
const featured = guides.find((g) => g.id === config.featured && g.ready) ?? guides.find((g) => g.ready);
const others = guides.filter((g) => g !== featured);
// Up to six cards: all of them while there are few, and later the newest that are ready. The list of topics then holds every guide.
const cards = many ? others.filter((g) => g.ready).sort((a, b) => (a.published < b.published ? 1 : a.published > b.published ? -1 : place(b) - place(a))).slice(0, 6) : others;
const card = (g) => {
  const inner = `${image(g, "card", 400, 236, g.art, ` class="art"${LAZY}`)}
<div class="card-title"><h3>${esc(g.title)}</h3>${g.ready ? icon("external") : '<span class="soon">Coming soon</span>'}</div>
<p>${esc(g.home)}</p>`;
  return g.ready ? `<li><a class="card" href="${url(g)}">${inner}</a></li>` : `<li class="card">${inner}</li>`;
};
const home = page({
  title: "Quirq Guides",
  description: "Follow a real project from the first instruction to a result you can check yourself.",
  cls: `home${bodyClass}`, script: "site.js", header: masthead,
  body: `<section class="hero wrap">
<h1>What will you <em>build${`<span class="underline">${icons.underline}</span>`}</em> with XO Cowork?</h1>
<p>Follow a real project from the first instruction to a result you can check yourself.</p>
</section>
<section class="featured wrap" aria-labelledby="featured">
<a class="featured-art" href="${url(featured)}" tabindex="-1" aria-hidden="true">${image(featured, "card", 752, 452, featured.art, ' fetchpriority="high"')}</a>
<div class="lead">
<p class="label"><span class="burst">${icon("spark")}</span>Featured guide</p>
<h2 id="featured">${esc(featured.title)}</h2>
<p class="outcome">${esc(featured.home)}</p>
<a class="button dark" href="${url(featured)}">Open guide${icon("arrow")}</a>
<p class="includes">${icon("movie")}${featured.materials.map((m) => `<span>${esc(m[1])}</span>`).join('<i aria-hidden="true">·</i>')}</p>
</div>
</section>
<section class="more wrap" aria-labelledby="more">
<div class="more-head"><h2 id="more">${many ? "Newest guides" : "More to build"}</h2><a href="/guides/">Browse all guides${icon("arrow")}</a></div>
<ul class="cards">${cards.map(card).join("\n")}</ul>
</section>${many ? `
<section class="contents wrap" aria-labelledby="contents">
<div class="more-head"><h2 id="contents">Find a guide by topic</h2></div>
<div class="topics">${topics.map((t) => `<section aria-labelledby="t-${t.id}"><h3 id="t-${t.id}"><a href="/guides/?topic=${t.id}">${esc(t.name)}<span>${t.guides.length}</span></a></h3>
<ul>${t.guides.map((g) => `<li>${g.ready ? `<a href="${url(g)}">${esc(g.title)}</a><time>${time(Math.round(g.duration))}</time>` : `<span>${esc(g.title)}</span><small>Coming soon</small>`}</li>`).join("")}</ul></section>`).join("\n")}</div>
</section>` : ""}`,
});

// ---- library
const row = (g) => `<li class="row" data-id="${g.id}" data-topic="${topics.find((t) => t.name === g.topic).id}" data-title="${esc(g.title)}" data-materials="${g.materials.map((m) => m[0]).join(" ")}" data-words="${esc([g.title, g.home, g.library, g.keywords, g.topic, ...(g.ready ? g.chapters : []).map((c) => c.title), ...g.materials.map((m) => m[1])].join(" "))}"${g.ready ? ` data-duration="${g.duration}" data-chapters="${esc(JSON.stringify(g.chapters.map((c) => [c.at, c.title])))}"` : ""}>
<div class="thumb">${image(g, "thumb", 240, 136, "", LAZY)}<span class="seen" hidden><span></span></span></div>
<div class="about"><h3>${g.ready ? `<a href="${url(g)}">${esc(g.title)}</a>` : esc(g.title)}</h3>
<p data-text>${esc(g.library)}</p>${many ? `<p class="of">${esc(g.topic)}</p>` : ""}
<ul class="materials">${g.materials.map(([k, label]) => `<li>${icon(MATERIAL[k])}${esc(label)}</li>`).join("")}</ul></div>
<div class="act">${g.ready ? `${many ? `<time>${time(Math.round(g.duration))}</time>` : ""}<a class="open" href="${url(g)}" aria-label="Open ${esc(g.title)}">${icon("arrow")}</a><div class="resume" hidden><a class="button dark" href="${url(g)}?resume">${icon("play")}<span>Resume at <b></b></span></a><p></p></div>` : '<span class="soon">Coming soon</span>'}</div>
</li>`;
// With many guides, only what tells them apart is worth choosing by: nearly all have a video, a PDF and starter files.
const has = (k) => guides.filter((g) => g.materials.some((m) => m[0] === k)).length;
const kinds = Object.entries({ video: "Video", pdf: "PDF", starter: "Starter files", example: "Working example", answer: "Answer key", data: "Sample data", sources: "Source list" }).filter(([k]) => has(k) && (!many || has(k) < guides.length));
const library = page({
  title: "Guide library · Quirq Guides",
  description: "Every Quirq guide, with its video, PDF and files.",
  cls: `library${bodyClass}`, script: "library.js", header: mastheadLibrary,
  body: `<section class="find wrap">
<h1><span class="book">${icons.book}</span>Guide library</h1>
<form class="finder" action="/guides/" role="search" id="search">
<label for="q">Search guides, tools or outcomes</label>
<div class="field">${icon("search")}<input id="q" type="search" name="q" autocomplete="off" data-search><button type="button" class="clear" aria-label="Clear search" hidden>${icon("close")}</button></div>
<div class="filter">${icon("filter")}<select name="material" aria-label="Show guides with"><option value="">All materials</option>${kinds.map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select>${icon("down")}</div>
</form>
</section>
<section class="index wrap">
${many ? `<nav class="rail" aria-label="Topics"><ul>${[{ id: "", name: "All guides", guides }, ...topics].map((t) => `<li><a href="/guides/${t.id && `?topic=${t.id}`}" data-topic="${t.id}"${t.id ? "" : ' aria-current="true"'}>${esc(t.name)}<span>${t.guides.length}</span></a></li>`).join("")}</ul></nav>
<div class="found">
<h2 class="count unsaid" id="count" aria-live="polite">All guides</h2>
<div id="matches">${topics.map((t) => `<section class="group" data-topic="${t.id}"><h3>${esc(t.name)}</h3><ul class="rows">${t.guides.map(row).join("\n")}</ul></section>`).join("\n")}</div>
<button type="button" class="button light everything" hidden></button>
</div>` : `<h2 class="count" id="count" aria-live="polite">All guides</h2>
<ul class="rows" id="matches">${guides.map(row).join("\n")}</ul>
<div id="rest" hidden><h2 class="count">Other guides</h2><ul class="rows" id="others"></ul></div>`}
</section>`,
});

// ---- a guide
function guide(g) {
  const m = media(g), left = (t) => `${((t / g.duration) * 100).toFixed(3)}%`;
  const chip = (at) => `<a class="chip" href="?t=${Math.ceil(at)}" data-seek="${at.toFixed(3)}" aria-label="Play from ${time(at)}">${icon("play")}${time(at)}</a>`;
  const take = (label, copy, said, file) => `<div class="take"><button type="button" class="button light" data-copy="${esc(copy)}" data-copied="${said}">${icon("copy")}${label}</button>${file ? `<a href="/downloads/${file}" download aria-label="Download ${file}">${icon("download")}${file}</a>` : ""}</div>`;
  const everyAgent = !g.agents.length ? "" : g.agents.length > 1 ? g.agents.map((a) => `${a.name}\n\n${a.instructions}`).join("\n\n\n") : g.agents[0].instructions;
  const part = (b) => typeof b === "string" ? `<p>${rich(b)}</p>`
    : b.example ? (g.example ? `<div class="take"><a class="button dark" href="${esc(g.example)}" target="_blank" rel="noopener">Open the working example${icon("external")}</a></div>` : "")
    : b.answer ? `<details class="answer"><summary>${icon("check")}<span>Answer key</span><b>Reveal</b></summary><p><a href="/downloads/${g.answer}" download>${icon("download")}${g.answer}</a></p></details>`
    : b.copy ? `<div class="message"><p>${esc(b.copy)}</p><button type="button" data-copy="${esc(b.copy)}" data-copied="Message copied" aria-label="Copy this message">${icon("copy")}</button></div>`
    : g.agents.map((a) => g.agents.length > 1 ? take(`Copy ${a.name} instructions`, a.instructions, `${a.name[0].toUpperCase() + a.name.slice(1)} instructions copied`, a.file) : take("Copy agent instructions", a.instructions, "Agent instructions copied", a.file)).join("\n");
  const credit = (s) => `<li>${s.link ? `<a href="${esc(s.link)}" target="_blank" rel="noopener">${esc(s.what)}</a><span>${esc(s.who)}</span><span>${esc(s.licence)}</span>` : `<b>${esc(s.what)}</b>${s.who === PRIVATE ? "" : `<span>${esc(s.who)}</span>`}<span>${esc(s.where)}</span>${s.licence ? `<span>${esc(s.licence)}</span>` : ""}`}</li>`;
  // Long words push the design's one-line places: a caption, a check or a step past these lengths gets its own small rules in site.css
  const long = (cls, what, most) => { const n = [what].flat().map((b) => (typeof b === "string" ? b : b.copy ?? "")).join(" ").length, c = [cls, n > most && "long"].filter(Boolean).join(" "); return c && ` class="${c}"`; };
  const enlarge = (g, name) => { const { url, size: [w, h] } = picture(g, name); return `<button type="button" class="enlarge" data-zoom="${url}" data-w="${w}" data-h="${h}" aria-label="Enlarge screenshot">${icon("magnify")}</button>`; };
  const checkPicture = image(g, "check", ...picture(g, "check").size.map((n) => n / 2), g.check.picture, LAZY);
  const step = (s, i) => `<section${long("step", s.body, 2800)} id="step-${i + 1}" aria-labelledby="h-${i + 1}">
<div class="do"><div class="step-head${g.chapters[i].title.length > 17 ? " wide" : ""}"><span class="num">${two(i)}</span><h2 id="h-${i + 1}">${esc(g.chapters[i].title)}</h2>${chip(g.chapters[i].at)}</div>
${s.body.map(part).join("\n")}</div>
<figure class="fig-${g.id}-${i + 1}"><div class="shot">${image(g, `step-${i + 1}`, ...picture(g, `step-${i + 1}`).size.map((n) => n / 2), s.picture, LAZY)}${enlarge(g, `step-${i + 1}-full`)}</div>
<figcaption${long("", s.result, 128)}>${icon("caption")}<span>${rich(s.result)}</span></figcaption></figure>
</section>`;
  return page({
    title: `${g.title} · Quirq Guides`, description: g.promise.join(" "), cls: g.number ? "guide new" : "guide", script: "guide.js", header: masthead,
    preload: `\n<link rel="preload" href="${m.poster}" as="image">`,
    body: `<section class="intro wrap"><div><h1>${esc(g.title)}</h1><p>${g.promise.map(esc).join(" <br>")}</p></div>
<button type="button" class="button light share">${icon("link")}Share guide</button></section>
<section class="watch wrap" aria-label="Video, chapters and resources">
<div class="player" id="player" data-id="${g.id}" data-duration="${g.duration}">
<video controls playsinline preload="metadata"${/^https?:/.test(m.video) ? ' crossorigin="anonymous"' : ""} poster="${m.poster}" src="${m.video}">${m.captions ? `<track kind="captions" srclang="en" label="English" src="${m.captions}">` : ""}</video>
<p class="caption" aria-hidden="true" hidden></p>
<button type="button" class="big-play" aria-label="Play the video" hidden>${icon("play")}</button>
<div class="failed" role="alert" hidden><p>The video can’t be loaded right now. The <a href="/downloads/${g.pdf}">PDF</a> covers the same steps.</p></div>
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
${g.example ? `<li><a href="${esc(g.example)}" target="_blank" rel="noopener">${icon("grid")}<span>Open the working example</span>${icon("external")}</a></li>
` : ""}<li><a href="/downloads/${g.pdf}" target="_blank" rel="noopener">${icon("file")}<span>Read PDF</span><small>${g.pages} pages</small>${icon("external")}</a></li>
<li><a href="/downloads/${g.starter}" download>${icon("zip")}<span>Download starter files</span><small>ZIP</small>${icon("download")}</a></li>
${g.messages ? `<li><a href="/downloads/${g.messages}" download>${icon("file")}<span>Download messages</span><small>TXT</small>${icon("download")}</a></li>
` : ""}${g.agents.length ? `<li><button type="button" data-copy="${esc(everyAgent)}" data-copied="Agent instructions copied">${icon("code")}<span>Copy agent instructions</span>${icon("copy")}</button></li>
` : ""}</ul>
</aside>${g.honest.length ? `
<dl class="honest">${g.honest.map(([what, text]) => `<div><dt>${what}</dt><dd>${rich(text)}</dd></div>`).join("")}</dl>` : ""}
</section>
<div class="steps wrap">
${g.steps.map(step).join("\n")}
<section${long("verify", g.check.body, 2800)} id="check" aria-labelledby="h-check">
<div class="do"><div class="step-head"><span class="num">${icon("check")}</span><h2 id="h-check">${esc(g.check.title)}</h2>${chip(g.checkAt)}</div>
${g.check.body.map(part).join("\n")}
<ul>${g.check.results.map((r) => `<li${long("", r, 160)}>${icon("checked")}<span>${rich(r)}</span></li>`).join("")}</ul></div>
${hasPicture(g, "check-full") ? `<div class="shot">${checkPicture}${enlarge(g, "check-full")}</div>` : checkPicture}
</section>${g.sources.length ? `
<section class="sources" aria-labelledby="h-sources"><h2 id="h-sources">Sources</h2><ul>${g.sources.map(credit).join("")}</ul></section>` : ""}
</div>
<nav class="reading${g.chapters.length > 4 ? " many" : ""}" aria-label="Steps in this guide"><div class="wrap">
<ol>${g.chapters.map((c, i) => `<li><a href="#step-${i + 1}"><span class="dot">${two(i)}</span><span class="name">${esc(c.title)}</span><time>${time(c.at)}</time></a></li>`).join("")}</ol>
<span class="reading-rule"></span>
<a class="button light" href="#player">${icon("movie")}Back to video</a>
</div></nav>
<dialog class="zoom" aria-label="Screenshot"><button type="button" class="zoom-close" aria-label="Close">${icon("close")}</button><div><img alt=""></div></dialog>
<script type="application/json" id="chapters">${JSON.stringify([...g.chapters, { at: g.checkAt, title: g.check.title, after: true }])}</script>`,
  });
}

const missing = page({
  title: "Page not found · Quirq Guides", description: "This page doesn’t exist.", cls: "missing", script: "site.js", header: masthead,
  body: `<section class="hero wrap"><h1>This page doesn’t exist</h1><p>The guide may have moved. <a href="/guides/">See all guides</a></p></section>`,
});

fs.rmSync(dist, { recursive: true, force: true });
const put = (file, text) => { const f = path.join(dist, file); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text); };
const copy = (from, to) => { const f = path.join(dist, to); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.copyFileSync(from, f); };
put("index.html", home);
put("guides/index.html", library);
put("404.html", missing);
for (const f of ["site.css", "site.js", "library.js", "guide.js", "favicon.svg"]) copy(path.join(src, f), `assets/${f}`);
fs.cpSync(path.join(src, "fonts"), path.join(dist, "assets/fonts"), { recursive: true });
// Only what a guide names is copied, so nothing else in its folder can go out by accident.
const owner = new Map(), download = (g, name, write) => { if (owner.has(name)) throw new Error(`${g.id} and ${owner.get(name)} both have a file called ${name}`); owner.set(name, g.id); write(`downloads/${name}`); };
for (const g of guides) {
  for (const p of ["card", "thumb", ...(g.ready ? [...g.steps.flatMap((_, i) => [`step-${i + 1}`, `step-${i + 1}-full`]), "check", ...(hasPicture(g, "check-full") ? ["check-full"] : [])] : [])]) copy(path.join(g.folder, "pictures", `${p}.webp`), `assets/art/${g.id}-${p}.webp`);
  if (!g.ready) continue;
  put(`guides/${g.id}/index.html`, guide(g));
  for (const f of [g.pdf, g.starter, g.messages, g.answer].filter(Boolean)) download(g, f, (to) => published.has(f) ? put(to, published.get(f)) : copy(path.join(g.folder, f), to));
  if (!g.example.startsWith("https:") && g.example) for (const f of ["index.html", "credits.txt"]) copy(path.join(g.folder, "example", f), `examples/${g.id}/${f}`);
  for (const a of g.agents) if (a.file) download(g, a.file, (to) => copy(path.join(g.folder, "agents", a.file), to));
}
console.log(`${path.relative(root, dist)}/ built, ${guides.filter((g) => g.ready).length} of ${guides.length} guides ready, films at ${films}/`);

// ---- how much the films take, with a warning in time to plan a move (docs/where-the-videos-live.md)
const weigh = (what, mb, [warn, most]) => console.log(`${mb >= warn ? "WARNING  " : ""}${what}: ${Math.round(mb)} MB of the ${most} MB planned${mb >= warn ? ". Start planning the move to a separate video host" : ""}`);
if (films.startsWith("/") && fs.existsSync(reels)) weigh("Films", fs.readdirSync(reels, { recursive: true, withFileTypes: true }).filter((e) => e.isFile()).reduce((n, e) => n + fs.statSync(path.join(e.parentPath, e.name)).size, 0) / 1e6, config.storage.media);
try {
  const count = execFileSync("git", ["-C", root, "count-objects", "-v"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }), kib = (k) => Number(new RegExp(`^${k}: (\\d+)`, "m").exec(count)[1]);
  weigh("Git history", ((kib("size") + kib("size-pack")) * 1024) / 1e6, config.storage.history);
} catch {}   // no Git in the site's image
