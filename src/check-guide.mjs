// What stops a guide from being published. Limits and picture sizes are in site.config.json.
//   words     guide.md alone, before anything is filmed
//   delivery  the whole folder, as it arrives
//   site      the same in guides/<id> and media/<id>, with the pictures the site needs
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { compare } from "./deliveries.mjs";
import { imageSize, mp4, pdfPages, unzip } from "./files.mjs";
import { CHECK } from "./read-guide.mjs";

const clock = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
/** Text without spaces, line breaks and kinds of quote marks, which a film, page and PDF may set differently. */
const flat = (s) => s.normalize("NFC").replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/[\s\u00ad\u200b]+/g, "");
const short = (s) => (s = s.replace(/\s+/g, " "), `“${s.length > 60 ? `${s.slice(0, 57)}…` : s}”`);
const hash = (b) => createHash("sha256").update(b).digest("hex");
const KEY = /\b(sk-[\w-]{20,}|gh[pousr]_\w{30,}|github_pat_\w{30,}|AKIA[0-9A-Z]{16}|xox[abprs]-[\w-]{10,})|-----BEGIN [A-Z ]*PRIVATE KEY/;
const UNWANTED = /(^|\/)(\.git|node_modules|__MACOSX|\.DS_Store|\.env[^/]*|Thumbs\.db|id_rsa[^/]*)(\/|$)/;

/** A problem that is only there until the film arrives. */
export const ofTheFilm = (problem) => /^(film\.json|[\w-]+-1080p\.mp4|[\w-]+-poster\.jpg|[\w-]+\.vtt|screens\/|there is no delivery at )/.test(problem);

