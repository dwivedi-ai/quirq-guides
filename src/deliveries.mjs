// Scorsese's deliveries of a guide's film. The first is <deliveries>/S01/ itself. A corrected one is a complete new set in a
// folder beside those files, such as S01/corrected-2/, and the highest number is the current one.
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const CORRECTED = /^corrected(?:-(\d+))?$/i;
const print = (file) => createHash("sha256").update(fs.readFileSync(file)).digest("hex");
const same = (a, b) => fs.statSync(a).size === fs.statSync(b).size && print(a) === print(b);   // files of different sizes aren't read

/** Each delivery of a guide, the current one first: { name, n, folder, files }, with every file under its own name. */
export function deliveries(root, number) {
  const top = path.join(root, number);
  if (!number || !fs.existsSync(top)) return [];
  const found = [{ name: "the first delivery", n: 0, folder: top }];
  for (const e of fs.readdirSync(top, { withFileTypes: true })) if (e.isDirectory() && CORRECTED.test(e.name)) found.push({ name: e.name, n: Number(CORRECTED.exec(e.name)[1] ?? 1), folder: path.join(top, e.name) });
  for (const d of found) {
    d.files = new Map();
    const look = (folder) => { for (const e of fs.readdirSync(folder, { withFileTypes: true })) {
      const at = path.join(folder, e.name);
      if (e.isDirectory()) { if (!CORRECTED.test(e.name)) look(at); } else d.files.set(e.name, [...(d.files.get(e.name) ?? []), at]);
    } };
    look(d.folder);
  }
  return found.sort((a, b) => b.n - a.n);
}

/** What is wrong with the copies in a guide's folder, given as paths inside it, against the current delivery. */
export function compare(root, number, folder, copies) {
  const all = deliveries(root, number), now = all[0], out = [];
  if (!now) return [`there is no delivery at ${path.join(root, number)}, so the film and screenshots can't be compared with it`];
  for (const copy of copies) {
    const mine = path.join(folder, copy), name = path.basename(copy), theirs = fs.existsSync(path.join(now.folder, copy)) ? [path.join(now.folder, copy)] : now.files.get(name) ?? [];
    if (!fs.existsSync(mine)) continue;   // the check has already said so
    if (!theirs.length) out.push(`${copy}: ${now.name} has no ${name}${now.n ? ", and a corrected delivery needs every file, changed or not" : ""}`);
    else if (theirs.length > 1) out.push(`${copy}: ${now.name} has ${theirs.length} files called ${name}, so it isn't clear which is the current one`);
    else if (!same(mine, theirs[0])) {
      const old = all.slice(1).find((d) => (d.files.get(name) ?? []).some((f) => same(mine, f)));
      out.push(`${copy}: ${old ? `this is the older copy, from ${old.name}` : "this isn't the file that was delivered"}. Copy it again from ${path.dirname(theirs[0])}`);
    }
  }
  return out;
}
