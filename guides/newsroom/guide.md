---
status: ready
published: 2026-12-29
topic: Research
title: Build an AI newsroom
card: Build four agents that collect, check and write open AI model news into a local page for your approval.
row: Four agents draft a sourced Open Model News page for you to approve.
promise 1: Every fact in the stories has a source button showing the saved sentence behind it.
promise 2: These steps don't publish the news page. You check the draft, see what was left out, and approve it yourself.
search: newsroom, fact-check, open AI models, sources, Open Model News, daily digest, scheduled agents
card picture: A front page of Open Model News, with its lead story linked to the line in its source.
simulated: The film replays one real run with the waiting sped up. We answered the approval card ourselves in the demo.
limit: We made one edition with Run now and turned the automation off afterwards. We haven't seen a 7:00 run or a second edition.
agents: reporter.txt, fact-checker.txt, editor.txt, publisher.txt
messages: newsroom-messages.txt
starter: newsroom-starter.zip
---

## Build the team

You will make four saved agents that draft a local page called Open Model News. First create a project named AI newsroom with the description "A small newsroom about new open AI models. Every fact links to its source."

Each agent starts from the branch before it, so the project needs Git set up first. After that, each new thread works on its own branch. Replace YOUR NAME and YOUR EMAIL below with your own before sending. Both go into every commit, so anyone who gets the project can read them. Use an email you don't mind sharing. Send this in the project chat:

> Set up Git in this project with a branch called main, and make a first commit with the files here. Use the name YOUR NAME and the email YOUR EMAIL, and save both for this project only.

In our test, Cowork made a first commit on `main` and pushed nothing anywhere. A **Needs you** card then warns that files allowing agents or Git to run code have changed. That looks alarming, but it's expected here and there's nothing to approve. Choose **Decide**, then **Seen**. To check, press **+** in the right-hand panel, choose **Shell**, then run `git log -1 --oneline main`. It prints one line: a short code first, then a title the agent wrote. An error means there's no commit yet. The film skips straight from creating the project to creating the agents, so we tested this Git setup separately.

In **Automations → Agents**, choose **Create agent** once for each of the four. Use `reporter.txt`, `fact-checker.txt`, `editor.txt` and `publisher.txt` from `newsroom-starter.zip`. Copy **Name** and **What it's for** into the matching fields. For **Instructions**, copy only the text between the "Instructions" and "Settings" headings, without the headings. The "Settings" part lists **Thinking**, **May** and **Kept for**.

Leave **Runs on** and **Model** on **Default**. Set **Thinking** to **high** for the fact-checker and **medium** for the other three. If the form has no **Thinking**, reload the browser page and open the form again. Set **May** to **Read, change files and run commands**. For **Kept for**, choose your project's name followed by "only" (ours read **ai-newsroom only**). Then click **Save**. Finish and save one agent before starting the next. Fields that haven't been saved can be cleared, so check that every field is filled in before you click **Save**. If a field goes empty while you fill in the form, paste it again before you save.

The ZIP also holds `SOURCES.txt`, which is only a copy for you. No agent reads it, so changing it changes nothing. To change the sites, edit the reporter's **Instructions**. Editing `reporter.txt` or `publisher.txt` doesn't change a saved agent. To change the subject, edit the reporter's **Instructions** in Cowork, and for the page name, edit the publisher's **Instructions** in Cowork. We have only run this on open AI models.

[agents]

Result: Four saved agents appear in **Agents**.
Picture: The four saved agents.

## Set the time

In **Automations**, choose the **Automations** tab beside **Agents**, then **Create automation**. The form reads like a sentence. Check that it says **Every day** and names your project. Change **09:00** to **07:00** and **Claude Code** to **Reporter**. Paste this line from `newsroom-messages.txt` into the large text box:

> collect today's claims. When they're ready, ask the coordinator to pass your branch to the Fact-checker, then the Editor, then the Publisher, each in its own thread and each starting from the branch before it. The edition is named after today's date.

Click **Create** inside the filled form, then **Run now**. We made one edition with **Run now** and turned the automation off afterwards. We haven't seen a 7:00 run or a second edition. To stop the daily runs, open the automation's **…** menu and choose **Pause**. The film doesn't show that.

Result: The automation is saved and its first run has started.
Picture: The automation with its schedule and **Run now**.

## Watch it work

