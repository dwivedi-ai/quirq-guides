# Quirq Guides

The guides site, built from the owner's vanGogh design (`guidespage.vangogh`): a home page, a library and one page per guide. Plain HTML, CSS and JavaScript, with no dependencies. Needs Node 22 or newer.

    npm start        builds the site and serves it at http://127.0.0.1:4321/

## Where things are

| | |
|---|---|
| `src/guides.mjs` | every guide: text, chapters, steps, files |
| `src/site.css`, `src/*.js` | the look, search, player |
| `src/art`, `src/icons.mjs` | pictures and icons taken from the design by `tools/export-design.mjs` |
| `src/downloads` | each guide's PDF, starter ZIP and text files. The coding agent's come from `guide-pdf/v3`, the software factory's from `guide-pdf/v2` |
| `src/kit` | the software factory's agent files, the same as in its ZIP, for the copy buttons |
| `build.mjs` | writes the site to `dist/` |
| `serve.mjs` | serves `dist/`, and the films at `/media/` |
| `media/` | the web-ready films, posters and captions |

## Films

The site serves its own films, the way tube.quirq.dev does: a ready-made MP4 sent in byte ranges, so a jump to a chapter fetches only that part. Each guide has a folder in the media folder:

    <id>/<id>-1080p.mp4     H.264, AAC, index at the front (faststart)
    <id>/<id>-poster.jpg    1920x1080
    <id>/<id>.vtt           captions, optional

- `MEDIA_DIR` (or `mediaDir` in `site.config.json`) is that folder. It is `media/` here, and the site's image carries it, so a fresh deployment needs no other step for its films.
- `MEDIA_URL` at build time (or `mediaUrl`) is the address, when the films are ever served from somewhere else.
- Films, posters and captions are cached for an hour, then checked again. Give the browser a moment after replacing one.

Git holds only these web-ready files (about 21 MB for four minutes). Masters stay out: `.gitignore` lets nothing else into `media/`. If the films ever outgrow the repo, serve them from another address and set `MEDIA_URL`.

Make the web film from a finished master, which stays as it is:

    ffmpeg -i master.mp4 -vf scale=1920:1080:flags=lanczos -c:v libx264 -preset medium -crf 24 -pix_fmt yuv420p -c:a copy -movflags +faststart media/<id>/<id>-1080p.mp4

`tools/captions.mjs` writes the captions from a film's narration and its timings. The software factory's film is in `media/` too, with its chapter times in `src/guides.mjs`; its page text comes from the filmed run and from the starter kit.

## Add a guide

A guide without `ready: true` is listed as "Coming soon", with nothing to click. When its film is done: put the files in the media folder, put its PDF and ZIP in `src/downloads`, fill in `duration`, `chapters`, `steps`, `check` and `agents` (each agent as a text file) in `src/guides.mjs` as the coding agent does, set `ready: true` (and `captions: true` if there is a `.vtt`), and build.

## Deploying

Nothing has been deployed. The `Dockerfile` and `deploy.json` are ready for XO Launchpad: port 8080, health at `/health`, no environment variables and no disk. The films are part of the image, and the build stops if a guide marked ready has no film, poster or captions.

## Fonts

Geist, Geist Mono and Libre Caslon Text, all under the SIL Open Font License, served from `src/fonts`.
