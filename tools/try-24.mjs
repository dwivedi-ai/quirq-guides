// Fills work/try-24 with a site of 24 guides, to see and test the site before the new guides exist.
//   node tools/try-24.mjs [the approved list of guides]    then open what it says
// Test content only: the four guides we have, and 20 stand-ins with the approved names and borrowed pictures, films and steps.
// work/ is ignored by Git and left out of the site's image, so none of this can be published.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { parseGuide } from "../src/read-guide.mjs";

const root = path.join(import.meta.dirname, ".."), out = path.join(root, "work/try-24"), at = (...p) => path.join(root, ...p);
const config = JSON.parse(fs.readFileSync(at("site.config.json"), "utf8")), limit = config.limits.characters;
const list = fs.readFileSync(process.argv[2] || "/home/coder/Quirq-Guides-20.md", "utf8"), table = fs.readFileSync(at("docs/what-a-guide-needs.md"), "utf8");
const words = fs.readFileSync(at("docs/example-guide/guide.md"), "utf8"), example = parseGuide(words);
const lend = config.originals.map((id) => at("guides", id, "pictures")), reels = ["coding-agent", "software-factory"].map((id) => ({ id, film: JSON.parse(fs.readFileSync(at("guides", id, "film.json"), "utf8")) }));

// One line each to fill the lists. The real ones come with each guide.
const lines = {
  S01: "Read the data off a chart image, then measure how close you got.",
  S02: "Rerun a short paper’s method and compare your number with theirs.",
  S03: "Find the mistakes you repeat across three marked assignments.",
  S04: "Search past papers by concept and put together a practice paper.",
  S05: "Unpack a project in a clean folder, fix what breaks and run it again.",
  S06: "Measure bounce heights and energy loss from a video on your phone.",
  S07: "Filter the data and check every total against the rows.",
  S08: "Change inputs in the app and check the results against the notebook.",
  S09: "Find relevant papers, then see what changed on the second run.",
  S10: "Turn coursework and projects into bullets for a real opening.",
  S11: "Change a variable, predict the result and test the model.",
  S12: "Check eligibility, deadlines and documents against dated notices.",
  S13: "Run a task, score the result, reset and try again.",
  S14: "Find the sources three papers share and check the original entries.",
  S15: "Answer questions about an odd reading in your own lab report.",
  S16: "Import notices, match eligibility and trace each decision.",
  S17: "Remove a prerequisite and compare the routes that are left.",
  S18: "Review duplicates and mixed units, approve changes and undo them.",
  S19: "Find the smallest input that breaks a solution that looked right.",
  S20: "Sort interview excerpts by theme and trace the ones that disagree.",
};
/** A PDF of plain lines of text, enough for the build to read and count its pages. */
const pdf = (pages) => {
  const parts = ["<</Type/Catalog/Pages 2 0 R>>", `<</Type/Pages/Kids[${pages.map((_, i) => `${4 + i * 2} 0 R`).join(" ")}]/Count ${pages.length}>>`, "<</Type/Font/Subtype/Type1/BaseFont/Helvetica/Encoding/WinAnsiEncoding>>"];
  pages.forEach((lines, i) => {
    const text = `BT /F1 11 Tf 40 800 Td 14 TL ${lines.map((l) => `(${l.replace(/[\\()]/g, "\\$&")}) Tj T*`).join(" ")} ET`;
    parts.push(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Resources<</Font<</F1 3 0 R>>>>/Contents ${5 + i * 2} 0 R>>`, `<</Length ${text.length}>>stream\n${text}\nendstream`);
  });
  let file = "%PDF-1.4\n";
  const from = parts.map((p, i) => { const n = file.length; file += `${i + 1} 0 obj${p}endobj\n`; return n; }), end = file.length;
  return Buffer.from(`${file}xref\n0 ${parts.length + 1}\n0000000000 65535 f \n${from.map((n) => `${String(n).padStart(10, "0")} 00000 n \n`).join("")}trailer<</Size ${parts.length + 1}/Root 1 0 R>>\nstartxref\n${end}\n%%EOF`, "latin1");
};
const zip = (files) => {
  const local = [], index = [];
  let from = 0;
  for (const [name, text] of Object.entries(files)) {
    const n = Buffer.from(name), data = Buffer.from(text), sizes = Buffer.alloc(26);
    sizes.writeUInt16LE(20, 0); sizes.writeUInt32LE(zlib.crc32(data), 10); sizes.writeUInt32LE(data.length, 14); sizes.writeUInt32LE(data.length, 18); sizes.writeUInt16LE(n.length, 22);
    const place = Buffer.alloc(14); place.writeUInt32LE(from, 10);
    local.push(Buffer.from("PK\x03\x04", "latin1"), sizes, n, data);
    index.push(Buffer.from("PK\x01\x02\x14\x00", "latin1"), sizes, place, n);
    from += 30 + n.length + data.length;
  }
  const all = Buffer.concat(index), end = Buffer.alloc(18), count = Object.keys(files).length;
  end.writeUInt16LE(count, 4); end.writeUInt16LE(count, 6); end.writeUInt32LE(all.length, 8); end.writeUInt32LE(from, 12);
  return Buffer.concat([...local, all, Buffer.from("PK\x05\x06", "latin1"), end]);
};

fs.rmSync(out, { recursive: true, force: true });
for (const id of config.originals) fs.cpSync(at("guides", id), path.join(out, "guides", id), { recursive: true });
for (const { id } of reels) { fs.mkdirSync(path.join(out, "media", id), { recursive: true }); for (const f of fs.readdirSync(at("media", id))) fs.linkSync(at("media", id, f), path.join(out, "media", id, f)); }

const chapters = words.split(/^(?=## )/m), steps = chapters.slice(1, 1 + example.steps.length), check = chapters.find((c) => c.startsWith("## Check the result"));
const agents = Object.fromEntries(["planner", "builder", "breaker"].map((a) => [`agents/${a}.txt`, fs.readFileSync(at("guides/software-factory/agents", `${a}.txt`), "utf8")]));
const cards = new Map();
let n = 0;
for (const [, number, title] of list.matchAll(/^(S\d\d) — ([^.]+)\./gm)) {
  const [, id, topic] = new RegExp(`^\\| ${number} \\| \`([^\`]+)\` \\| ([^|]+?) \\|`, "m").exec(table), folder = path.join(out, "guides", id), k = n++, reel = reels[k % 2];
  const put = (file, data) => { const f = path.join(folder, file); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, data); };
  // Each unusual case is used somewhere: 3 to 6 steps, an answer key, a working example with and without its link, credited sources, nothing simulated
  const count = Math.min(3 + (k % 4), 6), mine = [...steps, steps[0].replace("## Write the rules", "## Do it once more")].slice(0, count), key = number === "S01", linked = number === "S14";
  if (count < 2 || !mine[1].includes("[agents]")) throw new Error("the example guide has changed");
  mine[2] = mine[2].replace("\nResult:", `\n[example]\n${key ? "\n[answer key]\n" : ""}\nResult:`);
  const tidy = (s) => s.replaceAll("software-factory-starter.zip", `${id}-starter.zip`);
  const text = tidy(`---
number: ${number}
status: ready
published: 2027-01-${String(1 + k).padStart(2, "0")}
topic: ${topic}
title: ${title.slice(0, limit.title)}
card: ${lines[number]}
row: ${lines[number]}
promise 1: ${lines[number]}
promise 2: This is a stand-in, made to test the page.
search: ${id.replaceAll("-", " ")}
card picture: A borrowed picture.
simulated: ${k % 3 ? "nothing" : "The side-by-side window was made for the video. Both clicks happened at once and the app picked the winner."}${(config.mustSay[number] ?? []).map((k) => `\n${k}: This line stands in for the real one.`).join("")}
example: ${linked ? "https://example.com/" : ""}
answer key: ${key ? `${id}-answer-key.csv` : ""}
agents: planner.txt, builder.txt, breaker.txt
---

${mine.join("")}${check}## Sources

${linked ? "- First paper | Its authors | https://example.com/1 | CC BY 4.0\n- Second paper | Its authors | https://example.com/2 | CC BY 4.0\n- Third paper | Its authors | https://example.com/3 | CC0\n" : ""}- Everything else here | Quirq | Made for this guide
`);
  put("guide.md", text);
  const g = parseGuide(text), all = [...g.steps, g.check], messages = all.flatMap((s) => s.body.filter((p) => p.copy).map((p) => p.copy)), names = all.map((s) => s.title);
  put("film.json", JSON.stringify({ duration: reel.film.duration, chapters: names.map((title, i) => ({ at: Math.round(((i + 0.3) * reel.film.duration) / names.length), title })), messages }));
  put(`${id}.pdf`, pdf([[title, `${id}-starter.zip`, "A stand-in for the real PDF, long enough to read. ".repeat(5)], ...all.map((s) => [s.title, ...s.body.filter((p) => p.copy).map((p) => p.copy)])]));
  put(`${id}-starter.zip`, zip({ "README.txt": "A stand-in.\n", ...agents, ...(linked ? { "SOURCES.txt": "The same credits.\n" } : {}) }));
  if (key) put(`${id}-answer-key.csv`, "x,y\n1,2\n");
  for (const [a, t] of Object.entries(agents)) put(a, t);
  // Only the coding agent's card is full size, which the check asks for. After the build, the cards get the four in turn too.
  put("pictures/card.webp", fs.readFileSync(path.join(lend[0], "card.webp")));
  cards.set(id, path.join(lend[k % 4], "card.webp"));
  put("pictures/thumb.webp", fs.readFileSync(path.join(lend[k % 4], "thumb.webp")));
  const shots = at("guides/software-factory/pictures");
  mine.forEach((_, i) => { for (const e of ["", "-full"]) put(`pictures/step-${i + 1}${e}.webp`, fs.readFileSync(path.join(shots, `step-${Math.min(i, 4) + 1}${e}.webp`))); });
  put("pictures/check.webp", fs.readFileSync(path.join(shots, "check.webp")));
  const reelTo = path.join(out, "media", id);
  fs.mkdirSync(reelTo, { recursive: true });
  for (const f of fs.readdirSync(at("media", reel.id))) fs.linkSync(at("media", reel.id, f), path.join(reelTo, f.replace(reel.id, id)));
}
const env = { SITE_DIR: path.join(out, "site"), GUIDES_DIR: path.join(out, "guides"), MEDIA_DIR: path.join(out, "media") };
execFileSync("node", [at("build.mjs")], { stdio: "inherit", env: { ...process.env, ...env } });
for (const [id, file] of cards) fs.copyFileSync(file, path.join(env.SITE_DIR, `assets/art/${id}-card.webp`));
console.log(`\nTo see it:  SITE_DIR=${path.relative(root, env.SITE_DIR)} MEDIA_DIR=${path.relative(root, env.MEDIA_DIR)} node serve.mjs 4399`);
