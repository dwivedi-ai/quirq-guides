# Where the videos should live

Recommendation, 28 December 2026. Nothing has been uploaded or set up.

**Keep them in the project's Git repo and in the site's image, as now, and add each film once, when its guide is ready to release. Move them to a separate video host only if `media/` passes 700 MB or `.git` passes 1 GB.** qtube is the first one to ask about. The move is one setting in `site.config.json`, plus a small change to how film addresses are written if the new host names its files differently.

## How big it gets

The two live films are 21 MB for 4:06 and 37.6 MB for 5:14, so 5 to 7 MB a minute.

| | All 20 new films | With the two live films |
|---|---|---|
| About 2 minutes each, as the first S01 and S14 drafts plan | 200 to 290 MB | about 260 to 350 MB |
| About 5 minutes each | 510 to 720 MB | about 570 to 780 MB |

The research lab and newsroom films would add 20 to 40 MB each. Replacing a film adds its full size to Git's history again, for good.

## The limits

| Where | Limit | Are we within it? |
|---|---|---|
| GitHub, one file | Warning above 50 MB, refused above 100 MB | Yes. The build refuses a film above 50 MB |
| GitHub, one push | Refused above 2 GB | Yes |
| GitHub, whole repo | Ideally under 1 GB, under 5 GB "strongly recommended". Neither is enforced | Yes, unless films are long and replaced often |
| GitHub's build machine | 14 GB disk, and this workflow stops after 30 minutes | Yes. The last release took 44 seconds with 62 MB; its image took about 11 seconds to pack and send |
| Launchpad's image store | No limit is documented here | Unknown. Each release sends its own image, so old ones may add up |
| Launchpad's disk | 1 to 20 GB, can only grow | See below |

Sources: GitHub Docs on [repository limits](https://docs.github.com/en/repositories/creating-and-managing-repositories/repository-limits), [large files](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github), [Git LFS](https://docs.github.com/en/billing/concepts/product-billing/git-lfs) and [build machines](https://docs.github.com/en/actions/reference/runners/github-hosted-runners); this project's own release logs; XO's Launchpad notes.

## The choices

| | For | Against |
|---|---|---|
| **Git and the image** (recommended) | Works today. A page and its film go live together and go back together. No account, password or cost to add | Every thread's copy of the project carries every film (this machine has 24 GB free). History only grows |
| **The 2 GB disk at `/data`** | Films stay out of Git | XO documents no way to put files on it. The site would need its own password-protected upload, and films could get out of step with pages |
| **Another video host** | No size worry. Films can be sent from near the viewer | Needs an account or an agreement from the owner, and someone to upload each film |
| **qtube** (tube.quirq.dev), one such host | Already holds the project-films videos. Checked today with one film: it sends byte ranges, and lets other sites play its films and load its captions, which is all our player needs | Someone who runs qtube has to add each film, and a guide's film might also be listed there. It names files differently from us |
| **Git LFS** | Keeps the main history small | 10 GB of downloads a month on GitHub's free and Pro plans, and every build would count. Launchpad's workflow doesn't fetch LFS files and says it overwrites edits |

## Rules that keep the first choice working

1. A film goes into Git only when its guide is finished and checked. Drafts stay in Marketing's or Scorsese's folder.
2. Up to 50 MB a film.
3. Check chapters, captions and wording before adding it, so it isn't added twice.
4. Look at the totals after each batch: `du -sh media .git`.

## If we outgrow it

Put `media/` on the new host with the same folders, set `mediaUrl` in `site.config.json` to its address, and release. The host must send byte ranges and allow this site to load captions. Old films stay in Git's history, which is harmless.
