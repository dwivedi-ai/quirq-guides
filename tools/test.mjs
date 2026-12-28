// Checks the build and the server without a browser, on the 24 test guides:  node tools/test.mjs
import assert from "node:assert/strict";
import { execFileSync, spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { film as reel, png, zip } from "./stand-ins.mjs";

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

// A delivered folder, and Scorsese's deliveries it was copied from
const box = path.join(root, "work/try-delivery"), given = path.join(box, "guide"), sent = path.join(box, "sent/S01"), id = "graph-to-spreadsheet", seconds = JSON.parse(fs.readFileSync(path.join(guides, id, "film.json"), "utf8")).duration;
fs.rmSync(box, { recursive: true, force: true });
fs.cpSync(path.join(guides, id), given, { recursive: true, filter: (f) => !f.endsWith("/pictures") });
fs.writeFileSync(path.join(given, "guide.md"), fs.readFileSync(words(id), "utf8").replace(/^(status|published|card picture):.*\n/gm, ""));
const shots = ["step-1", "step-2", "step-3", "check"];
/** One delivery: a whole set, with a film and pictures of its own. */
const send = (to, mark) => {
  for (const d of ["film", "screens"]) fs.mkdirSync(path.join(to, d), { recursive: true });
  fs.writeFileSync(path.join(to, `film/${id}-1080p.mp4`), reel(seconds, mark));
  for (const e of ["-poster.jpg", ".vtt"]) fs.copyFileSync(path.join(out, "media", id, id + e), path.join(to, "film", id + e));
  shots.forEach((s, i) => fs.writeFileSync(path.join(to, `screens/${s}.png`), png(3200, 1800, i * 20 + Number(mark || 0))));
  fs.copyFileSync(path.join(guides, id, "film.json"), path.join(to, "film.json"));
};
/** Marketing's copy of a delivery. */
const take = (from) => { for (const f of ["film", "screens", "film.json"]) fs.cpSync(path.join(from, f), path.join(given, f), { recursive: true }); };
const local = { ...process.env, DELIVERIES_DIR: path.dirname(sent), GUIDES_DIR: path.join(box, "guides"), MEDIA_DIR: path.join(box, "media") };
const run = (tool, status, ...says) => { const r = spawnSync("node", [path.join(root, tool), given], { env: local, encoding: "utf8" }); assert.equal(r.status, status, r.stdout + r.stderr); for (const s of says) assert.ok(r.stdout.includes(s), `“${s}” isn't in:\n${r.stdout}`); return r.stdout; };
send(sent, ""); take(sent);
run("check.mjs", 0, "Everything is here and matches.");
fs.writeFileSync(path.join(given, "screens/step-2.png"), png(2880, 1620)); run("check.mjs", 1, "screens/step-2.png: 2880×1620. An uncropped screenshot at double size is 3200×1800", "this isn't the file that was delivered", "2 to fix"); take(sent);
run("tools/take-in.mjs", 0, "status: draft", "step-3-full");
assert.deepEqual(fs.readdirSync(path.join(local.MEDIA_DIR, id)).sort(), [".vtt", "-1080p.mp4", "-poster.jpg"].map((e) => id + e).sort());
assert.ok(!fs.existsSync(path.join(local.GUIDES_DIR, id, "screens")));
passed("a delivery with 3200×1800 screenshots is taken in, and one of another size is refused");

const two = path.join(sent, "corrected-2"), ten = path.join(sent, "corrected-10");
send(two, "2"); send(ten, "10");
const film1 = fs.readFileSync(path.join(local.MEDIA_DIR, id, `${id}-1080p.mp4`));
assert.match(run("tools/take-in.mjs", 1, `film/${id}-1080p.mp4: this is the older copy, from the first delivery. Copy it again from ${ten}`, "screens/check.png: this is the older copy", "5 to fix"), /to fix/);
take(two); run("check.mjs", 1, "this is the older copy, from corrected-2");
fs.copyFileSync(path.join(ten, `film/${id}-1080p.mp4`), path.join(given, `film/${id}-1080p.mp4`)); run("check.mjs", 1, "screens/step-1.png: this is the older copy, from corrected-2", "4 to fix");
assert.ok(film1.equals(fs.readFileSync(path.join(local.MEDIA_DIR, id, `${id}-1080p.mp4`))));
take(ten); run("tools/take-in.mjs", 0, "Everything is here and matches.");
assert.ok(!film1.equals(fs.readFileSync(path.join(local.MEDIA_DIR, id, `${id}-1080p.mp4`))));
fs.rmSync(path.join(ten, `film/${id}.vtt`)); run("check.mjs", 1, "corrected-10 has no graph-to-spreadsheet.vtt, and a corrected delivery needs every file", "1 to fix");
fs.renameSync(sent, `${sent}-gone`); run("check.mjs", 1, "there is no delivery at", "1 to fix");
passed("only a copy of the highest-numbered delivery is taken in, and an older, mixed or incomplete one is refused");

const pack = (t) => t.replace(/^Result: .*$/m, "Result: The builder packs `submission.zip`."), s05 = "submission-checker", kit = path.join(guides, s05, `${s05}-starter.zip`);
without(words(s05), pack, (r) => {
  assert.equal(r.status, 0, r.stderr);
  assert.ok(page(s05).includes("<code>submission.zip</code>") && !/(href|src)="[^"]*submission\.zip/.test(page(s05)) && !fs.existsSync(path.join(site, "downloads/submission.zip")));
});
without(words("citation-map"), pack, (r) => { assert.equal(r.status, 1); assert.match(r.stderr, /names submission\.zip, which isn't one of this guide's files/); });
without(words(s05), (t) => pack(t).replace("submission.zip", "other.zip"), (r) => { assert.equal(r.status, 1); assert.match(r.stderr, /names other\.zip/); });
without(words(s05), (t) => t.replace(/^agents:/m, "starter: submission.zip\n$&"), (r) => { assert.equal(r.status, 1); assert.match(r.stderr, /submission\.zip is made during the run, so it can't be one of the downloads/); });
{ const was = fs.readFileSync(kit); fs.writeFileSync(kit, zip({ "README.txt": "A stand-in.\n", "done/submission.zip": "x" })); const r = build(); fs.writeFileSync(kit, was); assert.equal(r.status, 1); assert.match(r.stderr, /done\/submission\.zip is made during the run\. Take it out/); }
passed("S05 may name submission.zip, which is never a download or in its ZIP. Another guide naming it is refused");

const typed = `A student's "first" try in \`it's.py\`, the '90s, **"why"** and ("so").`;
without(words("citation-map"), (t) => t.replace(/^Result: .*$/m, `Result: ${typed}`), (r) => {
  assert.equal(r.status, 0, r.stderr);
  assert.ok(page("citation-map").includes("A student’s “first” try in <code>it's.py</code>, the ’90s, <b>“why”</b> and (“so”)."));
});
passed("quotes and apostrophes are curly in the words, and as typed in code");

without(words("citation-map"), (t) => t.replace(/(## Check the result yourself[\s\S]*?\n- ).*/, "$1**Left out** gives a reason in `checks.md`"), (r) => {
  assert.equal(r.status, 0, r.stderr);
  assert.ok(page("citation-map").includes("<span><b>Left out</b> gives a reason in <code>checks.md</code></span></li>"));
});
passed("bold and code work in the final checklist too");

without(words("citation-map"), (t) => t.replace(/^- Everything else here .*$/m, "$& | Made by Quirq. Free to use, change and share.\n- A lent recording | Private contributor | Used with permission | Watch only\n- The diagrams | Quirq | Made for this guide"), (r) => {
  assert.equal(r.status, 0, r.stderr); const p = page("citation-map");
  assert.ok(p.includes("<li><b>Everything else here</b><span>Quirq</span><span>Made for this guide</span><span>Made by Quirq. Free to use, change and share.</span></li>"));
  assert.ok(p.includes("<li><b>A lent recording</b><span>Used with permission</span><span>Watch only</span></li>") && !p.includes("Private contributor"));
  assert.ok(p.includes("<li><b>The diagrams</b><span>Quirq</span><span>Made for this guide</span></li>"));
});
passed("a source without a link shows what a reader may do with it, and looks as before when that isn't given");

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
