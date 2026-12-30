# What each guide must arrive with

For the 20 new guides, S01 to S20. One folder per guide, laid out exactly like this. The site's build checks it and refuses a guide with anything missing or different.

Everything a reader could see in two places is typed once here and reused: step names, messages, file names and chapter times.

A filled-in example is in [`docs/example-guide/guide.md`](example-guide/guide.md), made from the live software factory guide. Check your own at any point, from this project's folder:

    node check.mjs /home/coder/marketing/series20/S01/guide --words    guide.md alone, before filming
    node check.mjs /home/coder/marketing/series20/S01/guide --no-film  everything but the film and its screenshots
    node check.mjs /home/coder/marketing/series20/S01/guide            the whole folder

It lists each problem with its line and changes nothing.

## The folder

Put it at `/home/coder/marketing/series20/S01/guide/` (S14 and so on for the others). `<id>` is the guide's address name from the table at the end, for example `graph-to-spreadsheet`.

| File | What it is | Made by |
|---|---|---|
| `guide.md` | All the page's words | Gemini writer |
| `<id>.pdf` | The PDF guide | Marketing |
| `<id>-starter.zip` | Everything the reader needs to follow along | Marketing |
| `<id>-answer-key.<csv, pdf…>` | Only if the guide holds an answer back | Marketing |
| `agents/<name>.txt` | Only if the reader makes a saved agent, one file each | Marketing |
| `screens/step-1.png`, `step-2.png` … `check.png` | One uncropped screenshot per step, and one of the final check | Marketing |
| `film/<id>-1080p.mp4` | The finished film, web version | Scorsese |
| `film/<id>-poster.jpg` | One frame of the film | Scorsese |
| `film/<id>.vtt` | English captions | Scorsese |
| `film.json` | Chapter times, and the messages as sent on screen | Scorsese |

Scorsese delivers to `/home/coder/Quirq-videos/series20/S01/`, and Marketing copies `screens/`, `film/` and `film.json` from there into this folder. The 4K master stays with Scorsese.

**A corrected delivery** is a new folder there with the same file names, such as `S01/corrected-2/`. The highest number is the current one.

- It holds the complete set: the film, poster, captions, `film.json` and every screenshot, changed or not.
- Marketing copies the whole set again, over the old one.
- The full check compares each of those files with the highest-numbered delivery. It refuses an older copy, a mix of two deliveries, or a delivery with a file missing, and says which file to copy from where.

Guides makes the rest: the card pictures, the step pictures (cropped and marked from your screenshots), and a text file of all the messages, which the site writes from `guide.md`.

**The working example** is in `/home/coder/marketing/series20/S01/example/`, beside the guide's folder: one self-contained HTML page and `credits.txt`, which says who made what it shows. The site serves it itself at `/examples/<id>/`, once its guide is ready, so nothing has to be deployed for it. The full check reads both files. Anything else in that folder stays there. A download button in it works only for the guides listed as `exampleDownloads` in `site.config.json` (S01 and S12), so tell us if another one needs it.

The browser gives the page nothing but what is inside its file. It can use its own buttons, open a file from the reader's computer, and link to other sites in the same tab. It can't load anything, save anything in the browser, copy with a button, start a download or open a new tab, and the check refuses a page that tries. If a guide tells the reader to do one of the last three, tell Guides.

## guide.md

```
---
number: S01
topic: Data
title: 
card: 
row: 
promise 1: 
promise 2: 
search: 
simulated: The chat in the film is an example we wrote.
example: 
answer key: 
agents: 
---

## First step’s name

What to do, in short paragraphs. **Bold** for buttons and places in Cowork, `code` for file names and commands.

> The message to send, exactly as sent in the film.
> It can run over several lines.

Result: What the reader should now see.
Picture: What the screenshot shows, and what to notice in it.

## Second step’s name

…

## Check the result yourself

How to check it.

[answer key]

- What must be true
- What else must be true

Picture: What the last screenshot shows.

## Sources

- What it is | Who made it | https://link | Licence or permission
```

