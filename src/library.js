import { clock, saved } from "./site.js";

const $ = (s) => document.querySelector(s);
const q = $("#q"), material = $("select[name=material]"), rows = [...document.querySelectorAll(".row")];
const plain = (s) => s.toLowerCase().replace(/[’‘]/g, "'");
const parts = (s) => plain(s).match(/[a-z0-9₹'.]+/g) ?? [];
const SMALL = new Set("a an and the to of for in on with my your how i do is it that or from".split(" "));
for (const r of rows) { r.text = r.querySelector("[data-text]"); r.words = parts(r.dataset.words); r.said = r.text.textContent; }

/** The text again, with the whole phrase marked where it appears, or else each word of it. */
function show(node, said, query, words) {
  node.textContent = said;
  if (!query) return;
  const low = plain(said), at = low.indexOf(query);
  const spans = at >= 0 && query.length > 1 ? [[at, at + query.length]] : [...low.matchAll(/[a-z0-9₹'.]+/g)].filter((m) => words.some((w) => w.length > 1 && m[0].startsWith(w))).map((m) => [m.index, m.index + m[0].length]);
  const out = [];
  let from = 0;
  for (const [a, b] of spans) { const m = document.createElement("mark"); m.textContent = said.slice(a, b); out.push(said.slice(from, a), m); from = b; }
  node.replaceChildren(...out, said.slice(from));
}

function search() {
  const query = plain(q.value).trim().replace(/\s+/g, " "), kind = material.value;
  let words = parts(query).filter((w) => !SMALL.has(w));
  if (!words.length) words = parts(query);
  const found = [], rest = [];
  for (const r of rows) {
    const hit = (!kind || r.dataset.materials.split(" ").includes(kind)) && (!query || (words.length > 0 && words.every((w) => r.words.some((x) => x.startsWith(w)))));
    (hit ? found : rest).push(r);
    show(r.text, r.said, hit ? query : "", words);
  }
  const on = Boolean(query || kind);
  $("#count").textContent = !on ? "All guides" : found.length ? `${found.length} matching guide${found.length > 1 ? "s" : ""}` : "No matching guides";
  $("#matches").replaceChildren(...found);
  $("#others").replaceChildren(...rest);
  $("#rest").hidden = !rest.length;
  $(".clear").hidden = !q.value;
  const u = new URL(location.href);
  for (const [k, v] of [["q", q.value.trim()], ["material", kind]]) v ? u.searchParams.set(k, v) : u.searchParams.delete(k);
  history.replaceState(null, "", u);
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

const asked = new URLSearchParams(location.search);
q.value = asked.get("q") ?? "";
material.value = asked.get("material") ?? "";
if (material.selectedIndex < 0) material.value = "";
q.addEventListener("input", search);
material.addEventListener("change", search);
$(".finder").addEventListener("submit", (e) => { e.preventDefault(); search(); });
$(".clear").addEventListener("click", () => { q.value = ""; search(); q.focus(); });
q.addEventListener("keydown", (e) => { if (e.key === "Escape" && q.value) { e.preventDefault(); q.value = ""; search(); } });
search();
if (asked.has("q")) q.focus();