/** What would keep a working example from running by itself, in one page, behind the rules serve.mjs sends with it. */
export function exampleProblems(html, downloads = false) {
  const code = [], css = [], found = [], page = html.replace(/<!--[\s\S]*?-->/g, "")
    .replace(/(<script\b[^>]*>)([\s\S]*?)<\/script>/gi, (_, tag, inside) => { if (!/type\s*=\s*["']?application\/json/i.test(tag)) code.push(inside); return tag; })
    .replace(/<style\b[^>]*>([\s\S]*?)<\/style>/gi, (_, inside) => { css.push(inside); return ""; });
  const no = (text, pattern, what) => { const m = pattern.exec(text); if (m) found.push(`${what}: ${short(m[0].trim())}`); };
  // An icon written into the page itself brings in nothing, and a page's own Content-Security-Policy can only make the rules stricter.
  const harmless = /<link\b(?=[^>]*\srel\s*=\s*["']?icon\b)(?=[^>]*\shref\s*=\s*["']?data:)[^>]*>|<meta\b(?=[^>]*\shttp-equiv\s*=\s*["']?content-security-policy\b)[^>]*>/gi;
  no(page.replace(harmless, ""), /<(?:link|base|iframe|frame|object|embed)\b[^>]*>|<meta\b[^>]*http-equiv[^>]*>/i, "it isn't self-contained");
  no(page, /<[^>]*\s(?:src|srcset|poster|action|formaction|xlink:href)\s*=\s*(?!["']?(?:data:|#)|""|''|[\s>])[^\s>]+/i, "it isn't self-contained");
  no(page, /<a\b[^>]*\shref\s*=\s*(?!["']?(?:https?:|mailto:|#|credits\.txt["'\s>]))[^\s>]+/i, "it links to a file that won't be there");
  no(`${css.join("\n")}\n${page}`, /@import\b[^;]*|url\(\s*(?!["']?(?:data:|#))[^)]*\)/i, "it isn't self-contained");
  no(code.join("\n"), /\b(?:fetch|importScripts|import)\s*\([^)]*|\bnew\s+(?:XMLHttpRequest|WebSocket|EventSource|Worker|SharedWorker)\b|\bsendBeacon\b|^\s*import\s.*/m, "it isn't self-contained");
  no(code.join("\n"), /\b(?:localStorage|sessionStorage|indexedDB)\b|\bdocument\.cookie\b/, "it can't save anything in the browser there");
  const blocked = "the rules for examples block this. Tell Guides if the guide needs it";
  no(page, /<[^>]*\starget\s*=\s*["']?_blank[^>]*>/i, blocked);
  no(code.join("\n"), /\bnavigator\.clipboard\b|\bwindow\.(?:open|print)\s*\(|(?:^|[^.\w])(?:alert|confirm|prompt)\s*\(/m, blocked);
  if (!downloads) { no(page, /<[^>]*\sdownload(?=[\s=>])[^>]*>/i, blocked); no(code.join("\n"), /\.download\s*=/, blocked); }
  return found;
}

export function checkGuide(g, { config, stage, films }) {
  const { limits, pictures } = config, problems = [...g.problems], notes = [], add = (what) => problems.push(what);
  const differs = (kind, what) => { const why = config.accepted?.[g.id]?.[kind]; why ? notes.includes(`accepted, ${kind}: ${why}`) || notes.push(`accepted, ${kind}: ${why}`) : add(what); };
  const f = g.fields, original = config.originals.includes(g.id), soon = g.status === "coming soon", done = () => ({ problems, notes });
  const size = (file, most, what) => { const mb = fs.statSync(file).size / 1e6; if (mb > most) add(`${what} is ${mb.toFixed(1)} MB. The most is ${most} MB`); };
  if (problems.length === 1 && problems[0] === "guide.md: missing") return done();

  // ---- the words
  const need = ["title", "card", "row", "topic", "search", ...(soon ? ["coming with", "card picture"] : ["promise 1", "promise 2"]), ...(original ? [] : ["number", "simulated"])];
  for (const k of need) if (!f[k]) add(`guide.md: “${k}:” is missing or empty`);
  for (const [k, most] of Object.entries(limits.characters)) if (f[k]?.length > most) add(`guide.md line ${g.at[k] + 1}: “${k}” has ${f[k].length} characters. The most is ${most}`);
  for (const k of config.mustSay[f.number] ?? []) if (!f[k] || /^no\.?$/i.test(f[k])) add(`guide.md: “${k}:” is missing. ${f.number} has to say this plainly on its page`);
  // Only some films show a real run. In the others the chat was written, and the page has to say so
  if (!original && f.simulated && !config.recordedRuns.includes(f.number) && !/\bchat\b[^.]*\b(written|wrote)\b/i.test(f.simulated)) (stage === "words" ? notes : problems).push(`guide.md line ${g.at.simulated + 1}: “simulated” has to say that the chat is an example we wrote. Only ${config.recordedRuns.join(", ").replace(/, (?=[^,]*$)/, " and ")} show a real run`);
  const [one, two] = g.promise.map(flat);
  for (const k of ["promise 1", "promise 2"]) if (/promise\s*\d?\s*:/i.test(f[k] ?? "")) add(`guide.md line ${g.at[k] + 1}: both promise lines are on one line. Put “promise 1:” and “promise 2:” on lines of their own`);
  if (one && two && (one.includes(two) || two.includes(one))) add("guide.md: the two promise lines repeat each other");
  if (f.topic && !config.topics.includes(f.topic)) add(`guide.md: “${f.topic}” isn't a topic. They are ${config.topics.join(", ")}`);
  if (f.number && !/^S\d\d$/.test(f.number)) add(`guide.md: “${f.number}” isn't a number like S01`);
  if (!["draft", "ready", "coming soon"].includes(g.status)) add(`guide.md: “${g.status}” isn't a status. Use draft or ready`);
  if (soon && !original) add("guide.md: a new guide is draft or ready. Only the first four may say “coming soon”");
  const ours = `/examples/${g.id}/`;   // where the site itself serves the guide's example/
  if (g.example && g.example !== ours && !/^https:\/\/\S+$/.test(g.example)) add(`guide.md: “example” is an https link or ${ours}, or empty until there is one`);
  if (soon) return done();
  const [least, most] = limits.steps, all = [...g.steps, ...(g.check ? [g.check] : [])], parts = all.flatMap((s) => s.body);
  if (g.steps.length < least || g.steps.length > most) add(`guide.md: ${g.steps.length} steps before “${CHECK}”. It takes ${least} to ${most}`);
  if (!g.check) add(`guide.md: there is no “${CHECK}” section`);
  for (const s of g.steps) if (s.title.length > limits.characters["step name"]) add(`guide.md line ${s.line + 1}: the step name has ${s.title.length} characters. The most is ${limits.characters["step name"]}`);
  if (!original && !g.sources.length) add("guide.md: there is no Sources section. If everything was made for the guide, one line says so");
  const { terms, on } = config.ownFiles;
  if (on && !original) for (const s of g.sources) if (/^quirq$/i.test(s.who ?? "") && s.where === "Made for this guide" && s.licence !== terms) add(`guide.md line ${s.line + 1}: a source made by Quirq ends with exactly “${terms}” The whole line is “- ${s.what} | Quirq | Made for this guide | ${terms}”`);
  const uses = (k) => parts.filter((p) => p[k]).length;
  if (g.agents.length ? uses("agents") !== 1 : uses("agents")) add(g.agents.length ? "guide.md: “[agents]” belongs in one step, on a line of its own" : "guide.md: “[agents]” is used, but “agents:” names no files");
  if (g.answer ? uses("answer") !== 1 : uses("answer")) add(g.answer ? "guide.md: “[answer key]” belongs in one step, on a line of its own, where the reader should open it" : "guide.md: “[answer key]” is used, but “answer key:” names no file");
  if (g.answer && !new RegExp(`^${g.id}-answer-key\\.[a-z0-9]+$`).test(g.answer)) add(`guide.md: the answer key is called ${g.id}-answer-key, with its own ending`);
  const names = new Set([g.pdf, g.starter, g.messages, g.answer, `${g.id}-messages.txt`]);
  const others = [], made = config.madeInTheRun?.[f.number] ?? [];   // files the reader's agents make: named on the page, never given out
  for (const file of made) if (names.has(file)) add(`guide.md: ${file} is made during the run, so it can't be one of the downloads`);
  for (const s of all) for (const m of [...s.body.filter((p) => typeof p === "string"), s.result, ...s.results].join("\n").matchAll(/`([^`\s]+\.(?:zip|pdf))`/g)) if (!names.has(m[1]) && !made.includes(m[1])) others.push([s.title, m[1]]);
  const like = (file) => /answer.?key/i.test(file), zipped = path.join(g.folder, g.starter);
  /** A guide may name its own files and whatever its ZIP holds. Before there is a ZIP, those names say what it will have to hold. */
  const stray = (inside) => {
    const wanted = new Set();
    for (const [step, file] of others) {
      if (inside?.has(file)) continue;
      if (inside || file.endsWith(".zip") || file.startsWith(`${g.id}.`) || like(file)) add(`guide.md: “${step}” names ${file}, which isn't one of this guide's files${inside ? ` or in ${g.starter}` : ""}`); else wanted.add(file);
    }
    if (wanted.size) notes.push(`${g.starter} will have to contain ${[...wanted].join(", ")}`);
  };
  // The answer key stays out of the ZIP, so no sentence may send a reader there for it, and no other file may pass for it
  for (const s of all) for (const text of [...s.body.filter((p) => typeof p === "string"), ...s.body.filter((p) => p.copy).map((p) => p.copy), s.result, ...s.results].filter(Boolean)) {
    for (const [, file] of text.matchAll(/([\w-]*answer-?key[\w-]*\.[a-z0-9]+)/gi)) if (file !== g.answer && !others.some(([, f]) => f === file)) add(`guide.md: “${s.title}” names ${file}, but the answer key ${g.answer ? `is ${g.answer}` : "isn't named in “answer key:”"}`);
    for (const line of text.split(/(?<=[.!?])\s+/)) if (g.answer && line.includes(g.answer) && /\bzip\b|unzip|starter (files|kit)/i.test(line) && !/\b(not|never|outside|separate(ly)?)\b|n['’]t\b/i.test(line)) add(`guide.md: “${s.title}” speaks of ${g.answer} as if it were in the ZIP. It's a separate download`);
  }
  // What a writer leaves open until the run is saved
  const open = g.text.split("\n").flatMap((l, i) => (/\[[A-Z]{2,}[A-Z ]*(:|\])/.test(l) ? [i + 1] : []));
  if (open.length) { const what = `guide.md: ${open.length} ${open.length > 1 ? "lines still hold" : "line still holds"} a note to fill in, like [FROM SAVED RUN: …]: line${open.length > 1 ? "s" : ""} ${open.join(", ")}`; stage === "words" ? notes.push(what) : add(what); }
  if (stage !== "site") g.text.split("\n").forEach((l, i) => { const n = l.trim().split(/\s+/).length; if (n > 150 && !/^\s*>/.test(l)) notes.push(`guide.md line ${i + 1}: one paragraph of ${n} words. An empty line or two in it makes it easier to read, above all on a phone`); });
  if (stage === "words") {
    let inside = null;
    if (fs.existsSync(zipped)) try { inside = new Set(unzip(fs.readFileSync(zipped)).map((x) => path.posix.basename(x.name))); } catch (e) { add(`${g.starter}: ${e.message}`); }
    if (inside && g.answer && [...inside].some(like)) add(`${g.starter}: it holds an answer key. Take it out`);
    stray(inside);
  }
  const messages = parts.filter((p) => p.copy).map((p) => p.copy);
  if (stage === "words") return done();

  // ---- the film
  const at = (file) => path.join(g.folder, file), there = (file, what) => fs.existsSync(at(file)) || (add(`${file}: missing (${what})`), false);
  const film = (end) => path.join(films, `${g.id}${end}`), shot = `${g.id}-1080p.mp4`;
  if (g.film) {
    const c = Array.isArray(g.film.chapters) ? g.film.chapters : [], names = all.map((s) => s.title);
    if (!(g.duration > 0)) add("film.json: “duration” is the film's length in seconds");
    if (c.length !== names.length) add(`film.json: ${c.length} chapters, but guide.md has ${names.length} sections with “${CHECK}”`);
    names.forEach((name, i) => { if (c[i] && c[i].title !== name) add(`film.json: chapter ${i + 1} is ${short(c[i].title ?? "")}, but guide.md calls it ${short(name)}`); });
    c.forEach((x, i) => { if (!(x.at >= 0) || x.at >= g.duration || (i && x.at <= c[i - 1].at)) add(`film.json: chapter ${i + 1} has an impossible time, ${x.at}`); });
    const shown = messages.map(flat);
    if (!Array.isArray(g.film.messages)) add("film.json: “messages” lists each message sent on screen, or is empty: []");
    else for (const m of g.film.messages) if (typeof m === "string" ? !shown.includes(flat(m)) : !m?.["not for the reader"]) differs("film messages", `the film sends ${short(m?.text ?? String(m))}, which guide.md doesn't have word for word`);
  }
  if (films && !/^https?:/.test(films)) {
    for (const [end, what] of [["-1080p.mp4", "the film"], ["-poster.jpg", "its poster"], [".vtt", "its captions"]]) if (!fs.existsSync(film(end))) add(`${g.id}${end}: missing (${what})`);
    if (fs.existsSync(film("-1080p.mp4"))) {
      const v = mp4(film("-1080p.mp4"));
      size(film("-1080p.mp4"), limits.megabytes.film, shot);
      if (!v) add(`${shot}: not a finished MP4`);
      else {
        if (v.video?.codec !== "avc1" || v.video.width !== 1920 || v.video.height !== 1080) add(`${shot}: ${v.video?.codec} at ${v.video?.width}×${v.video?.height}. It must be H.264 at 1920×1080`);
        if (v.sound?.codec !== "mp4a") add(`${shot}: it has no AAC sound`);
        if (!v.indexFirst) add(`${shot}: its index is at the end. Save it with -movflags +faststart`);
        if (Math.abs(v.duration - g.duration) > 0.1) add(`film.json: “duration” is ${g.duration}, but the film lasts ${v.duration.toFixed(2)} seconds`);
      }
    }
    if (fs.existsSync(film("-poster.jpg"))) {
      size(film("-poster.jpg"), limits.megabytes.poster, `${g.id}-poster.jpg`);
      if (String(imageSize(film("-poster.jpg"))) !== "1920,1080") add(`${g.id}-poster.jpg: it must be 1920×1080`);
    }
    if (fs.existsSync(film(".vtt"))) {
      const text = fs.readFileSync(film(".vtt"), "utf8").replace(/\r\n/g, "\n"), seconds = (t) => t.split(":").reduce((n, x) => n * 60 + Number(x), 0), cues = text.split(/\n\n+/).filter((c) => c.includes("-->"));
      if (!text.startsWith("WEBVTT") || !cues.length) add(`${g.id}.vtt: not a WebVTT captions file`);
      let before = 0;
      for (const cue of cues) {
        const lines = cue.trim().split("\n"), k = lines.findIndex((l) => l.includes("-->")), [from, to] = lines[k].split("-->").map((t) => seconds(t.trim().split(" ")[0])), said = lines.slice(k + 1);
        if (!(to > from) || from < before - 0.001 || to > g.duration + 0.1) add(`${g.id}.vtt: the caption at ${lines[k].trim()} has an impossible time`);
        if (said.length > limits.captionLines || said.some((l) => l.length > limits.characters["caption line"])) add(`${g.id}.vtt: the caption at ${clock(from)} is longer than ${limits.captionLines} lines of ${limits.characters["caption line"]} characters`);
        before = from;
      }
    }
  }

  // ---- the files a reader downloads
  const texts = [["guide.md", fs.readFileSync(at("guide.md"), "utf8")]], words = (name, bytes, depth = 0) => {   // every readable word, for the search for private names and keys
    try {
      if (/\.pdf$/i.test(name)) texts.push([name, pdfPages(bytes).join("\n")]);
      else if (/\.(zip|xlsx|docx|pptx)$/i.test(name) && depth < 3) for (const x of unzip(bytes)) { texts.push([name, x.name]); words(`${name} → ${x.name}`, x.data(), depth + 1); }
      else if (!bytes.subarray(0, 4000).includes(0)) texts.push([name, bytes.toString("utf8")]);
    } catch { add(`${name}: it can't be opened`); }
  };
  if (there(g.pdf, "the PDF")) {
    const bytes = fs.readFileSync(at(g.pdf));
    size(at(g.pdf), limits.megabytes.pdf, g.pdf);
    words(g.pdf, bytes);
    let pages = [];
    try { pages = pdfPages(bytes); } catch {}
    const raw = pages.join("\n"), text = flat(raw);
    g.pages = pages.length;
    if (text.length < 200) add(`${g.pdf}: its text can't be read. It must hold real text, not pictures or outlines of it`);
    else {
      let from = 0;
      for (const s of all) { const k = text.indexOf(flat(s.title), from); if (k < 0) differs("PDF step names", `${g.pdf}: the step name ${short(s.title)} isn't there, or isn't in the same order as guide.md`); else from = k; }
      for (const m of new Set(messages)) if (!text.includes(flat(m))) differs("PDF messages", `${g.pdf}: the message ${short(m)} isn't there word for word`);
      if (!text.includes(g.starter)) add(`${g.pdf}: it doesn't name ${g.starter}`);
      for (const c of g.film?.chapters ?? []) for (const m of raw.matchAll(new RegExp(`(\\d+:\\d\\d)\\s*${String(c.title).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}`, "g"))) if (m[1] !== clock(c.at)) add(`${g.pdf}: it gives ${m[1]} for ${short(c.title)}, but the film has ${clock(c.at)}`);
    }
  }
  for (const a of g.agents) if (there(`agents/${a}`, "an agent's instructions")) {
    const t = fs.readFileSync(at(`agents/${a}`), "utf8");
    texts.push([`agents/${a}`, t]);
    if (!/^Name\n.+/.test(t) || !/^Instructions\n/m.test(t)) add(`agents/${a}: it starts with “Name” and the name under it, and has an “Instructions” line above the instructions`);
  }
  const answer = g.answer && there(g.answer, "the answer key") ? fs.readFileSync(at(g.answer)) : null;
  if (answer) words(g.answer, answer);
  g.inStarter = new Set();
  if (there(g.starter, "the starter files")) {
    const bytes = fs.readFileSync(at(g.starter));
    size(at(g.starter), limits.megabytes.starter, g.starter);
    let files = [];
    try { files = unzip(bytes); } catch (e) { add(`${g.starter}: ${e.message}`); }
    words(g.starter, bytes);
    for (const { name, data } of files) {
      g.inStarter.add(path.posix.basename(name));
      if (made.includes(path.posix.basename(name))) add(`${g.starter}: ${name} is made during the run. Take it out`);
      if (UNWANTED.test(name) || name.startsWith("/") || name.split("/").includes("..")) add(`${g.starter}: ${name} doesn't belong in it`);
      else if (!original && /[^\w./-]/.test(name)) add(`${g.starter}: rename ${short(name)} with letters, digits, dots, hyphens and underscores only`);
      if (/answer.?key/i.test(name) || (answer && hash(data()) === hash(answer))) add(`${g.starter}: ${name} is the answer key. Take it out`);
    }
    if (!original && g.sources.some((s) => s.link) && !files.some((x) => x.name === "SOURCES.txt")) add(`${g.starter}: it needs a SOURCES.txt with the same credits as guide.md`);
  }
  if (g.inStarter.size) stray(g.inStarter);
  if (g.film) texts.push(["film.json", JSON.stringify(g.film)]);
  if (films && fs.existsSync(film(".vtt"))) texts.push([`${g.id}.vtt`, fs.readFileSync(film(".vtt"), "utf8")]);
  if (g.messages && there(g.messages, "the messages file")) texts.push([g.messages, fs.readFileSync(at(g.messages), "utf8")]);

  // ---- the working example: one page and its credits. It arrives beside the guide's folder, and the site keeps it inside
  const shelf = path.join(g.folder, stage === "delivery" ? "../example" : "example"), examples = fs.existsSync(shelf) ? fs.readdirSync(shelf).filter((f) => (stage === "delivery" ? f.endsWith(".html") : f !== "credits.txt")) : [];
  if (examples.length > 1 || (examples.length && stage === "site" && examples[0] !== "index.html")) add(`example/: it holds ${examples.join(", ")}. A working example is one page`);
  else if (examples.length) {
    const html = fs.readFileSync(path.join(shelf, examples[0]), "utf8"), credits = path.join(shelf, "credits.txt");
    size(path.join(shelf, examples[0]), limits.megabytes.example, `example/${examples[0]}`);
    for (const p of exampleProblems(html, config.exampleDownloads.includes(g.id))) add(`example/${examples[0]}: ${p}`);
    if (!fs.existsSync(credits)) add("example/credits.txt: missing (who made what the example shows)"); else texts.push(["example/credits.txt", fs.readFileSync(credits, "utf8")]);
    texts.push([`example/${examples[0]}`, html]);
    if (stage === "site" && g.example !== ours) add(`guide.md: “example” is ${ours}, since the site serves example/ itself`);
  } else if (g.example === ours) add("example/index.html: missing (the working example)");

  // ---- what must never go out
  for (const [name, text] of texts) if (KEY.test(text)) add(`${name}: it holds something that looks like a password or key`);
  const list = path.join(g.folder, "../permissions/private-names.txt");
  if (stage === "delivery" && fs.existsSync(list)) fs.readFileSync(list, "utf8").split("\n").forEach((line, i) => {
    const name = line.trim().replace(/\s+/g, " ").toLowerCase();
    if (name.length > 1) for (const where of new Set(texts.filter(([, t]) => ` ${t.toLowerCase().replace(/[^\p{L}\p{N}@.'’-]+/gu, " ")} `.includes(` ${name} `)).map(([w]) => w))) add(`${where}: it holds the private name on line ${i + 1} of permissions/private-names.txt`);
  });
  const known = new Set(["guide.md", "film.json", g.pdf, g.starter, g.messages, g.answer, ...g.agents.map((a) => `agents/${a}`)]), mine = stage === "site" ? /^(pictures\/|example\/)/ : /^(film|screens)\//;
  for (const e of fs.readdirSync(g.folder, { recursive: true, withFileTypes: true })) {
    const name = path.relative(g.folder, path.join(e.parentPath, e.name)).split(path.sep).join("/");
    if (!e.isDirectory() && !known.has(name) && !mine.test(name)) add(`${name}: guide.md doesn't mention this file. Name it there or take it out`);
  }

  // ---- pictures
  const shots = [...g.steps.map((_, i) => `step-${i + 1}`), "check"];
  if (stage === "delivery") {
    for (const s of shots) if (there(`screens/${s}.png`, "a screenshot")) {
      const file = at(`screens/${s}.png`), [w, h] = imageSize(file) ?? [], [W, H] = pictures.screen;
      if (!w || fs.readFileSync(file).toString("latin1", 1, 4) !== "PNG") add(`screens/${s}.png: not a PNG picture`);
      else if (w !== W || h !== H) add(`screens/${s}.png: ${w}×${h}. An uncropped screenshot at double size is ${W}×${H}`);
    }
    for (const p of compare(path.resolve(process.env.DELIVERIES_DIR || config.deliveries), g.number, g.folder, ["film.json", ...["-1080p.mp4", "-poster.jpg", ".vtt"].map((e) => `film/${g.id}${e}`), ...shots.map((s) => `screens/${s}.png`)])) add(p);
    return done();
  }
  if (!g.art) add("guide.md: “card picture:” says what the card picture shows");
  if (g.status === "ready" && !/^\d{4}-\d\d-\d\d$/.test(g.published)) add("guide.md: “published:” is the release date, like 2027-01-31");
  for (const s of ["card", "thumb", ...shots, ...g.steps.map((_, i) => `step-${i + 1}-full`), ...(fs.existsSync(at("pictures/check-full.webp")) ? ["check-full"] : [])]) if (there(`pictures/${s}.webp`, "a picture")) {
    const [w, h] = imageSize(at(`pictures/${s}.webp`)) ?? [0, 0], want = pictures[s.replace(/-\d+$/, "")];
    size(at(`pictures/${s}.webp`), limits.megabytes.picture, `pictures/${s}.webp`);
    if (!original && s.endsWith("-full") && w > pictures.full) add(`pictures/${s}.webp: ${w} wide. The page never shows more than ${pictures.full}`);
    if (!original && want && (w !== want[0] || h < want[1] || h > (want[2] ?? want[1]))) add(`pictures/${s}.webp: ${w}×${h}. It should be ${want[0]}×${want[1]}${want[2] ? ` to ${want[2]}` : ""}`);
  }
  return done();
}