| Field | Rule |
|---|---|
| `title` | Up to 44 characters |
| `card` | One or two sentences for the home page, up to 115 characters |
| `row` | One sentence for the library, up to 75 characters |
| `promise 1`, `promise 2` | The two lines under the title, each a field of its own on its own line. One or two sentences each, up to 115 characters |
| `search` | Other words a student might type to find this guide |
| `simulated` | What is simulated, in a sentence or two. The page shows it beside the film. Unless the film shows a real run (S02, S05, S13, S14, S15 and S16 do, listed as `recordedRuns` in `site.config.json`), it must say that the chat is an example we wrote. With a real run and nothing else simulated, `no` |
| `made up` | A sentence saying what is invented, such as the student, the past papers or the course catalogue. Leave the line out if nothing is |
| `limit` | A sentence saying what couldn't be done in Cowork and what we did instead. Leave the line out if there is nothing |
| `example` | Leave it empty. The site fills in `/examples/<id>/` when the guide has a working example, and shows no button and no gap when it hasn't. An https link works too |
| `answer key` | The answer file's name, if there is one |
| `agents` | The agent files' names, separated by commas, if there are any |

- **`made up`** is required for S04 and S17, whose past papers and course catalogue are invented, and **`limit`** for S06, because Cowork can't open video. The page shows both beside the film, next to `simulated`. Any other guide with invented people or data should say so in `made up` too.
- **Steps:** 3 to 6, then **Check the result yourself**, which is always the last section and has that name. A step name is up to 24 characters.
- **Messages:** every line starting with `>` becomes a box with a copy button. Put nothing else in one.
- **`[agents]`** on a line of its own shows the copy buttons for the agents' instructions.
- **`[example]`** on a line of its own puts the working example's button in that step too. It shows nothing until the link exists, so the sentences around it mustn't depend on it: no “click the button below”.
- **Files to open:** a step may name its own PDF, ZIP and answer key, and any file inside its ZIP. Before the ZIP exists, `--words` lists what it will have to contain.
- **Files made during the run:** a step may also name a ZIP or PDF that the reader's agents make, if it is listed for that guide under `madeInTheRun` in `site.config.json`. Only S05 has one, `submission.zip`. It is never a download and never in the starter ZIP. Ask Guides to add another.
- **Notes to fill in**, like `[FROM SAVED RUN: …]`, are fine in a draft. The full check refuses a guide that still has one.
- **`[answer key]`** on a line of its own goes where the reader should open it. The page keeps it closed until they choose to. It appears nowhere else.
- **Each field is one line**, however long its text is. The build refuses a guide where a promise line is missing, repeated, or joined to the other.

## Credits and private names

| | Published work | Someone who gave private permission | Real people in sample data |
|---|---|---|---|
| Who | Authors, agencies, publishers | A student in a video, someone who lent marked work | Names in a chat export, transcript or spreadsheet |
| Named on the page? | Yes, always | Never | Never |
| Where | One line each under `## Sources`, in the PDF's credits, and in `SOURCES.txt` in the ZIP | Only in `/home/coder/marketing/series20/S01/permissions/` | Nowhere. Replace every name with a made-up one before the file enters this folder |

One line under `## Sources` for every dataset, paper, picture, piece of footage or person's work used in the film, PDF, ZIP or working example:

```
- Quantifying the Impact of Land Cover Composition on Intra-Urban Air Temperature Variations at a Mid-Latitude City | Yan H, Fan S, Guo C, Hu J, Dong L (2014), PLOS ONE | https://doi.org/10.1371/journal.pone.0102124 | CC BY 4.0
- Photos of the lab bench | Private contributor | Used with permission
- Sample transcripts, with made-up names, and the agents' instructions | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
```

- The third part is a link, `Used with permission` or `Made for this guide`. A link needs a licence after it.
- The fourth part says what a reader may do with it, and the page shows it whether or not the source has a link. For Quirq's own sample files, answer key and agents' instructions, write exactly `Made by Quirq. Free to use, change and share.` It goes fourth, after `Made for this guide`, never in its place.
- For `Used with permission` the second part is always `Private contributor`. The build refuses anything else there.
- `permissions/` sits beside `guide/`, never inside it. Keep it out of Git in every project: if the folder above it is ever put in a repo, `permissions/` goes in that repo's `.gitignore` first. It holds the signed permissions and `private-names.txt`, one name to a line. That list should have every private contributor and every real name removed from sample data, in each spelling used.
- The check looks for those names in `guide.md`, `film.json`, the captions, the PDF, the agents' files, the answer key and everything in the ZIP that it can read as text, including spreadsheets. It says which file and which line of the list, and never repeats the name. It can't read pictures or the film, so someone has to look at those.
- Guides copies only the files `guide.md` names. It never copies `permissions/`, so those names don't reach Git, the page or the image.

