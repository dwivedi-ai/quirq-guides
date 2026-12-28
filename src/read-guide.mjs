// Reads one guide's folder: guide.md for the words, film.json for the chapter times. Every problem is collected with
// its line, so a writer sees them all at once. docs/what-a-guide-needs.md describes the format.
import fs from "node:fs";
import path from "node:path";

// key: [name on the guide, what it is]
const FIELDS = {
  number: "S01 to S20", status: "draft, ready or coming soon", published: "the release date, 2027-01-31", topic: "one of the topics in site.config.json",
  title: "the guide's name", card: "the home page text", row: "the library line", "promise 1": "the first line under the title", "promise 2": "the second line under the title",
  search: "other words to find it by", "card picture": "what the card picture shows", simulated: "no, or what is simulated", "made up": "what is made up, such as the people or the data", limit: "what this can’t do, or was done another way", example: "the working example's link",
  "answer key": "the answer file's name", agents: "agent files, separated by commas",
  pdf: "the PDF's name, if not <id>.pdf", starter: "the ZIP's name, if not <id>-starter.zip", messages: "a ready-made messages file", "coming with": "for a guide that is coming soon",
};
export const CHECK = "Check the result yourself";
export const PRIVATE = "Private contributor";
const MARKERS = { "[agents]": "agents", "[answer key]": "answer", "[example]": "example" };

