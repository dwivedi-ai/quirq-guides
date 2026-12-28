import { clock, saved } from "./site.js";

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const q = $("#q"), material = $("select[name=material]"), rows = $$(".row"), groups = $$(".group"), topics = $$(".rail a");   // topics and groups only from the ninth guide on
const plain = (s) => s.toLowerCase().replace(/[’‘]/g, "'").replace(/[\u00c0-\u024f]/g, (c) => c.normalize("NFD")[0]);   // “resume” finds “résumé”; the length stays the same, for the marks
const parts = (s) => plain(s).match(/[a-z0-9₹'.]+/g) ?? [];
const SMALL = new Set("a an and the to of for in on with my your how i do is it that or from".split(" "));
/** A word as typed and without its plural ending, either of which may start a word in a guide. */
const forms = (w) => [w, ...(w.length > 3 && /[^s]s$/.test(w) ? [w.slice(0, -1), ...(w.endsWith("ies") ? [`${w.slice(0, -3)}y`] : [])] : [])];
const begins = (x, w) => forms(w).some((f) => x.startsWith(f));
for (const r of rows) { r.text = r.querySelector("[data-text]"); r.words = parts(r.dataset.words); r.said = r.text.textContent; r.head = r.querySelector("h3 a") ?? r.querySelector("h3"); r.called = r.head.textContent; }

/** The text again, with the whole phrase marked where it appears, or else each word of it. */
function show(node, said, query, words) {
  node.textContent = said;
  if (!query) return;
  const low = plain(said), at = low.indexOf(query);
  const spans = at >= 0 && query.length > 1 ? [[at, at + query.length]] : [...low.matchAll(/[a-z0-9₹'.]+/g)].filter((m) => words.some((w) => w.length > 1 && begins(m[0], w))).map((m) => [m.index, m.index + m[0].length]);
  const out = [];
  let from = 0;
  for (const [a, b] of spans) { const m = document.createElement("mark"); m.textContent = said.slice(a, b); out.push(said.slice(from, a), m); from = b; }
  node.replaceChildren(...out, said.slice(from));
}

let topic = "";
function search() {
  const query = plain(q.value).trim().replace(/\s+/g, " "), kind = material.value;
  let words = parts(query).filter((w) => !SMALL.has(w));
  if (!words.length) words = parts(query);
  const hits = [], rest = [];
  for (const r of rows) {
    const hit = (!kind || r.dataset.materials.split(" ").includes(kind)) && (!query || (words.length > 0 && words.every((w) => r.words.some((x) => begins(x, w)))));
    (hit ? hits : rest).push(r);
    show(r.text, r.said, hit ? query : "", words);
    if (topics.length) show(r.head, r.called, hit ? query : "", words);
  }
  const found = topic ? hits.filter((r) => r.dataset.topic === topic) : hits;
  const on = Boolean(query || kind), some = `${found.length || "No"} ${on ? "matching " : ""}guide${found.length === 1 ? "" : "s"}`;
  if (topics.length) {
    // Without words, the guides stay under their topics. With them, the best match comes first: the phrase in the title, then every word, then some of them.
    const name = topics.find((t) => t.dataset.topic === topic).firstChild.textContent;
    $("#count").textContent = topic ? `${some} in ${name}` : on ? some : "All guides";
    $("#count").classList.toggle("unsaid", !topic && !on);   // the topics say it already
    if (query) {
      const rank = (r) => { const t = plain(r.called), w = parts(t), n = words.filter((x) => w.some((y) => begins(y, x))).length; return t.includes(query) ? 0 : n === words.length ? 1 : n ? 2 : 3; };
      const flat = Object.assign(document.createElement("ul"), { className: "rows flat" });
      flat.append(...found.sort((a, b) => rank(a) - rank(b)));
      $("#matches").replaceChildren(flat);
    } else {
      for (const g of groups) { const mine = found.filter((r) => r.dataset.topic === g.dataset.topic); g.lastElementChild.replaceChildren(...mine); g.hidden = !mine.length; }
      $("#matches").replaceChildren(...groups);
    }
    $("#matches").classList.toggle("one", Boolean(topic));
    for (const t of topics) {
      const n = t.dataset.topic ? hits.filter((r) => r.dataset.topic === t.dataset.topic).length : hits.length;
      t.lastElementChild.textContent = n;
      t.classList.toggle("none", !n);
      t.dataset.topic === topic ? t.setAttribute("aria-current", "true") : t.removeAttribute("aria-current");
    }
    const all = $(".everything");
    all.hidden = !topic && !on;
    all.textContent = topic && on && hits.length > found.length ? "Search all topics" : "Show all guides";
  } else {
    $("#count").textContent = on ? some : "All guides";
    $("#matches").replaceChildren(...found);
    $("#others").replaceChildren(...rest);
    $("#rest").hidden = !rest.length;
  }
  $(".clear").hidden = !q.value;
}
/** Search, and keep what was chosen in the address: a topic as a page of its own for the back button, the rest in place. */
function go(page) {
  search();
  const u = new URL(location.href);
  for (const [k, v] of [["q", q.value.trim()], ["material", material.value], ["topic", topic]]) v ? u.searchParams.set(k, v) : u.searchParams.delete(k);
  if (page && u.href !== location.href) history.pushState(null, "", u); else history.replaceState(null, "", u);
}
function open() {
  const asked = new URLSearchParams(location.search);
  q.value = asked.get("q") ?? "";
  material.value = asked.get("material") ?? "";
  if (material.selectedIndex < 0) material.value = "";
  topic = topics.find((t) => t.dataset.topic === asked.get("topic"))?.dataset.topic ?? "";
  return asked;
}

for (const r of rows) {
  const t = r.dataset.duration ? saved.get(r.dataset.id) : 0;
  if (!t) continue;
  const chapters = JSON.parse(r.dataset.chapters), n = Math.max(0, chapters.findLastIndex((c) => c[0] <= t + 0.05));
  r.querySelector(".seen").hidden = false;
  r.querySelector(".seen span").style.width = `${(t / r.dataset.duration) * 100}%`;
  r.querySelector(".open").hidden = true;
  r.querySelector(".resume").hidden = false;
  r.querySelector(".resume b").textContent = clock(t);
  r.querySelector(".resume p").textContent = `${String(n + 1).padStart(2, "0")}  ·  ${chapters[n][1]}`;
}

const asked = open(), top = () => { const f = $(".index"); if (f.getBoundingClientRect().top < 0) f.scrollIntoView(); };
q.addEventListener("input", () => go());
material.addEventListener("change", () => go());
$(".finder").addEventListener("submit", (e) => { e.preventDefault(); go(); });
$(".clear").addEventListener("click", () => { q.value = ""; go(); q.focus(); });
q.addEventListener("keydown", (e) => { if (e.key === "Escape" && q.value) { e.preventDefault(); q.value = ""; go(); } });
for (const t of topics) t.addEventListener("click", (e) => {
  if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  topic = t.dataset.topic;
  go(true);
  t.scrollIntoView({ block: "nearest", inline: "nearest" });
  top();
});
$(".everything")?.addEventListener("click", (e) => {
  const wide = e.target.textContent === "Search all topics";
  topic = "";
  if (!wide) { q.value = ""; material.value = ""; }
  go(true);
  top();
  topics[0].focus({ preventScroll: true });
});
addEventListener("popstate", () => { open(); search(); });
go();
if (asked.has("q")) q.focus();
