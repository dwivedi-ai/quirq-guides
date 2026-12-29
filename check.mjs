// Checks a guide's folder and lists everything that is missing or doesn't match. It changes nothing.
//   node check.mjs <folder> --words    guide.md alone, before anything is filmed
//   node check.mjs <folder> --no-film  everything but the film, its captions and the screenshots, while those are being made
//   node check.mjs <folder>            the whole folder, as it is delivered
// The guide's address name is taken from its number, or give it: --id graph-to-spreadsheet
import fs from "node:fs";
import path from "node:path";
import { checkGuide, ofTheFilm } from "./src/check-guide.mjs";
import { parseGuide, readGuide } from "./src/read-guide.mjs";

const args = process.argv.slice(2), root = import.meta.dirname, named = args.indexOf("--id"), id = named < 0 ? "" : args.splice(named, 2)[1], words = args.includes("--words"), noFilm = args.includes("--no-film"), folder = path.resolve(args.find((a) => !a.startsWith("--")) ?? ".");
const config = JSON.parse(fs.readFileSync(path.join(root, "site.config.json"), "utf8")), list = fs.readFileSync(path.join(root, "docs/what-a-guide-needs.md"), "utf8");
const file = path.join(folder, "guide.md"), number = fs.existsSync(file) ? parseGuide(fs.readFileSync(file, "utf8")).fields.number : "";
const known = new RegExp(`^\\| ${number || "-"} \\| \`([a-z0-9-]+)\``, "m").exec(list)?.[1];
if (!id && !known) console.log(`No address name for ${number ? `number ${number}` : "a guide without a number"}, so file names can't be checked. See the table in docs/what-a-guide-needs.md`);
const g = readGuide(folder, id || known || path.basename(folder)), { problems, notes } = checkGuide(g, { config, stage: words ? "words" : "delivery", films: path.join(folder, "film") });
const left = words ? problems.filter((p) => !p.startsWith("film.json")) : noFilm ? problems.filter((p) => !ofTheFilm(p)) : problems;
console.log(`${g.number || g.id}  ${g.title || "(no title)"}`);
if (!left.length) {
  console.log(`  promise 1: ${g.promise[0]}\n  promise 2: ${g.promise[1]}`);
  for (const [i, s] of [...g.steps, g.check].entries()) console.log(`  ${s === g.check ? " ✓" : String(i + 1).padStart(2, "0")}  ${s.title}${s.body.filter((p) => p.copy).length ? `  (${s.body.filter((p) => p.copy).length} to copy)` : ""}`);
}
for (const n of notes) console.log(`  · ${n}`);
for (const p of left) console.log(`  ✗ ${p}`);
console.log(left.length ? `${left.length} to fix` : words ? "The words are complete." : noFilm ? "Everything but the film is here and matches." : "Everything is here and matches.");
process.exitCode = left.length ? 1 : 0;
