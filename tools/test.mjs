// Checks the build and the server without a browser, on the 24 test guides:  node tools/test.mjs
import assert from "node:assert/strict";
import { execFile, execFileSync, spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { promisify } from "node:util";
import { checkGuide, exampleProblems } from "../src/check-guide.mjs";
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
const own = (t) => t.replace(/^example: .*$/m, "example: /examples/citation-map/"), example = (html = "<!doctype html><title>A stand-in</title><script>document.title = 1</script>") => ({ folder }) => { fs.mkdirSync(path.join(folder, "example"), { recursive: true }); fs.writeFileSync(path.join(folder, "example/index.html"), html); fs.writeFileSync(path.join(folder, "example/credits.txt"), "Made by Quirq.\n"); };
const larger = () => ({ folder }) => fs.copyFileSync(path.join(folder, "pictures/step-1-full.webp"), path.join(folder, "pictures/check-full.webp"));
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
  ["the site serves a guide's working example itself, and refuses one that is missing, unnamed, needs another file or uses what the browser blocks there", [
    async () => { const r = await builds(map, own, example()); assert.equal((r.page.match(/href="\/examples\/citation-map\/" target="_blank" rel="noopener"/g) ?? []).length, 2); assert.ok(r.has("examples/citation-map/index.html") && r.has("examples/citation-map/credits.txt") && !r.has("examples/coding-agent")); },
    () => refuses(/example\/index\.html: missing/, map, own),
    () => refuses(/“example” is \/examples\/citation-map\/, since the site serves example\/ itself/, map, null, example()),
    () => refuses(/“example” is an https link or \/examples\/citation-map\//, map, (t) => t.replace(/^example: .*$/m, "example: /examples/newsroom/")),
    () => refuses(/example\/credits\.txt: missing/, map, own, ({ folder }) => { example()({ folder }); fs.rmSync(path.join(folder, "example/credits.txt")); }),
    () => refuses(/A working example is one page/, map, own, ({ folder }) => { example()({ folder }); fs.writeFileSync(path.join(folder, "example/server.py"), ""); }),
    () => {
      const refused = { "it isn't self-contained": ['<link rel="stylesheet" href="x.css">', '<link rel="icon" href="x.png">', '<link rel="stylesheet" href="data:text/css,a{}">', '<meta http-equiv="refresh" content="0;url=https://example.com/">', '<img src="https://example.com/a.png">', "<img src=a.png>", '<script src="a.js"></script>', '<form action="/x">', '<style>@import "a.css";</style>', "<style>a{background:url(a.png)}</style>", '<script>fetch("/x")</script>', "<script>new XMLHttpRequest()</script>"], "it links to a file that won't be there": ['<a href="other.html">x</a>'], "it can't save anything in the browser there": ["<script>localStorage.x = 1</script>"], "the rules for examples block this": ['<a href="https://example.com/" target="_blank">x</a>', '<a href="#" download>x</a>', '<script>window.open("x")</script>', '<script>navigator.clipboard.writeText("x")</script>', '<script>a.download = "b.csv"</script>'] };
      for (const [says, pages] of Object.entries(refused)) for (const p of pages) { const found = exampleProblems(p); assert.equal(found.length, 1, p); assert.ok(found[0].startsWith(says), `${p} ${found}`); assert.equal(exampleProblems(p, true).length, /download/.test(p) ? 0 : 1, p); }
      assert.deepEqual(exampleProblems('<!-- <link href="a"> --><link rel="icon" href="data:,"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'"><img src="data:image/png;base64,xx"><a href="#top">x</a><a href="credits.txt">x</a><a href="https://example.com/">x</a><style>a{fill:url(#g);background:url(data:x)}</style><script type="application/json">{"a":"fetch(1)"}</script><script>img.src = use.src; confirmed(1); important(2)</script><form id="f"></form>'), []);
    },
  ]],
  ["the check's picture has the steps' magnifier only when the guide has a larger one for it", [
    async () => { const r = await builds(map); assert.ok(!r.page.includes("check-full") && !r.has(`assets/art/${map}-check-full.webp`)); assert.match(r.page, /<\/ul><\/div>\n<img src="[^"]*-check\.webp/); },
    async () => {
      const r = await builds(map, null, larger()), [step, check] = ["step-1", "check"].map((s) => new RegExp(`<button [^>]*data-zoom="[^"]*${map}-${s}-full\\.webp[^>]*>.*?</button>`).exec(r.page)[0].replace(/data-zoom="[^"]*"/, ""));
      assert.equal(check, step); assert.match(r.page, /<div class="shot"><img src="[^"]*-check\.webp[^>]*><button /); assert.ok(r.has(`assets/art/${map}-check-full.webp`));
    },
    () => refuses(/check-full\.webp: 3000 wide\. The page never shows more than 2200/, map, null, ({ folder }) => fs.writeFileSync(path.join(folder, "pictures/check-full.webp"), png(3000, 1000))),
  ]],
  ["only a guide with a real run may leave out that its chat is written", [
    () => refuses(/guide\.md line \d+: “simulated” has to say that the chat is an example we wrote\. Only S02, S05, S13, S14, S15 and S16 show a real run/, "degree-planner", (t) => t.replace(/^simulated: .*$/m, "simulated: no")),
    async () => assert.ok(!(await builds(s05)).page.includes("<dt>Simulated</dt>")),
    async () => assert.ok((await builds(s05, (t) => t.replace(/^simulated: .*$/m, "simulated: The chat in the film is an example we wrote, while the app is real."))).page.includes("<dt>Simulated</dt><dd>The chat in the film is an example we wrote, while the app is real.</dd>")),
  ]],
  ["a long caption, check or step gets the rules made for it, and a guide of ordinary length doesn't", [async () => {
    const marked = /<(section|figcaption|li) class="([a-z]+ )?long"/, words = (n) => "word ".repeat(n / 5).trim() + ".";
    assert.doesNotMatch(page("coding-agent"), marked); assert.doesNotMatch(s14.replace(/<figcaption class="long">/g, ""), marked); assert.ok(s14.includes('<body class="guide new"') && page("coding-agent").includes('<body class="guide"'));
    const { page: p } = await builds(map, (t) => t.replace(/^Result: .*$/m, `${words(3000)}\n\nResult: ${words(140)}`).replace(/(## Check the result yourself[\s\S]*?\n- ).*/, `$1${words(200)}`));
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
  const tried = async (tool, status, ...says) => { const [file, ...how] = tool.split(" "), r = await node(file, [given, ...how], local); assert.equal(r.status, status, r.stdout + r.stderr); for (const x of says) assert.ok(r.stdout.includes(x), `“${x}” isn't in:\n${r.stdout}`); };
  fs.rmSync(path.join(given, "film.json")); await tried("check.mjs", 1, "film.json: missing", "screens/check.png: missing"); await tried("tools/take-in.mjs --no-film", 0, "Everything but the film is here and matches.", "without its film, status: draft");
  assert.ok(fs.existsSync(path.join(local.GUIDES_DIR, id, "guide.md")) && !fs.existsSync(path.join(local.GUIDES_DIR, id, "film.json")) && !fs.existsSync(path.join(local.MEDIA_DIR, id)));
  const pdf = path.join(given, `${id}.pdf`); fs.renameSync(pdf, path.join(box, "away.pdf")); await tried("tools/take-in.mjs --no-film", 1, `${id}.pdf: missing`, "1 to fix"); fs.renameSync(path.join(box, "away.pdf"), pdf);
  passed("everything but the film can be taken in first, and a missing PDF is still refused");
  send(sent, ""); take(sent);
  await tried("check.mjs", 0, "Everything is here and matches.");
  fs.writeFileSync(path.join(given, "screens/step-2.png"), png(2880, 1620)); await tried("check.mjs", 1, "screens/step-2.png: 2880×1620. An uncropped screenshot at double size is 3200×1800", "this isn't the file that was delivered", "2 to fix"); take(sent);
  fs.mkdirSync(path.join(box, "example")); for (const [f, t] of [["graph.html", "<!doctype html><title>A stand-in</title><img src=a.png>"], ["credits.txt", "Made by Quirq.\n"], ["server.py", "# not for the site"]]) fs.writeFileSync(path.join(box, "example", f), t);
  await tried("check.mjs", 1, "example/graph.html: it isn't self-contained", "1 to fix"); fs.writeFileSync(path.join(box, "example/graph.html"), "<!doctype html><title>A stand-in</title>");
  await tried("tools/take-in.mjs", 0, "status: draft", "step-3-full");
  assert.deepEqual(fs.readdirSync(path.join(local.GUIDES_DIR, id, "example")).sort(), ["credits.txt", "index.html"]); assert.match(fs.readFileSync(path.join(local.GUIDES_DIR, id, "guide.md"), "utf8"), /^example: \/examples\/graph-to-spreadsheet\/$/m);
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
for (const [id, was, now] of [["agent-gym", "status: ready", "status: draft"], [map, "", ""]]) { example()({ folder: path.join(guides, id) }); fs.writeFileSync(words(id), fs.readFileSync(words(id), "utf8").replace(was, now).replace(/^example: .*$/m, `example: /examples/${id}/`)); }
{ const r = await node("build.mjs", [], env); assert.equal(r.status, 0, r.stderr); }
assert.deepEqual(fs.readdirSync(path.join(site, "examples")), [map]);
const saves = config.exampleDownloads[0]; fs.cpSync(path.join(site, "examples", map), path.join(site, "examples", saves), { recursive: true });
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
  const rules = async (p) => { const r = await ask(p); await r.arrayBuffer(); return [r.status, r.headers.get("content-security-policy")]; }, [status, strictly] = await rules(`/examples/${map}/`);
  assert.equal(status, 200); assert.match(strictly, /^default-src 'none'; .*; sandbox allow-scripts$/); assert.doesNotMatch(strictly, /https?:|allow-same-origin/);
  assert.deepEqual([await rules(`/examples/${map}/credits.txt`), await rules(`//examples/./${map}/index.html`)], [[200, strictly], [200, strictly]]);
  assert.deepEqual(await rules(`/examples/${saves}/`), [200, `${strictly} allow-downloads`]);
  assert.deepEqual([await rules(`/guides/${map}/`), await rules("/examples/agent-gym/")], [[200, null], [404, null]]);
  passed("a working example is shut off from the network and from the site, only one listed for it may save a file, and the site's own pages keep their usual headers");
  passed(`a draft is nowhere on the site, and its film or example can't be reached. All ${links.size} addresses on the other pages open`);
} finally { server.kill(); }
fs.rmSync(path.join(out, "trials"), { recursive: true });