## film.json

```
{
  "duration": 118.4,
  "chapters": [
    { "at": 12.35, "title": "First step’s name" },
    { "at": 101.2, "title": "Check the result yourself" }
  ],
  "messages": [
    "Each message sent on screen, exactly, in order."
  ]
}
```

- One chapter for every step in `guide.md`, in the same order with the same names, and the check last.
- `at` is in seconds, to two decimals: the first frame where the chapter's title card fills the screen. Take it from the finished film, after the last edit.

## The film

| | |
|---|---|
| Video | 1920×1080, H.264, yuv420p, up to 60 frames a second |
| Sound | AAC, 48 kHz, stereo |
| File | Up to 50 MB, with its index at the front (`-movflags +faststart`). The two live films are 5 to 7 MB a minute |
| Poster | 1920×1080 JPG, up to 400 KB, with no play button drawn on it |
| Captions | WebVTT, one or two lines of up to 44 characters, matching what is said, numbers as digits, ending before the film does |

Web version from a master, as the live films were made:

    ffmpeg -i master.mp4 -vf scale=1920:1080:flags=lanczos -c:v libx264 -preset medium -crf 24 -pix_fmt yuv420p -c:a copy -movflags +faststart <id>-1080p.mp4

Keep the master where it is. It doesn't go to the site.

## The PDF

- Real text, not pictures of text, so the build can read it. Up to 5 MB.
- Every step name from `guide.md`, spelled the same.
- Every message, word for word, in full.
- The starter ZIP's exact name.
- If it prints chapter times, they match `film.json`.

## The starter ZIP

- Opens to exactly the files the steps name, with nothing else needed. Up to 20 MB.
- File names use letters, digits, dots, hyphens and underscores, with no spaces.
- A `SOURCES.txt` with the same credits as `guide.md`, if any source has a link.
- No answer key under any name, no `.git`, `node_modules`, `.env`, `.DS_Store` or keys.
- Every file in it may be shared under the licence given in Sources.

## The screenshots

- PNG, from the verified run, uncropped, 3200×1800: the 1600×900 recording window at double size. The check refuses any other size.
- No email addresses, tokens, real people's names or private projects in view.
- The same numbers and names as the film.

## What the build compares

| | Page | Film | PDF | ZIP |
|---|---|---|---|---|
| Step names and their order | ✓ | ✓ | ✓ | |
| Messages, character for character | ✓ | ✓ | ✓ | |
| Chapter times | from the film | ✓ | if printed | |
| File names | ✓ | | ✓ | ✓ |
| Answer key kept out | ✓ | | | ✓ |

It also compares the film, poster, captions, `film.json` and screenshots with Scorsese's current delivery, byte for byte.

Line breaks and curly or straight quotes don't count as differences. Everything else does.

Type quotes and apostrophes either way. The page shows curly ones in its own words, and leaves messages, code and file names exactly as typed.

A message in the film that the reader shouldn't send, such as one that only sets up the recording, is the one exception. Write it in `film.json` as `{ "text": "…", "not for the reader": "why" }`.

## The 20 guides

| Number | `<id>` | `topic` |
|---|---|---|
| S00 | `software-factory` | Code (the filled-in example, not a new guide) |
| S01 | `graph-to-spreadsheet` | Data |
| S02 | `reproduce-a-paper` | Research |
| S03 | `recurring-mistakes` | Study |
| S04 | `past-paper-explorer` | Study |
| S05 | `submission-checker` | Code |
| S06 | `bounce-physics` | Data |
| S07 | `csv-dashboard` | Data |
| S08 | `notebook-to-web-app` | Code |
| S09 | `paper-tracker` | Research |
| S10 | `resume-builder` | Jobs and college |
| S11 | `diagram-to-simulation` | Study |
| S12 | `scholarship-desk` | Jobs and college |
| S13 | `agent-gym` | Code |
| S14 | `citation-map` | Research |
| S15 | `viva-examiner` | Study |
| S16 | `placement-job-board` | Jobs and college |
| S17 | `degree-planner` | Jobs and college |
| S18 | `survey-cleaner` | Data |
| S19 | `coding-practice-judge` | Code |
| S20 | `evidence-board` | Research |

The `<id>` is the page's address and the start of its file names, so it can't change after release.
