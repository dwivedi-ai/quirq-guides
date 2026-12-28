// Checks the build and the server without a browser, on the 24 test guides:  node tools/test.mjs
import assert from "node:assert/strict";
import { execFileSync, spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = path.join(import.meta.dirname, ".."), out = path.join(root, "work/try-24"), guides = path.join(out, "guides"), site = path.join(out, "site");
execFileSync("node", [path.join(root, "tools/try-24.mjs")], { stdio: ["ignore", "ignore", "inherit"] });
const env = { ...process.env, SITE_DIR: site, GUIDES_DIR: guides, MEDIA_DIR: path.join(out, "media") }, build = () => spawnSync("node", [path.join(root, "build.mjs")], { env, encoding: "utf8" });
const read = (p) => fs.readFileSync(path.join(site, p), "utf8"), page = (id) => read(`guides/${id}/index.html`), words = (id) => path.join(guides, id, "guide.md");
/** Run with one file changed or gone, and put it back. */
const without = (file, change, then) => { const was = fs.readFileSync(file); try { change === null ? fs.rmSync(file) : fs.writeFileSync(file, change(was.toString())); then(build()); } finally { fs.writeFileSync(file, was); } };
const passed = (what) => console.log(`✓ ${what}`);

const s01 = page("graph-to-spreadsheet"), s02 = page("reproduce-a-paper"), s14 = page("citation-map"), key = "graph-to-spreadsheet-answer-key.csv";
assert.equal(fs.readdirSync(path.join(site, "guides"), { withFileTypes: true }).filter((d) => d.isDirectory()).length, 22);
passed("22 guides have a page, and the two coming soon have none");

assert.match(fs.readFileSync(words("reproduce-a-paper"), "utf8"), /^\[example\]$/m);
assert.ok(!/working example/i.test(s02) && !/href=""/.test(s02) && !/<p>\s*<\/p>|<div class="take">\s*<\/div>/.test(s02));
assert.equal((s14.match(/href="https:\/\/example\.com\/"/g) ?? []).length, 2);
passed("a ready guide with no example link has no button, empty box or dead link, even where a step mentions it. With a link it has both buttons");

assert.equal(s01.split(key).length - 1, 2);   // the address and its label, in one place
assert.ok(s01.indexOf(key) > s01.indexOf('<details class="answer">') && s01.indexOf(key) < s01.indexOf("</details>"));
for (const f of ["index.html", "guides/index.html"]) assert.ok(!read(f).includes(key));
passed("the answer key is only in its own step, closed");

assert.match(page("past-paper-explorer"), /<dt>Made up<\/dt>/); assert.match(page("degree-planner"), /<dt>Made up<\/dt>/); assert.match(page("phone-video-physics"), /<dt>Limit<\/dt>/);
for (const n of [1, 2, 3]) assert.ok(s14.includes(`https://example.com/${n}`));
passed("made-up data, limits and credited sources are on the page");

for (const [what, file, change, says] of [
  ["its film", path.join(out, "media/citation-map/citation-map-1080p.mp4"), null, /citation-map-1080p\.mp4: missing/],
  ["its captions", path.join(out, "media/citation-map/citation-map.vtt"), null, /citation-map\.vtt: missing/],
  ["its PDF", path.join(guides, "citation-map/citation-map.pdf"), null, /citation-map\.pdf: missing/],
  ["a picture", path.join(guides, "citation-map/pictures/step-2.webp"), null, /step-2\.webp: missing/],
  ["a promise line", words("citation-map"), (t) => t.replace(/^promise 2:.*\n/m, ""), /promise 2/],
  ["the made-up line", words("degree-planner"), (t) => t.replace(/^made up:.*\n/m, ""), /made up/],
]) {
  const before = read("guides/index.html");
  // A linked film is one file under several names, so it is moved aside and never rewritten.
  if (file.includes("/media/")) { fs.renameSync(file, `${file}.aside`); const r = build(); fs.renameSync(`${file}.aside`, file); assert.equal(r.status, 1); assert.match(r.stderr, says); }
  else without(file, change, (r) => { assert.equal(r.status, 1, what); assert.match(r.stderr, says); });
  assert.equal(read("guides/index.html"), before);
}
passed("a ready guide missing its film, captions, PDF, a picture, a promise or its made-up line stops the build and leaves the last site as it was");

const typed = `A student's "first" try in \`it's.py\`, the '90s, **"why"** and ("so").`;
without(words("citation-map"), (t) => t.replace(/^Result: .*$/m, `Result: ${typed}`), (r) => {
  assert.equal(r.status, 0, r.stderr);
  assert.ok(page("citation-map").includes("A student’s “first” try in <code>it's.py</code>, the ’90s, <b>“why”</b> and (“so”)."));
});
passed("quotes and apostrophes are curly in the words, and as typed in code");

const port = 4398;
without(words("agent-gym"), (t) => t.replace("status: ready", "status: draft"), (r) => {
  assert.equal(r.status, 0, r.stderr);
  assert.ok(!fs.existsSync(path.join(site, "guides/agent-gym")) && !["index.html", "guides/index.html"].some((f) => /agent-gym|Agent gym/.test(read(f))) && !fs.readdirSync(path.join(site, "downloads")).some((f) => f.startsWith("agent-gym")) && !fs.readdirSync(path.join(site, "assets/art")).some((f) => f.startsWith("agent-gym")));
});
const server = spawn("node", [path.join(root, "serve.mjs"), String(port)], { env, stdio: ["ignore", "pipe", "inherit"] });
try {
  await new Promise((done) => server.stdout.once("data", done));
  const ask = (p, headers) => fetch(`http://127.0.0.1:${port}${p}`, { headers }), film = (id) => `/media/${id}/${id}-1080p.mp4`;
  assert.equal((await ask(film("agent-gym"), { range: "bytes=0-9" })).status, 404);
  const part = await ask(film("citation-map"), { range: "bytes=0-9" });
  assert.deepEqual([part.status, (await part.arrayBuffer()).byteLength], [206, 10]);
  for (const p of ["/media/../guide.md", "/media/citation-map/guide.md", "/media/constructor/x.mp4"]) assert.equal((await ask(p)).status, 404);
  const links = new Set(["index.html", "guides/index.html", ...fs.readdirSync(path.join(site, "guides")).filter((d) => !d.includes(".")).map((d) => `guides/${d}/index.html`)].flatMap((f) => [...read(f).matchAll(/(?:href|src|data-zoom|poster)="(\/[^"#]*)"/g)].map((m) => m[1].replaceAll("&amp;", "&"))));
  for (const l of links) { const r = await ask(l, { range: "bytes=0-0" }); await r.arrayBuffer(); assert.ok(r.status < 400, `${l} gives ${r.status}`); }
  passed(`a draft is nowhere on the site, and its film can't be reached. All ${links.size} addresses on the other pages open`);
} finally { server.kill(); }
build();
