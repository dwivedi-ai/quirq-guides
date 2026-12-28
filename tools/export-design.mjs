// Exports the artwork and icons the site uses from the owner's vanGogh file. Reads the design; never writes to it.
//   node tools/export-design.mjs <guidespage.vangogh> <vangogh render binary> <ffmpeg> [--icons]
// The render binary needs LD_LIBRARY_PATH / FONTCONFIG_FILE set so that Geist, Libre Caslon Text and
// Instrument Serif are found; without them it silently draws headings in Geist.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const [design, render, ffmpeg] = process.argv.slice(2);
const root = path.resolve(import.meta.dirname, "..");
const work = path.join(root, "work/art");
fs.mkdirSync(work, { recursive: true });
/** Where a picture belongs: coding-agent-zoom-1 is guides/coding-agent/pictures/step-1-full.webp */
const place = (k) => { const [, id, rest] = /^(coding-agent|research-lab|software-factory|newsroom)-?(.*)$/.exec(k); return path.join(root, "guides", id, "pictures", `${rest.replace(/^zoom-(\d)$/, "step-$1-full") || "card"}.webp`); };
const doc = JSON.parse(fs.readFileSync(design, "utf8")), N = doc.nodes, all = Object.values(N);
const r = (v) => +v.toFixed(2);

// ---- icons: vector paths, drawn at their place inside the icon's own frame
function d(v) {
  const V = v.vertices.map((p) => p.position ?? p), S = v.segments;
  const seg = (s, back) => {
    const a = V[back ? s.end : s.start], b = V[back ? s.start : s.end];
    const ta = back ? s.tangentEnd : s.tangentStart, tb = back ? s.tangentStart : s.tangentEnd;
    return !ta.x && !ta.y && !tb.x && !tb.y ? `L${r(b.x)} ${r(b.y)}` : `C${r(a.x + ta.x)} ${r(a.y + ta.y)} ${r(b.x + tb.x)} ${r(b.y + tb.y)} ${r(b.x)} ${r(b.y)}`;
  };
  let s = "", first = -1, at = -1;
  for (const x of S) {
    if (x.start !== at) { s += `M${r(V[x.start].x)} ${r(V[x.start].y)}`; first = x.start; }
    s += seg(x); at = x.end;
    if (at === first) { s += "Z"; at = -1; }
  }
  return s;
}
const hex = (f) => { const c = f?.find((x) => x.visible !== false)?.color; return c ? "#" + [c.r, c.g, c.b].map((x) => Math.round(x * 255).toString(16).padStart(2, "0")).join("") : "none"; };
const kids = (id) => all.filter((n) => n.parent === id).sort((a, b) => (a.index < b.index ? -1 : 1));
function svg(id, keepColour) {
  const f = N[id], parts = f.kind === "vector" ? [f] : kids(id).filter((n) => n.kind === "vector");
  const body = parts.map((n) => {
    const t = f.kind === "vector" ? { e: 0, f: 0 } : n.transform, fill = hex(n.fills), stroke = hex(n.strokes);
    const p = (c) => (c === "none" ? "none" : keepColour ? c : "currentColor");
    return `<path${t.e || t.f ? ` transform="translate(${r(t.e)} ${r(t.f)})"` : ""} fill="${p(fill)}"${n.vector.regions?.some((x) => x.windingRule === "evenodd") ? ' fill-rule="evenodd"' : ""}${stroke === "none" ? "" : ` stroke="${p(stroke)}" stroke-width="${r(n.strokeWeight)}" stroke-linecap="round" stroke-linejoin="round"`} d="${d(n.vector)}"/>`;
  }).join("");
  // the wordmark's points are larger than its box; the design scales them to fit
  const big = f.kind === "vector" && Math.max(...f.vector.vertices.map((p) => p.x)) > f.size.w * 1.5;
  const [w, h] = big ? ["x", "y"].map((k) => Math.max(...f.vector.vertices.map((p) => p[k]))) : [f.size.w, f.size.h];
  return `<svg viewBox="0 0 ${r(w)} ${r(h)}"${big ? ' preserveAspectRatio="none"' : ""} aria-hidden="true" focusable="false">${body}</svg>`;
}
const under = (n, id) => { while (n) { if (n.id === id) return true; n = N[n.parent]; } return false; };
const icon = (scope, frame) => all.find((n) => n.name === frame && n.kind === "frame" && under(n, scope) && kids(n.id).some((k) => k.kind === "vector")).id;
const HOME = "2:1", GUIDE = "2:28", LIB = "2:29";
const G = (n) => icon(GUIDE, n), icons = {
  wordmark: svg("2:5"), underline: svg("2:131"), book: svg(all.find((n) => n.name.startsWith("Library colophon")).id, true),
  search: svg(icon(HOME, "Search")), grid: svg(icon(HOME, "Grid")), arrow: svg(icon(HOME, "Arrow")), external: svg(icon(HOME, "External")), movie: svg(icon(HOME, "Movie")), spark: svg("2:175"),
  back: svg(icon(LIB, "Back")), close: svg(icon(LIB, "Close")), filter: svg(icon(LIB, "Filter")), down: svg(icon(LIB, "Down")), table: svg(kids(all.find((n) => n.name === "Sample data").id)[0].id), sources: svg("2:687"),
  link: svg(G("Link")), clock: svg(G("Clock")), file: svg(G("File")), zip: svg(G("Zip")), code: svg(G("Code")), download: svg(G("Download")), copy: svg(G("Copy")),
  play: svg(G("Play")), volume: svg(G("Volume")), chevron: svg(G("Chevron")), cc: svg(G("CC")), settings: svg(G("Settings")), expand: svg(G("Expand")),
  check: svg(G("Check")), checked: svg(G("Checked")), magnify: svg(all.find((n) => n.name === "Magnify detail").id), caption: svg(all.find((n) => n.name === "Caption arrow").id),
};
fs.writeFileSync(path.join(root, "src/icons.mjs"), `// Generated from the design by tools/export-design.mjs.\nexport default ${JSON.stringify(icons, null, 1)};\n`);

