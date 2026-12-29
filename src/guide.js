import { clock, copy, saved } from "./site.js";

const $ = (s, el = document) => el.querySelector(s), $$ = (s, el = document) => [...el.querySelectorAll(s)];
const player = $("#player"), video = $("video", player), id = player.dataset.id;
const chapters = JSON.parse($("#chapters").textContent), listed = chapters.filter((c) => !c.after);
const range = $(".timeline input"), track = video.textTracks[0], caption = $(".caption", player);
const total = () => (Number.isFinite(video.duration) && video.duration) || Number(player.dataset.duration);

video.controls = false;
$(".panel").hidden = false;
$(".big-play").hidden = false;

// ---- time. `at` is where the viewer is, also before the film has loaded
let at = 0, waiting = null, dragging = false;
function seek(t, play) {
  at = Math.min(Math.max(0, t), total() - 0.05);
  if (video.readyState) video.currentTime = at; else { waiting = at; video.load(); }
  if (play) start();
  draw();
}
video.addEventListener("loadedmetadata", () => { if (waiting !== null) { video.currentTime = waiting; waiting = null; } draw(); });
let wanted = false;                                           // the viewer asked for the film to play
const start = () => { wanted = true; video.play().catch(() => {}); };             // a browser may refuse sound before a click; the big button stays up
const toggle = () => (video.paused ? start() : video.pause());

function draw() {
  const t = at, share = `${(t / total()) * 100}%`;
  $(".elapsed").style.width = share;
  $(".head").style.left = share;
  $(".clock b").textContent = clock(t);
  if (!dragging) range.value = t;
  range.setAttribute("aria-valuetext", `${clock(t)} of ${clock(Math.round(total()))}`);
  const n = Math.max(0, chapters.findLastIndex((c) => c.at <= t + 0.05)), k = Math.min(n, listed.length - 1);
  $(".c-next span").textContent = chapters[n].title;
  $$(".mark").forEach((m, i) => m.classList.toggle("now", i === k));
  $$(".chapters a").forEach((a, i) => (i === k ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
}
video.addEventListener("timeupdate", () => { if (waiting === null && !dragging) { at = video.currentTime; draw(); } });
video.addEventListener("seeked", () => { if (waiting === null) { at = video.currentTime; draw(); } });

// ---- where the viewer stopped, for "Resume at" in the library
const keep = () => { if (at > 1) saved.set(id, at > total() - 4 ? 0 : at); };
let kept = 0;
video.addEventListener("timeupdate", () => { if (Math.abs(at - kept) > 4) { kept = at; keep(); } });
video.addEventListener("pause", keep);
addEventListener("pagehide", () => { if (video.played.length) keep(); });
video.addEventListener("ended", () => saved.set(id, 0));

// ---- controls
let idle;
const wake = () => { player.classList.remove("idle"); clearTimeout(idle); idle = setTimeout(() => { if (!video.paused && $(".menu").hidden && !player.querySelector(":focus-visible")) player.classList.add("idle"); }, 2600); };
for (const e of ["pointermove", "pointerdown", "focusin", "keydown"]) player.addEventListener(e, wake);
for (const e of ["play", "pause", "ended"]) video.addEventListener(e, () => {
  player.classList.toggle("playing", !video.paused);
  $(".c-play").setAttribute("aria-label", video.paused ? "Play" : "Pause");
  $(".big-play").hidden = !video.paused;
  wake();
});
$(".big-play").addEventListener("click", start);
$(".c-play").addEventListener("click", toggle);
video.addEventListener("click", () => ($(".menu").hidden ? toggle() : menu(false)));
range.addEventListener("input", () => { dragging = true; seek(Number(range.value)); });
range.addEventListener("change", () => { dragging = false; });
$(".c-next").addEventListener("click", () => { const n = chapters.find((c) => c.at > at + 0.5); seek(n ? n.at : 0); });

const mute = () => { video.muted = !video.muted; if (!video.muted && !video.volume) video.volume = 1; };
$(".c-mute").addEventListener("click", mute);
$(".m-volume").addEventListener("input", (e) => { video.volume = Number(e.target.value); video.muted = !video.volume; });
video.addEventListener("volumechange", () => {
  const off = video.muted || !video.volume;
  player.classList.toggle("muted", off);
  $(".c-mute").setAttribute("aria-pressed", off);
  $(".m-volume").value = off ? 0 : video.volume;
});

const speeds = $$("[name=speed]");
const speed = (v) => { video.playbackRate = v; video.defaultPlaybackRate = v; };
speeds.forEach((r) => r.addEventListener("change", () => speed(Number(r.value))));
$(".c-speed").addEventListener("click", () => speed(Number(speeds[(speeds.findIndex((r) => Number(r.value) === video.playbackRate) + 1) % speeds.length].value)));
video.addEventListener("ratechange", () => {
  const b = $(".c-speed");
  b.textContent = `${video.playbackRate}×`;
  b.setAttribute("aria-label", `Playback speed: ${b.textContent}`);
  speeds.forEach((r) => { r.checked = Number(r.value) === video.playbackRate; });
});

// captions are drawn above the controls, so the two never cover each other
if (track) track.mode = "disabled";
let captions = false;
function setCaptions(on) {
  if (!track) return;
  captions = on;
  track.mode = on ? "hidden" : "disabled";
  $(".c-cc").classList.toggle("on", on);
  $(".c-cc").setAttribute("aria-pressed", on);
  $(".m-cc").checked = on;
  cue();
}
const cue = () => { const c = captions && track.activeCues?.[0]; caption.hidden = !c; caption.textContent = c ? c.text : ""; };
track?.addEventListener("cuechange", cue);
$(".c-cc")?.addEventListener("click", () => setCaptions(!captions));
$(".m-cc")?.addEventListener("change", (e) => setCaptions(e.target.checked));

function menu(open) { $(".menu").hidden = !open; $(".c-settings").setAttribute("aria-expanded", open); }
$(".c-settings").addEventListener("click", () => menu($(".menu").hidden));
document.addEventListener("click", (e) => { if (!e.target.closest(".menu, .c-settings, video")) menu(false); });

const full = () => document.fullscreenElement ? document.exitFullscreen() : player.requestFullscreen ? player.requestFullscreen() : video.webkitEnterFullscreen?.();
$(".c-full").addEventListener("click", full);
document.addEventListener("fullscreenchange", () => $(".c-full").setAttribute("aria-label", document.fullscreenElement ? "Leave full screen" : "Full screen"));

player.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.key === "Escape" && !$(".menu").hidden) { menu(false); $(".c-settings").focus(); return; }
  const field = e.target.closest("input"), button = e.target.closest("button, a");
  const act = { k: toggle, m: mute, c: () => setCaptions(!captions), f: full, " ": !field && !button && toggle, ArrowLeft: (!field || field === range) && (() => seek(at - 5)), ArrowRight: (!field || field === range) && (() => seek(at + 5)) }[e.key];
  if (act) { e.preventDefault(); act(); }
});

