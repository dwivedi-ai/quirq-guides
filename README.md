# Quirq Guides

The guides site, built from the owner's vanGogh design (`guidespage.vangogh`): a home page, a library and one page per guide. Plain HTML, CSS and JavaScript, with no dependencies. Needs Node 22 or newer.

    npm start        builds the site and serves it at http://127.0.0.1:4321/

## Where things are

| | |
|---|---|
| `guides/<id>/` | one guide: `guide.md` for its words, `film.json` for its chapters, its PDF, ZIP, agents and answer key, and `pictures/` |
| `guides/<id>/example/` | its working example, if it has one: `index.html` and `credits.txt`, served at `/examples/<id>/` |
| `media/<id>/` | its web film, poster and captions |
| `docs/what-a-guide-needs.md` | what each guide must arrive with, and how to write `guide.md`. `docs/example-guide` is filled in |
| `site.config.json` | the featured guide, topics, size limits, and the differences we accept in the first two guides |
| `src/site.css`, `src/*.js` | the look, search, player |
| `src/read-guide.mjs`, `src/check-guide.mjs` | read a guide's folder, and find what is missing or doesn't match |
| `src/icons.mjs` | icons taken from the design by `tools/export-design.mjs`, which also exports the coding agent's pictures and the four card pictures (three of them with their own words or numbers, in the copy it renders) |
| `tools/make-card.mjs` | draws a new guide's card pictures from its `card.html`, one guide or several (`<id>,<id>`), with the shapes and tints they share from `tools/card.css`. `tools/vector.mjs` reads the design's shapes for it and for `tools/export-design.mjs` |
| `build.mjs` | writes the site to `dist/` |
| `serve.mjs` | serves `dist/`, and the films of its guides at `/media/`. Working examples get strict rules of their own, so they can't reach the network or the site. Only those listed as `exampleDownloads` in `site.config.json` may save a file |

## Films

The site serves its own films, the way tube.quirq.dev does: a ready-made MP4 sent in byte ranges, so a jump to a chapter fetches only that part. Each guide has a folder in the media folder:

    <id>/<id>-1080p.mp4     H.264, AAC, index at the front (faststart)
    <id>/<id>-poster.jpg    1920x1080
    <id>/<id>.vtt           captions

- `MEDIA_DIR` (or `mediaDir` in `site.config.json`) is that folder. It is `media/` here, and the site's image carries it, so a fresh deployment needs no other step for its films.
- `MEDIA_URL` at build time (or `mediaUrl`) is the address, when the films are ever served from somewhere else.
- Films, posters and captions are cached for an hour, then checked again. Give the browser a moment after replacing one.

Git holds only these web-ready files (about 21 MB for four minutes). Masters stay out: `.gitignore` lets nothing else into `media/`. If the films ever outgrow the repo, serve them from another address and set `MEDIA_URL`.

Make the web film from a finished master, which stays as it is:

    ffmpeg -i master.mp4 -vf scale=1920:1080:flags=lanczos -c:v libx264 -preset medium -crf 24 -pix_fmt yuv420p -c:a copy -movflags +faststart media/<id>/<id>-1080p.mp4

`tools/captions.mjs` writes the captions from a film's narration and its timings.

The build prints how much the films and the Git history take, and warns before they reach the sizes planned in `site.config.json`. [`docs/where-the-videos-live.md`](docs/where-the-videos-live.md) says what to do then.

## Add a guide

No page needs code of its own. A guide is a folder, and the build makes its page, its place in the library and search, and its downloads.

1. `node check.mjs <delivered folder>` lists everything that is missing or doesn't match, including an older copy of a film that has since been corrected (`deliveries` in `site.config.json` says where the originals are). `--words` checks `guide.md` alone, before filming, and `--no-film` everything but the film and its screenshots.
2. `node tools/take-in.mjs <delivered folder>` copies it into `guides/` and `media/` as a draft, once that check passes. With `--no-film` it takes in the rest while the film is being made. Run it again after a correction: it keeps what the site added, and says which pictures were cut from an older screenshot.
3. Make its pictures. Write what to cut in `guides/<id>/pictures/crops.json`, then `node tools/make-pictures.mjs <id> <delivered folder>/screens <ffmpeg>` makes the step pictures. Draw the card and its small version in `guides/<id>/pictures/card.html` (copy the citation map's; `tools/card.css` has the shared sheets, panels and tints), then `node tools/make-card.mjs <id>[,<id>…] <guidespage.vangogh> <playwright-core folder> <ffmpeg>` makes both, with the lines from the owner's design behind them. Names and sizes are in `site.config.json`. Write `card picture:` in its `guide.md`.
4. `node build.mjs --drafts` builds the site with it into `work/drafts`. See it with `SITE_DIR=work/drafts node serve.mjs 4322`.
5. Write `status: ready` and `published: <date>` in its `guide.md`, and build.

A **draft** is never on the site, and its film can't be opened. A guide marked **ready** with anything missing stops the build. Only the first four guides may say **coming soon**, and none does now.

From nine guides on, the home page lists every guide by topic and the library gets its topics (`manyFrom` in `site.config.json`).

## Test

    node tools/test.mjs      builds 24 test guides in work/, then checks the pages, the refusals, deliveries and the server
    node tools/try-24.mjs    builds only those 24, to look at. Add --films to try the player with real films

## Deploying

The site runs on XO Launchpad at the address in `deploy.json`. **A push of `main` to the `launchpad` remote goes live**, so get the owner's approval first. The `Dockerfile` serves on port 8080, with health at `/health`, no environment variables and no disk. The films are part of the image.

## Fonts

Geist, Geist Mono and Libre Caslon Text, all under the SIL Open Font License, served from `src/fonts`.
Their licences and copyright lines are beside them, in `OFL-Geist.txt` (Geist and Geist Mono) and `OFL-Libre-Caslon-Text.txt`.