Each agent works in its own thread. The film replays one real run with the waiting sped up, and your numbers will differ. Our reporter took about 2½ minutes and collected 74 claims on 7 models in `claims.md`.

The fact-checker didn't collect those claims. It opened all 30 pages itself, saved them in `pages/`, and wrote `checks.md`. It confirmed 70 and left out 4. One said Tencent's model is significantly stronger than Hy4 flash at editing slides, documents and spreadsheets. Tencent uses "editing" only for slides, so it failed. Nobody reworded it to pass.

The editor wrote 4 stories in `stories.md` from 33 confirmed claims. GLM-5.4 and Hy4.1 flash stayed out because neither had a confirmed date when people could download the model.

Result: You have `claims.md`, `checks.md`, `pages/` and `stories.md`.
Picture: The fact-checker's report.

## Read it, then decide

When the publisher asks for approval, however long that takes, open **Threads** and select the publisher's thread under **Needs you**. Click the attached `index.html` to view Open Model News in **Preview**. In our run, about 10 minutes passed from **Run now** until the publisher asked for approval. The top bar reads "Draft. Waiting for approval." Read the stories, **Left out** and **Corrections**. Do the check in **Check the result yourself** below, then come back to the approval card inside that thread, below the attached page. If everything checks out, choose **Approve**. If it doesn't, choose **Send back**.

The approval card can hold a real question inside **Details**, which starts closed below the card's summary and above **Approve** and **Send back**. Open **Details** before deciding. Our page said Mistral 5 Nano has the same licence terms as Mistral 5 Flash. Nano's own licence page doesn't mention Flash. The fact-checker compared the two licence texts and found them identical. Inside **Details**, the card asked whether we accept that or want the sentence limited to Flash. We chose **Approve** ourselves in the demo. **Send back** takes a note, which we didn't use. In our run, **Approve** changed the bar to "Approved" and put nothing online.

Result: The edition is marked **Approved** or sent back for changes.
Picture: The approval card.

## Check the result yourself

Starting from the page open in the publisher's thread, click a source button to open its source card. To check the saved copy, click your project's name above the open file to get to **Files**, then type part of the saved page's address into **Find a file**. Saved pages sit in the `pages` folder next to `index.html`, inside `editions` under that edition's date. File names come from the page's address. In our run, we searched `news261214` and opened `api-docs.deepseek.com-news-news261214.txt` for DeepSeek's release date. Your run will have its own date and file names. Links to other sites don't open from **Preview**, so copy the address into a browser tab to see where it came from. Keep `newsroom.pdf` beside Cowork while you check.

- The sentence on the source card matches the saved page in `pages/` word for word.
- Each saved sentence supports the fact beside it, with nothing added.
- Every **Left out** item gives a reason, and upload dates on their own aren't treated as release dates.
- **Corrections** lists any fix, or says **None so far**.

Picture: The saved DeepSeek page in **Files** with its release line highlighted.

## Sources

- Newsroom starter files and messages | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
- DeepSeek-V4.1-Flash-1214 release | DeepSeek | https://api-docs.deepseek.com/news/news261214/ | Reference only. No reuse licence verified.
- Hy4.1 flash model card | Tencent on Hugging Face | https://huggingface.co/tencent/Hy4.1-flash | Reference only. No reuse licence verified.
- GLM-5.4 upload history | Z.ai on Hugging Face | https://huggingface.co/zai-org/GLM-5.4/commits/main | Reference only. No reuse licence verified.
- GLM-5.4 hosting announcement | Mistral AI | https://mistral.ai/news/glm-5-4/ | Reference only. No reuse licence verified.
- Mistral 5 Flash and Nano | Mistral AI | https://mistral.ai/news/mistral-5/ | Reference only. No reuse licence verified.
- INTELLECT-4 | Prime Intellect | https://www.primeintellect.ai/blog/intellect-4 | Reference only. No reuse licence verified.
- Muse Glimmer 1.5 release history | Meta on Hugging Face | https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/commits/main | Reference only. No reuse licence verified.
- Muse Glimmer 1.5 availability | Artificial Analysis | https://artificialanalysis.ai/articles/meta-muse-glimmer-1-5 | Reference only. No reuse licence verified.
- Open-source news | ThursdAI | https://thursdai.news/topics/open-source | Reference only. No reuse licence verified.