/** guide.md as { fields, steps, check, sources }, with what is wrong in `problems`. */
export function parseGuide(text) {
  const problems = [], lines = text.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n").split("\n");
  const bad = (n, what) => problems.push(`guide.md line ${n + 1}: ${what}`);
  const fields = {}, at = {};
  let n = 0;
  if (lines[0].trim() !== "---") bad(0, "the file must start with a line of three hyphens, ---");
  for (n = 1; n < lines.length && lines[n].trim() !== "---"; n++) {
    const line = lines[n].trim(), m = /^([a-z][a-z0-9 ]*?)\s*:\s*(.*)$/i.exec(line);
    if (!line) continue;
    const key = m?.[1].toLowerCase();
    if (key === "promise") bad(n, "write the two promise lines as “promise 1:” and “promise 2:”");
    else if (!m || !(key in FIELDS)) bad(n, `“${line.slice(0, 48)}” isn't a field. Each field is one line, “name: text”, however long the text is`);
    else if (key in fields) bad(n, `“${key}” is already on line ${at[key] + 1}`);
    else { fields[key] = m[2].trim(); at[key] = n; }
  }
  if (n === lines.length) bad(0, "the fields at the top must end with a line of three hyphens, ---");

  const sections = [];
  let now = null, block = null;
  const close = () => { block = null; };
  for (n++; n < lines.length; n++) {
    const raw = lines[n], line = raw.trim();
    if (/^## /.test(raw)) { now = { name: raw.slice(3).trim(), line: n, blocks: [] }; sections.push(now); close(); continue; }
    if (!line) { close(); continue; }
    if (/^#/.test(raw)) { bad(n, "a step's name starts with “## ”, and there are no other headings"); continue; }
    if (!now) { bad(n, "text before the first step. A step starts with “## ” and its name"); continue; }
    const quoted = /^\s*>/.test(raw), listed = /^\s*[-*]\s+/.test(raw), label = /^(Result|Picture):\s*(.*)$/.exec(line), marker = /^\[.*\]$/.test(line);
    const kind = quoted ? "copy" : listed ? "item" : label ? label[1].toLowerCase() : marker ? "marker" : "text";
    const words = quoted ? raw.replace(/^\s*> ?/, "").trimEnd() : listed ? line.replace(/^[-*]\s+/, "") : label ? label[2] : line;
    if (marker && !MARKERS[line]) { bad(n, `“${line}” isn't one of ${Object.keys(MARKERS).join(", ")}`); continue; }
    // a line that carries on the paragraph, message or list item above it
    if (block && ((kind === "copy" && block.kind === "copy") || (kind === "text" && block.kind !== "copy" && block.kind !== "marker"))) { block.text += (kind === "copy" ? "\n" : " ") + words; continue; }
    if (block?.kind === "copy" && kind === "text") bad(n, "leave an empty line after a message, or start this line with “>” if it belongs to it");
    now.blocks.push((block = { kind, text: words, line: n }));
  }

  const part = (b) => b.kind === "copy" ? { copy: b.text } : b.kind === "marker" ? { [MARKERS[b.text]]: true } : b.text;
  const section = (s, last) => {
    const one = (kind) => { const f = s.blocks.filter((b) => b.kind === kind); if (f.length > 1) bad(f[1].line, `“${s.name}” has a second ${kind === "result" ? "Result" : "Picture"}`); return f[0]?.text ?? ""; };
    const items = s.blocks.filter((b) => b.kind === "item"), body = s.blocks.filter((b) => ["text", "copy", "marker"].includes(b.kind));
    if (!last && items.length) bad(items[0].line, `only “${CHECK}” has a list. Write this as a sentence`);
    if (last && one("result")) bad(s.line, `“${CHECK}” lists its results with “- ” instead of a Result line`);
    if (!body.length) bad(s.line, `“${s.name}” has no text`);
    if (!one("picture")) bad(s.line, `“${s.name}” has no Picture line`);
    if (last ? !items.length : !one("result")) bad(s.line, last ? `“${CHECK}” needs at least one “- ” line saying what must be true` : `“${s.name}” has no Result line`);
    return { title: s.name, line: s.line, body: body.map(part), result: one("result"), results: items.map((b) => b.text), picture: one("picture") };
  };
  const named = (name) => sections.filter((s) => s.name.toLowerCase() === name.toLowerCase());
  const last = named(CHECK)[0], credits = named("Sources")[0], rest = sections.filter((s) => s !== last && s !== credits);
  for (const s of rest) if (rest.some((o) => o !== s && o.line < s.line && o.name === s.name)) bad(s.line, `a second step called “${s.name}”`);
  if (last) for (const s of rest) if (s.line > last.line) bad(s.line, `“${CHECK}” must be the last section before Sources`);
  if (last && last.name !== CHECK) bad(last.line, `write “${CHECK}” exactly like this`);
  const sources = (credits?.blocks ?? []).map((b) => {
    const [what, who, where, licence, ...more] = b.text.split("|").map((x) => x.trim()), link = /^https:\/\/\S+$/.test(where ?? "") ? where : null;
    if (b.kind !== "item" || !where || more.length) bad(b.line, "a source is one line: “- What it is | Who made it | Where it is from | Licence”");
    else if (!what || !who) bad(b.line, "a source says what it is and who made it");
    else if (!link && !["Made for this guide", "Used with permission"].includes(where)) bad(b.line, "the third part of a source is an https link, “Made for this guide” or “Used with permission”");
    else if (link && !licence) bad(b.line, "a source with a link needs its licence as the fourth part");
    else if (where === "Used with permission" && who !== PRIVATE) bad(b.line, `for something used with private permission, write “${PRIVATE}” instead of a name`);
    return { what, who, where, link, licence, line: b.line };
  });
  return { fields, at, problems, steps: rest.map((s) => section(s)), check: last && section(last, true), sources };
}

const typed = (f) => (f ? f.split(",").map((x) => x.trim()).filter(Boolean) : []);
const json = (file, problems) => { try { return JSON.parse(fs.readFileSync(file, "utf8")); } catch (e) { problems.push(`${path.basename(file)}: ${e.code === "ENOENT" ? "missing" : e.message}`); return null; } };

/** One guide as the pages use it. `id` is its address name; the folder is the site's own or one just delivered. */
export function readGuide(folder, id) {
  let source = "";
  try { source = fs.readFileSync(path.join(folder, "guide.md"), "utf8"); } catch { return { id, folder, status: "draft", problems: ["guide.md: missing"], fields: {}, steps: [], sources: [], agents: [] }; }
  const { fields: f, ...g } = parseGuide(source), problems = g.problems;
  const status = f.status || "draft", film = status === "coming soon" ? null : json(path.join(folder, "film.json"), problems);
  return {
    ...g, id, folder, text: source, fields: f, status, ready: status === "ready", number: f.number || "", topic: f.topic ?? "", published: f.published ?? "",
    title: f.title ?? "", home: f.card ?? "", library: f.row ?? "", promise: [f["promise 1"] ?? "", f["promise 2"] ?? ""], keywords: f.search ?? "", art: f["card picture"] ?? "",
    honest: [["Simulated", f.simulated], ["Made up", f["made up"]], ["Limit", f.limit]].filter(([, t]) => t && !/^no\.?$/i.test(t)), example: f.example ?? "",
    pdf: f.pdf || `${id}.pdf`, starter: f.starter || `${id}-starter.zip`, messages: f.messages || "", answer: f["answer key"] ?? "", agents: typed(f.agents), comingWith: typed(f["coming with"]),
    film, duration: film?.duration, chapters: (film?.chapters ?? []).slice(0, -1), checkAt: film?.chapters?.at(-1)?.at,
  };
}