if (process.argv.includes("--icons")) process.exit();

// ---- artwork: the magnifier buttons and the viewing progress are live on the site, so they are left out of the pictures
for (const n of all) if (/^Enlarge|^Video length$|^Viewed •/.test(n.name)) n.visible = false;
// The owner's wording for the software factory card (28 December 2026). Changed in the site's copy only; the design file keeps its own.
N["2:292"].text.characters = "Merge booking app?";
// The newsroom card shows the page its film made: Open Model News, the lead story of 28 December 2026 and the line in its saved source. The wind turbines go with the old story. Site's copy only.
{
  const say = (id, characters, change = {}) => Object.assign(N[id].text, { characters }, change);
  say("2:313", "Open Model News", { fontSize: 30 }); say("3:70", "Open Model News", { fontSize: 17 });
  say("2:316", "DeepSeek updates\nV4.1-Flash", { fontSize: 15, lineHeight: 16 }); N["2:316"].size = { w: 130, h: 32 }; N["2:316"].transform.f = 61;
  say("2:352", "DeepSeek   [1]");
  say("2:355", "“DeepSeek-V4.1-\nFlash-1214 Release\n2026/12/14”"); N["2:354"].size.w = 130;
  for (const wood of ["2:317", "3:73"]) for (const n of kids(wood)) if (/^(Wind turbine|Rotor)$/.test(n.name)) n.visible = false;
}
const copy = path.join(work, "design.vangogh");
fs.writeFileSync(copy, JSON.stringify(doc));
const thumb = all.find((n) => n.name.startsWith("Coding agent • chapter one")).id;
const art = { "coding-agent": "2:133", "research-lab": "2:200", "software-factory": "2:252", newsroom: "2:308", "coding-agent-thumb": thumb, "research-lab-thumb": "2:616", "software-factory-thumb": "2:642", "newsroom-thumb": "2:668", "coding-agent-step-1": "2:381", "coding-agent-step-2": "2:410", "coding-agent-step-3": "2:440", "coding-agent-step-4": "2:470", "coding-agent-check": "2:501" };
execFileSync(render, [copy, ...Object.entries(art).flatMap(([k, id]) => [id, path.join(work, `${k}.png`)])], { env: { ...process.env, SCALE: "2" }, stdio: "inherit" });
const blobs = { "coding-agent-zoom-1": "4ed6a088", "coding-agent-zoom-2": "02b7e9e5", "coding-agent-zoom-3": "109df718", "coding-agent-zoom-4": "a5aa7a58" };
for (const [k, h] of Object.entries(blobs)) fs.writeFileSync(path.join(work, `${k}.png`), Buffer.from(doc.blobs[Object.keys(doc.blobs).find((x) => x.startsWith(h))], "base64"));
for (const k of [...Object.keys(art), ...Object.keys(blobs)]) execFileSync(ffmpeg, ["-y", "-loglevel", "error", "-i", path.join(work, `${k}.png`), "-c:v", "libwebp", "-quality", "90", "-compression_level", "6", place(k)]);
