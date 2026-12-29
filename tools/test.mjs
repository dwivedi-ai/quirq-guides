// Checks the build and the server without a browser, on the 24 test guides:  node tools/test.mjs
import assert from "node:assert/strict";
import { execFile, execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { promisify } from "node:util";
import { checkGuide } from "../src/check-guide.mjs";
import { readGuide } from "../src/read-guide.mjs";
import { film as reel, png, zip } from "./stand-ins.mjs";

const root = path.join(import.meta.dirname, ".."), out = path.join(root, "work/try-24"), guides = path.join(out, "guides"), site = path.join(out, "site");
execFileSync("node", [path.join(root, "tools/try-24.mjs")], { stdio: ["ignore", "ignore", "inherit"] });
const env = { ...process.env, SITE_DIR: site, GUIDES_DIR: guides, MEDIA_DIR: path.join(out, "media") };
const read = (p) => fs.readFileSync(path.join(site, p), "utf8"), page = (id) => read(`guides/${id}/index.html`), words = (id) => path.join(guides, id, "guide.md");
const run = promisify(execFile), node = (file, args, more) => run("node", [path.join(root, file), ...args], { env: { ...process.env, ...more } }).then((r) => ({ status: 0, ...r }), (e) => ({ status: e.code, stdout: e.stdout, stderr: e.stderr }));
/** Build a small site of its own with one test guide and the featured one, after a change to the guide's words or files. It has a last site already, to see whether a refused build leaves it alone. */
let trials = 0;
const trial = async (id, change, files = () => {}) => {
  const box = path.join(out, "trials", String(++trials)), to = path.join(box, "site"), folder = path.join(box, "guides", id), film = path.join(box, "media", id), file = path.join(folder, "guide.md");
  for (const g of ["coding-agent", id]) for (const k of ["guides", "media"]) fs.cpSync(path.join(out, k, g), path.join(box, k, g), { recursive: true });
  fs.mkdirSync(path.join(to, "guides"), { recursive: true }); fs.writeFileSync(path.join(to, "guides/index.html"), "the last site");
  const was = fs.readFileSync(file, "utf8"), text = change?.(was) ?? was;
  if (change) assert.notEqual(text, was, "the change changed nothing");
  fs.writeFileSync(file, text); files({ folder, film });
  const r = await node("build.mjs", [], { SITE_DIR: to, GUIDES_DIR: path.join(box, "guides"), MEDIA_DIR: path.join(box, "media") }), at = (p) => path.join(to, p);
  if (r.status) assert.equal(fs.readFileSync(at("guides/index.html"), "utf8"), "the last site"); else { r.page = fs.readFileSync(at(`guides/${id}/index.html`), "utf8"); r.has = (p) => fs.existsSync(at(p)); }
  return r;
};
const refuses = async (says, ...how) => { const r = await trial(...how); assert.equal(r.status, 1, String(says)); assert.match(r.stderr, says); }, builds = async (...how) => { const r = await trial(...how); assert.equal(r.status, 0, r.stderr); return r; };
/** Two at a time: each has a folder of its own, and this machine has two processors. */
const both = async (jobs) => { const left = [...jobs]; await Promise.all([1, 2].map(async () => { while (left.length) await left.shift()(); })); };
const passed = (what) => console.log(`✓ ${what}`);

const s01 = page("graph-to-spreadsheet"), s02 = page("reproduce-a-paper"), s14 = page("citation-map"), key = "graph-to-spreadsheet-answer-key.csv";
const soon = fs.readdirSync(guides).filter((id) => !/^status: ready$/m.test(fs.readFileSync(words(id), "utf8")));
assert.deepEqual(fs.readdirSync(path.join(site, "guides"), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort(), fs.readdirSync(guides).filter((id) => !soon.includes(id)).sort());
assert.deepEqual(soon, []);
passed("all 24 guides have a page");

assert.match(fs.readFileSync(words("reproduce-a-paper"), "utf8"), /^\[example\]$/m);
assert.ok(!/working example/i.test(s02) && !/href=""/.test(s02) && !/<p>\s*<\/p>|<div class="take">\s*<\/div>/.test(s02));
assert.equal((s14.match(/href="https:\/\/example\.com\/"/g) ?? []).length, 2);
passed("a ready guide with no example link has no button, empty box or dead link, even where a step mentions it. With a link it has both buttons");

assert.equal(s01.split(key).length - 1, 2);   // the address and its label, in one place
assert.ok(s01.indexOf(key) > s01.indexOf('<details class="answer">') && s01.indexOf(key) < s01.indexOf("</details>"));
for (const f of ["index.html", "guides/index.html"]) assert.ok(!read(f).includes(key));
passed("the answer key is only in its own step, closed");

assert.match(page("past-paper-explorer"), /<dt>Made up<\/dt>/); assert.match(page("degree-planner"), /<dt>Made up<\/dt>/); assert.match(page("bounce-physics"), /<dt>Limit<\/dt>/);
for (const n of [1, 2, 3]) assert.ok(s14.includes(`https://example.com/${n}`));
passed("made-up data, limits and credited sources are on the page");

const gone = (where) => ({ folder, film }) => fs.rmSync(where(folder, film)), map = "citation-map", s05 = "submission-checker";
const pack = (t) => t.replace(/^Result: .*$/m, "Result: The builder packs `submission.zip`."), typed = `A student's "first" try in \`it's.py\`, the '90s, **"why"** and ("so").`;
const tests = [
  ["a ready guide missing its film, captions, PDF, a picture, a promise or its made-up line stops the build and leaves the last site as it was", [
    () => refuses(/citation-map-1080p\.mp4: missing/, map, null, gone((_, film) => path.join(film, `${map}-1080p.mp4`))),
    () => refuses(/citation-map\.vtt: missing/, map, null, gone((_, film) => path.join(film, `${map}.vtt`))),
    () => refuses(/citation-map\.pdf: missing/, map, null, gone((folder) => path.join(folder, `${map}.pdf`))),
    () => refuses(/step-2\.webp: missing/, map, null, gone((folder) => path.join(folder, "pictures/step-2.webp"))),
    () => refuses(/promise 2/, map, (t) => t.replace(/^promise 2:.*\n/m, "")),
    () => refuses(/made up/, "degree-planner", (t) => t.replace(/^made up:.*\n/m, "")),
  ]],
  ["S05 may name submission.zip, which is never a download or in its ZIP. Another guide naming it is refused", [
    async () => { const r = await builds(s05, pack); assert.ok(r.page.includes("<code>submission.zip</code>") && !/(href|src)="[^"]*submission\.zip/.test(r.page) && !r.has("downloads/submission.zip") && r.has(`downloads/${s05}-starter.zip`)); },
    () => refuses(/names submission\.zip, which isn't one of this guide's files/, map, pack),
    () => refuses(/names other\.zip/, s05, (t) => pack(t).replace("submission.zip", "other.zip")),
    () => refuses(/submission\.zip is made during the run, so it can't be one of the downloads/, s05, (t) => t.replace(/^agents:/m, "starter: submission.zip\n$&")),
    () => refuses(/done\/submission\.zip is made during the run\. Take it out/, s05, null, ({ folder }) => fs.writeFileSync(path.join(folder, `${s05}-starter.zip`), zip({ "README.txt": "A stand-in.\n", "done/submission.zip": "x" }))),
  ]],
  ["quotes and apostrophes are curly in the words, and as typed in code. Bold and code work in the final checklist too", [
    async () => assert.ok((await builds(map, (t) => t.replace(/^Result: .*$/m, `Result: ${typed}`))).page.includes("A student’s “first” try in <code>it's.py</code>, the ’90s, <b>“why”</b> and (“so”).")),
    async () => assert.ok((await builds(map, (t) => t.replace(/(## Check the result yourself[\s\S]*?\n- ).*/, "$1**Left out** gives a reason in `checks.md`"))).page.includes("<span><b>Left out</b> gives a reason in <code>checks.md</code></span></li>")),
  ]],
  ["a picture's description is read out without bold or code marks", [
    async () => assert.ok((await builds(map, (t) => t.replace(/^Picture: .*$/m, "Picture: The **Map** tab beside `papers.csv`."))).page.includes('alt="The Map tab beside papers.csv."')),
  ]],
  ["a long caption, check or step gets the rules made for it, and a guide of ordinary length doesn't", [async () => {
    const marked = /<(section|figcaption|li) class="([a-z]+ )?long"/, words = (n) => "word ".repeat(n / 5).trim() + ".";
    assert.doesNotMatch(page("coding-agent"), marked); assert.doesNotMatch(s14, marked); assert.ok(s14.includes('<body class="guide new"') && page("coding-agent").includes('<body class="guide"'));
    const { page: p } = await builds(map, (t) => t.replace(/^Result: .*$/m, `${words(3000)}\n\nResult: ${words(230)}`).replace(/(## Check the result yourself[\s\S]*?\n- ).*/, `$1${words(200)}`));
    assert.ok(p.includes('<figcaption class="long">') && p.includes('<li class="long">') && p.includes('<section class="step long" id="step-1"') && p.includes('<section class="step" id="step-2"'));
  }]],
  ["a source without a link shows what a reader may do with it, and looks as before when that isn't given", [async () => {
    const { page: p } = await builds(map, (t) => t.replace(/^- Everything else here .*$/m, "$&\n- A lent recording | Private contributor | Used with permission | Watch only\n- The diagrams | A class | Made for this guide"));
    assert.ok(p.includes("<li><b>Everything else here</b><span>Quirq</span><span>Made for this guide</span><span>Made by Quirq. Free to use, change and share.</span></li>"));
    assert.ok(p.includes("<li><b>A lent recording</b><span>Used with permission</span><span>Watch only</span></li>") && !p.includes("Private contributor"));
    assert.ok(p.includes("<li><b>The diagrams</b><span>A class</span><span>Made for this guide</span></li>"));
  }]],
];
// A delivered folder, and Scorsese's deliveries it was copied from
const delivered = async () => {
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
  const local = { DELIVERIES_DIR: path.dirname(sent), GUIDES_DIR: path.join(box, "guides"), MEDIA_DIR: path.join(box, "media") };
  const tried = async (tool, status, ...says) => { const r = await node(tool, [given], local); assert.equal(r.status, status, r.stdout + r.stderr); for (const x of says) assert.ok(r.stdout.includes(x), `“${x}” isn't in:\n${r.stdout}`); };
  send(sent, ""); take(sent);
  await tried("check.mjs", 0, "Everything is here and matches.");
  fs.writeFileSync(path.join(given, "screens/step-2.png"), png(2880, 1620)); await tried("check.mjs", 1, "screens/step-2.png: 2880×1620. An uncropped screenshot at double size is 3200×1800", "this isn't the file that was delivered", "2 to fix"); take(sent);
  await tried("tools/take-in.mjs", 0, "status: draft", "step-3-full");
  assert.deepEqual(fs.readdirSync(path.join(local.MEDIA_DIR, id)).sort(), [".vtt", "-1080p.mp4", "-poster.jpg"].map((e) => id + e).sort());
  assert.ok(!fs.existsSync(path.join(local.GUIDES_DIR, id, "screens")));
  passed("a delivery with 3200×1800 screenshots is taken in, and one of another size is refused");

  const two = path.join(sent, "corrected-2"), ten = path.join(sent, "corrected-10");
  send(two, "2"); send(ten, "10");
  const film1 = fs.readFileSync(path.join(local.MEDIA_DIR, id, `${id}-1080p.mp4`));
  await tried("tools/take-in.mjs", 1, `film/${id}-1080p.mp4: this is the older copy, from the first delivery. Copy it again from ${ten}`, "screens/check.png: this is the older copy", "5 to fix");
  take(two); await tried("check.mjs", 1, "this is the older copy, from corrected-2");
  fs.copyFileSync(path.join(ten, `film/${id}-1080p.mp4`), path.join(given, `film/${id}-1080p.mp4`)); await tried("check.mjs", 1, "screens/step-1.png: this is the older copy, from corrected-2", "4 to fix");
  assert.ok(film1.equals(fs.readFileSync(path.join(local.MEDIA_DIR, id, `${id}-1080p.mp4`))));
  take(ten); await tried("tools/take-in.mjs", 0, "Everything is here and matches.");
  assert.ok(!film1.equals(fs.readFileSync(path.join(local.MEDIA_DIR, id, `${id}-1080p.mp4`))));
  fs.rmSync(path.join(ten, `film/${id}.vtt`)); await tried("check.mjs", 1, "corrected-10 has no graph-to-spreadsheet.vtt, and a corrected delivery needs every file", "1 to fix");
  fs.renameSync(sent, `${sent}-gone`); await tried("check.mjs", 1, "there is no delivery at", "1 to fix");
  passed("only a copy of the highest-numbered delivery is taken in, and an older, mixed or incomplete one is refused");
};

await both([delivered, ...tests.flatMap(([what, jobs]) => { let left = jobs.length; return jobs.map((job) => async () => { await job(); if (!--left) passed(what); }); })]);

// The wording for Quirq's own files, tried here with the rule on, whatever site.config.json says
const config = JSON.parse(fs.readFileSync(path.join(root, "site.config.json"), "utf8")), { terms } = config.ownFiles, strict = { ...config, ownFiles: { terms, on: true } };
const wrong = (folder, id, change = (t) => t) => {
  const box = path.join(out, "trials/terms"); fs.rmSync(box, { recursive: true, force: true }); fs.mkdirSync(box, { recursive: true });
  fs.writeFileSync(path.join(box, "guide.md"), change(fs.readFileSync(path.join(folder, "guide.md"), "utf8")));
  return checkGuide(readGuide(box, id), { config: strict, stage: "words", films: box }).problems.filter((p) => p.includes(terms));
};
const line = (end) => (t) => t.replace(/^- Everything else here .*$/m, `- Everything else here | Quirq | Made for this guide${end}`), whole = `The whole line is “- Everything else here | Quirq | Made for this guide | ${terms}”`;
assert.deepEqual(wrong(path.join(guides, map), map), []);
for (const end of ["", " | Free to use", ` | ${terms.slice(0, -1)}`, ` | ${terms} Thanks.`]) { const p = wrong(path.join(guides, map), map, line(end)); assert.equal(p.length, 1, end); assert.match(p[0], /^guide\.md line \d+: /); assert.ok(p[0].endsWith(whole)); }
assert.deepEqual(wrong(path.join(guides, map), map, (t) => t.replace(/^- Everything else here .*$/m, "- The diagrams | A class | Made for this guide")), []);
for (const id of config.originals) assert.deepEqual(wrong(path.join(guides, map), id, line("")), [], id);
assert.deepEqual(wrong(path.join(root, "docs/example-guide"), "software-factory"), []);
passed("with the rule on, a source made by Quirq must end with the exact wording, and the four original guides are left out of it");

assert.ok(page("research-lab").includes("still beat neural networks?\n\nAn automation starts the reader.")); assert.match(fs.readFileSync(path.join(root, "src", fs.readdirSync(path.join(root, "src")).find((f) => f.endsWith(".css"))), "utf8"), /\.message p\{[^}]*white-space:pre-line/);
passed("a message with several paragraphs keeps them on the page");

const port = 4398;
fs.writeFileSync(words("agent-gym"), fs.readFileSync(words("agent-gym"), "utf8").replace("status: ready", "status: draft"));
{ const r = await node("build.mjs", [], env); assert.equal(r.status, 0, r.stderr); }
assert.ok(!fs.existsSync(path.join(site, "guides/agent-gym")) && !["index.html", "guides/index.html"].some((f) => /agent-gym|Agent gym/.test(read(f))) && !fs.readdirSync(path.join(site, "downloads")).some((f) => f.startsWith("agent-gym")) && !fs.readdirSync(path.join(site, "assets/art")).some((f) => f.startsWith("agent-gym")));
const server = spawn("node", [path.join(root, "serve.mjs"), String(port)], { env, stdio: ["ignore", "pipe", "inherit"] });
try {
  await new Promise((done) => server.stdout.once("data", done));
  const ask = (p, headers) => fetch(`http://127.0.0.1:${port}${p}`, { headers }), film = (id) => `/media/${id}/${id}-1080p.mp4`;
  assert.equal((await ask(film("agent-gym"), { range: "bytes=0-9" })).status, 404);
  const part = await ask(film("citation-map"), { range: "bytes=0-9" });
  assert.deepEqual([part.status, (await part.arrayBuffer()).byteLength], [206, 10]);
  for (const p of ["/media/../guide.md", "/media/citation-map/guide.md", "/media/constructor/x.mp4"]) assert.equal((await ask(p)).status, 404);
  const links = new Set(["index.html", "guides/index.html", ...fs.readdirSync(path.join(site, "guides")).filter((d) => !d.includes(".")).map((d) => `guides/${d}/index.html`)].flatMap((f) => [...read(f).matchAll(/(?:href|src|data-zoom|poster)="(\/[^"#]*)"/g)].map((m) => m[1].replaceAll("&amp;", "&"))));
  const left = [...links];
  await Promise.all(Array.from({ length: 8 }, async () => { for (let l; (l = left.pop()); ) { const r = await ask(l, { range: "bytes=0-0" }); await r.arrayBuffer(); assert.ok(r.status < 400, `${l} gives ${r.status}`); } }));
  passed(`a draft is nowhere on the site, and its film can't be reached. All ${links.size} addresses on the other pages open`);
} finally { server.kill(); }
fs.rmSync(path.join(out, "trials"), { recursive: true });
