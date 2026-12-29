// Copies a delivered guide into the site, as a draft, once it passes the full check.
//   node tools/take-in.mjs /home/coder/marketing/series20/S01/guide
// With --no-film it takes in the rest before the film is there. The guide can't be marked ready until it is taken in again with it.
// A working example beside that folder, in S01/example/, comes too: its page and credits. Only the files guide.md names are copied, so screens/ and permissions/ stay where they are. Run again after a change: what the site
// itself added to guide.md (status, published, card picture) is kept. Then make the pictures
// (tools/make-pictures.mjs), build with --drafts, look, and mark it ready.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { parseGuide, readGuide } from "../src/read-guide.mjs";

const root = path.join(import.meta.dirname, ".."), args = process.argv.slice(2), noFilm = args.includes("--no-film"), from = path.resolve(args.find((a) => !a.startsWith("--")) ?? "");
try { execFileSync("node", [path.join(root, "check.mjs"), from, ...(noFilm ? ["--no-film"] : [])], { stdio: "inherit" }); } catch { console.error("\nNothing was copied."); process.exit(1); }
const { number } = parseGuide(fs.readFileSync(path.join(from, "guide.md"), "utf8")).fields;
const id = new RegExp(`^\\| ${number} \\| \`([a-z0-9-]+)\``, "m").exec(fs.readFileSync(path.join(root, "docs/what-a-guide-needs.md"), "utf8"))[1];
const g = readGuide(from, id), to = path.resolve(root, process.env.GUIDES_DIR || "guides", id), reel = path.resolve(root, process.env.MEDIA_DIR || "media", id), here = path.join(to, "guide.md");
/** A fresh copy that can be replaced next time, also when the delivered file is read-only. */
const copy = (a, b) => { fs.rmSync(b, { force: true }); fs.copyFileSync(a, b); fs.chmodSync(b, 0o644); };
const own = ["status", "published", "card picture"], kept = fs.existsSync(here) ? parseGuide(fs.readFileSync(here, "utf8")).fields : { status: "draft" };
const beside = path.join(from, "../example"), example = fs.existsSync(beside) && fs.readdirSync(beside).find((f) => f.endsWith(".html"));   // the site serves it at /examples/<id>/
const text = g.text.replace(/\r\n/g, "\n").split("\n"), end = text.indexOf("---", 1);
const words = [text[0], ...text.slice(1, end).filter((l) => !own.some((k) => l.toLowerCase().startsWith(`${k}:`))).map((l) => (example && /^example:/i.test(l) ? `example: /examples/${id}/` : l)), ...own.filter((k) => kept[k]).map((k) => `${k}: ${kept[k]}`), ...text.slice(end)].join("\n");
for (const d of [path.join(to, "pictures"), ...(noFilm ? [] : [reel])]) fs.mkdirSync(d, { recursive: true });
if (example) { fs.mkdirSync(path.join(to, "example"), { recursive: true }); for (const [f, as] of [[example, "index.html"], ["credits.txt", "credits.txt"]]) copy(path.join(beside, f), path.join(to, "example", as)); }
const files = [!noFilm && "film.json", g.pdf, g.starter, g.messages, g.answer, ...g.agents.map((a) => `agents/${a}`)].filter(Boolean);
for (const f of files) { fs.mkdirSync(path.dirname(path.join(to, f)), { recursive: true }); copy(path.join(from, f), path.join(to, f)); }
fs.writeFileSync(here, words);
for (const e of noFilm ? [] : ["-1080p.mp4", "-poster.jpg", ".vtt"]) copy(path.join(from, "film", `${id}${e}`), path.join(reel, `${id}${e}`));
console.log(`\nCopied to guides/${id}${noFilm ? ", without its film" : ` and media/${id}`}, status: ${kept.status}.`);
if (noFilm) process.exit();
const crops = path.join(to, "pictures/crops.json"), made = fs.existsSync(crops) ? JSON.parse(fs.readFileSync(crops, "utf8")) : {};
const missing = ["card", "thumb", ...g.steps.flatMap((_, i) => [`step-${i + 1}`, `step-${i + 1}-full`]), "check", ...(made.check?.full ? ["check-full"] : [])].filter((p) => !fs.existsSync(path.join(to, "pictures", `${p}.webp`)));
const old = Object.keys(made).filter((s) => made[s].from && !missing.includes(s) && made[s].from !== createHash("sha256").update(fs.readFileSync(path.join(from, "screens", `${s}.png`))).digest("hex").slice(0, 12));
if (old.length) console.log(`Pictures made from an older screenshot, to make again: ${old.join(", ")}`);
if (missing.length) console.log(`Pictures still to make in guides/${id}/pictures: ${missing.join(", ")}`);