// One dropped request stops the film for good. So load it again after 1 second, and after 4 more, before saying that it can't be loaded.
// It goes on from the same place, and plays if the viewer pressed play meanwhile.
const waits = [1000, 4000], broken = () => video.error || video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE;
let retry = 0;
function failed() {
  if (retry) return;
  if (!waits.length) { $(".failed").hidden = false; $(".panel").hidden = true; $(".big-play").hidden = true; return; }
  retry = setTimeout(() => { retry = 0; if (!broken()) return; waiting = at; video.load(); if (wanted) start(); }, waits.shift());
}
video.addEventListener("pause", () => { if (!broken()) wanted = false; });      // a browser also pauses a film that fails; only the viewer's own pause counts
video.addEventListener("error", failed);
if (broken()) failed();

// ---- links into the film: chapters, the times beside each step, and ?t= in a shared address
document.addEventListener("click", (e) => {
  const a = e.target.closest("[data-seek]");
  if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  seek(Number(a.dataset.seek), true);
  if (!a.closest("#player, aside")) player.scrollIntoView({ block: "start" });
});
const asked = new URLSearchParams(location.search);
if (asked.has("resume")) seek(saved.get(id), true);
else if (Number(asked.get("t")) > 0) seek(Number(asked.get("t")));
else draw();
if (asked.has("resume")) history.replaceState(null, "", location.pathname);

$(".share").addEventListener("click", async () => {
  const url = location.origin + location.pathname;
  if (navigator.share && matchMedia("(pointer: coarse)").matches) { try { await navigator.share({ title: $("h1").textContent, url }); return; } catch (e) { if (e.name === "AbortError") return; } }
  copy(url, "Link copied");
});

// ---- the bar that follows the reader once the player is out of view
const bar = $(".reading"), steps = $$(".step"), jumps = $$(".reading li a");
new IntersectionObserver(([e]) => bar.classList.toggle("on", !e.isIntersecting && e.boundingClientRect.top < 0)).observe(player);
function reading() {
  const line = innerHeight * 0.25, n = Math.max(0, steps.findLastIndex((s) => s.getBoundingClientRect().top < line));
  jumps.forEach((a, i) => (i === n ? a.setAttribute("aria-current", "step") : a.removeAttribute("aria-current")));
}
addEventListener("scroll", reading, { passive: true });
addEventListener("resize", reading);
reading();

// ---- screenshots at full size
const zoom = $(".zoom");
$$(".enlarge").forEach((b) => b.addEventListener("click", () => {
  const img = $("img", zoom);
  img.src = b.dataset.zoom; img.width = b.dataset.w; img.height = b.dataset.h; img.alt = $("img", b.parentElement).alt;
  zoom.showModal();
}));
$(".zoom-close").addEventListener("click", () => zoom.close());
zoom.addEventListener("click", (e) => { if (e.target === zoom) zoom.close(); });
