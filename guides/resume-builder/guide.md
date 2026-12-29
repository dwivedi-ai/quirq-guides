---
number: S10
topic: Jobs and college
title: Honest résumé lines from project files
card: Turn project files into honest résumé lines matched to a job opening, with exact source quotes and clear gaps.
row: Match project files to a job opening with sourced résumé lines.
promise 1: Get résumé lines matched to a real job opening, each tied to a file and an exact quote.
promise 2: Keep an offline page to inspect each line, see missing requirements, and refine wording before saving.
search: resume builder job opening evidence quote source tasks requirements USAJOBS student trainee builder checker
simulated: The chat in the film is an example we wrote, while the app and its results are real. Your own agents will word things differently.
made up: Rhea Tolland, her college, her team, and their project are invented, while the job opening is real.
example: /examples/resume-builder/
answer key: resume-builder-answer-key.csv
agents: builder.txt, checker.txt
status: ready
published: 2026-12-29
card picture: A task from a job opening, “Calibrate scientific instruments and look after them”, beside the rows of meter-calibration.csv that back it up.
---

## Save the two agents

You’ll match a real job opening against project files, build honest résumé lines backed by exact quotes, and review them on an interactive page. The opening was read on 28 December 2026 and is real, while Rhea Tolland, her college, her team, and their project are invented. Its closing date is 1 June 2027, so it may be gone when you read this guide.

First create a project in Cowork and name it, for example **Résumé builder**. The agent form can only list a project that already exists. Unzip `resume-builder-starter.zip`.

In **Automations → Agents**, choose **Create agent** for each of the two agents: builder and checker. Their files are `agents/builder.txt` and `agents/checker.txt` in `resume-builder-starter.zip`. Copy **Name**, **What it’s for** and **Instructions** from each file into the matching fields. If a field goes empty while you fill in the form, paste it again before you save.

[agents]

For each agent, set **Thinking** to **high**. If the form has no **Thinking**, reload the browser page and open the form again. Change **May** from **Only read the project** to **Read, change files and run commands**, and change **Kept for** from **Every project** to the project by its name. Leave **Runs on** and **Model** at **Default**, then save.

Leave `resume-builder-answer-key.csv` outside your Cowork project, and open it only outside Cowork after your finished lines are saved. Do not attach it to the project at any point, because Cowork stores an attached file in the project straight away.

Result: Both **builder** and **checker** appear under **Automations → Agents**. Each has **Thinking** set to **high**, **May** set to **Read, change files and run commands**, **Kept for** set to your project’s name, and **Runs on** and **Model** at **Default**.
Picture: The **checker** agent form filled in, with **Thinking** at **high**, **May** at **Read, change files and run commands**, and **Kept for** at the project’s folder name and “only”.

## Ask for résumé lines

Attach these eight files from the unzipped folder in the project chat: `opening.md`, `student-record.md`, `transcript.csv`, `team-summary.md`, `readings.csv`, `meter-calibration.csv`, `corrections.csv`, and `report-credits.csv`. If you use your own opening and project files instead, attach those and name your opening file in the message. Send this message with them.

> Save all attached files in the project under their own names, without changing them. Have the builder match opening.md tasks and requirements to the other files, ask with choices about anything they don't settle before writing lines, then write them and build resume-builder.html. Have the checker start only after the builder finishes, open every source, and check lines and page code. If it finds problems in the lines or page, have the builder fix them and the checker check again. Once the checker is satisfied, give me the page to try. Leave each agent's model and thinking as I set them.

The builder reads the files and stops to ask before writing any lines when the files do not settle what a person did on their own.

Result: All eight files are saved unchanged. Before writing any résumé line, the builder stops to ask one or two questions, each with a few choices, about team work the files do not settle.
Picture: The project chat showing the first message, its eight attached files, and Cowork’s reply that all eight are saved.

## Answer the question

When the builder asks, a small card marked **Needs you** appears in the project chat with the question, **Open**, and **Decide**. Answer a card with a question straight away because the builder waits for it, and click **Decide** to open the choices and **Reply in words** in a panel on the right. If the project chat’s own agent asks instead, the question sits above the message box with its choices and **Reply in words** right there, and no **Decide**.

One click on a choice sends it straight away, **Undo** shows only briefly, and the chat then says “Answered · ” followed by the choice. Do not click a choice first if you want to type an answer.

With the sample files, the files do not show who did one piece of work, so you cannot work it out from them, and Cowork writes its own question and choices each time. Choose **Reply in words** to open the “Type your answer” box, which has **Send** and **Cancel**, type your reply, and press **Send**. Leave the **Done** button on the question card alone. It is separate from the **Done** heading in the thread list. For the question about who did that one piece of work, type Rhea’s answer: "Owen built the dashboard page. I prepared the spreadsheet it reads from." For any other question that comes, send these exact words in the same way: "I don't have anything to add beyond what is in the files, so please treat that as not shown." Answer one question, then the next if there is one.

With your own files, click a choice only if its title says exactly what you did, because only that title is saved. Otherwise choose **Reply in words**, where a few words are enough, and press **Send**. Answer truthfully about what you did and do not copy Rhea’s replies.

The builder saves a typed answer word for word in `answers.md` and saves only the title for a clicked choice, then writes the matching résumé lines and missing items in `resume-lines.json` and builds `resume-builder.html`. The checker opens every source file afresh, compares every quote, checks that no line claims more than its source shows, and checks the page code. If the checker finds problems, the builder fixes them and the checker checks again. Neither agent opens the page in a browser.

Only the first line of an agent’s report and your own messages are certain to show in the project chat. To read the full report, open the **Threads** tab, open the thread with the builder’s report on the résumé page, and read its latest report there, including any counts, lists, and the short list at the end of what to look at in **Preview**.

If an agent wrote more than one report, the latest one may be further down in the same thread or in a new thread.

**Threads** is the first tab in the panel on the right, and at **Full size** all the tabs show. Beside the chat it can be out of sight, and then the **Threads** button at the top of the project chat, with a speech bubble on it, opens the same list. If a thread is already open there, the **Back to Threads** arrow beside its name goes back to the list.

Cowork writes a job title for each thread instead of the agent’s name, so find a thread by the job its title names. A finished thread is usually under **Done**, a heading in the list that can be folded, so open **Done** if it is folded. If it is not there, look under **Needs you**.

Result: One question asks who did what on the team’s dashboard page. A second may ask about something else, such as who worked out the averages. `answers.md` holds the typed answers word for word. With our files, `resume-lines.json` holds six lines covering all 15 items (3 covered, 7 partly covered, and 5 with no evidence), with every quote matching its source file word for word. `resume-builder.html` is one file of about 25 KB that loads nothing from outside, built without the builder opening it in a browser.
Picture: Rhea’s typed answer in the project chat and the builder’s first report in its thread.

## Review and save lines

Wait until the checker has finished and any fixes are made and checked again before you read the builder’s latest report or open `resume-builder.html`. Seeing `resume-builder.html` in **Files** does not mean it is ready, because an open page does not update when it is rebuilt, and going back to the file list to reopen it clears what you did on it.

Check the checker’s latest report in the **Threads** tab: it is ready when that report leaves nothing for the builder to fix, and if it lists a problem to fix, wait for the next report. Things to look at in **Preview**, or limits the report says will stay, are not problems to fix. Requirements the report lists as having no evidence, or evidence only in part, are a correct result and not problems to fix either.

Then read the builder’s latest report in the **Threads** tab and go through the short list at the end of it before opening the page.

A new file can be missing from **Files** until you reload the browser page, and reloading clears what is open in **Preview**. If `resume-builder.html` is not in **Files** yet, reload only once the work is ready and before you make any edits on the page. After a reload, Cowork can open on **Workspace**, where you choose your project again.

Then open `resume-builder.html` from the **Files** tab in Cowork’s **Preview** and click **Full size**.

Pick a requirement to see its résumé line, its source file, and the exact quote behind it. Reword one line on the page, and look at the items listed as having no evidence. The page cannot save files on its own, and any line you change on the page has to be checked against its source again.

Use the page’s **Copy** button to copy the finished lines. If your page has more than one, use the one for the finished lines. If **Copy** fails inside **Preview**, the text stays selected and the page tells you to press Ctrl+C or Cmd+C. Do not open another file, go back to the file list, or choose **Open** or **Decide** on a card before you have pasted your lines into the project chat and sent them, because any of those clears your edits from the page.

Click **Back beside the conversation**, which keeps your work, paste the copied lines into the project chat, and send this message with them. Cowork may show the long paste as an attached file. That is fine.

> Have the builder save these lines in resume-lines.json and rebuild resume-builder.html. Then have the checker check the reworded line against its source again. Then ask for my approval.

While `resume-builder.html` is open, the builder can ask another question, and its card is marked **Needs you** too and has the question on it. Answer that question straight away, or the work stops.

Open the **Threads** tab and look under **Needs you**, where the line under the thread’s name says what it is asking, and answer it there to keep your page in **Preview**. If the question comes from the project chat instead, it sits right above the message box there rather than in **Threads**, so answer it right there straight away.

Wait until `resume-lines.json` is saved and `resume-builder.html` is rebuilt. The checker starts on the reworded line only after the rebuild, so its report arrives later. Open the **Threads** tab, go back to the list, and look for the checker’s report on your reworded line, which may be its own thread or further down in the checker’s earlier thread.

If it is in neither place yet, move on and check again later before you answer the approval. If the checker found a problem and the builder fixed it, there may be two reports on the reworded line, so read the latest one.

An approval for `resume-builder.html` will also come, so leave that approval alone wherever it shows, in an agent’s thread or in the project chat, until every check in “Check the result yourself” is done. Reading the thread is fine. If a small approval card shows in the project chat, do not press its **Open** or **Decide**, because both empty the page in **Preview**. Do not send another message in the project chat or in the thread that is asking while the approval is waiting, because that can remove it. If something looks wrong, wait and use **Send back** on the approval card when you answer it.

Result: With our files, the six copied lines are saved in `resume-lines.json` and `resume-builder.html` is rebuilt with line 2’s exact new wording: “Calibrated the turbidity meter against a 20.0 NTU standard for ten field visits, and it read 20.0 NTU after each calibration.” Nothing else changed. The wording still matches all 10 rows of `meter-calibration.csv` (20.0 NTU standard, 20.0 reading after calibration, and Rhea Tolland on each visit) and claims nothing new.
Picture: `resume-builder.html` open in **Preview** with requirement W4 selected, showing its résumé line about the spreadsheet and that line’s files and exact quotes.

## Check the result yourself

Wait until the checker has finished checking the reworded line and any fixes are made, because a page opened before then is out of date. The copy still open in **Preview** does not update by itself, so go back to the file list in **Files** and open `resume-builder.html` again to view the final version. Your lines are already saved, so nothing is lost. Pick one résumé line and note its source file and quote before opening any other file, because opening another file empties the page. Then open that source file in **Files** and check that the exact words and any counts match what the line claims.

Opening that source file emptied the page, so open `resume-builder.html` again from **Files**. Then open `resume-builder-answer-key.csv` outside Cowork to compare your lines and gaps against the key.

[answer key]

- `resume-builder.html` is one file under 1 MB that loads nothing from outside. With our files, it is about 25 KB after the rewording.
- `answers.md` holds any typed answer word for word. With our files, one or two questions came, and the second gets the other reply.
- `resume-lines.json` has `lines`, `partly`, and `no_evidence`, with every task from the opening in one of the three and none in both `partly` and `no_evidence`. With our files, all 15 items are placed (3 covered, 7 in `partly`, and 5 in `no_evidence`), with none in both lists.
- Every résumé line matches its source file and exact quote. With our files, there are 6 lines (line 1 rests on 20 rows of `readings.csv` with Rhea’s name), W3 is partly covered (calibrating is shown, looking after instruments is not), W8 has no evidence, and 13 of the 15 items agree with `resume-builder-answer-key.csv`, with the page stricter on the other two (W5 and N3).

The builder matches evidence to tasks. It does not decide whether Rhea may apply or will be chosen, because the opening has more rules than the ones listed. It makes lines rather than a finished résumé, and Rhea sends the application herself outside Cowork.

At **Full size**, click **Back beside the conversation** to bring the project chat into view. Even if the **Threads** tab shows an orange dot, the approval usually sits right above the message box on a card with **Approve** and **Send back**. Read it first and check that it is about `resume-builder.html`. Choose **Approve** if every check is right, or **Send back** if one fails and say what differed.

If that card is not there, open the **Threads** tab, and if a thread is already open, click the **Back to Threads** arrow beside its name to return to the list. Look under **Needs you** for a thread whose card has those two buttons. An entry named **Coordinator** means the approval waits in the project chat, and clicking it only leads back there. A card with only **Reply in words** and **Done** is not the approval and needs no answer.

After **Approve**, the chat shows “Approved” and no files change. After **Send back**, a box asks “What should it do instead? (optional)”, the agent makes the change, and once a new card comes, go back to the file list in **Files**, open `resume-builder.html` again, and repeat the checks before choosing.

To try this with your own opening and project files, start a new project instead of reusing this one. In the same project, the agents use the same file names and would replace your first result. Rhea’s sample files and answers would also stay there and could end up behind your own lines.

Each agent is saved for one project, so save both agents again before the first message and choose the new project under **Kept for**, leaving their instructions unchanged. For both, repeat all the settings you used in the first step, with only **Kept for** changed to the new project.

Make sure you set **May** to **Read, change files and run commands**, because a new agent starts at **Only read the project** and can’t build or save anything.

Attach up to ten Markdown or CSV files, rather than PDF or Word files. Number the tasks and requirements in your opening, and include records that show who did what. In the first message, change `opening.md` to your opening’s file name.

Answer the builder’s questions truthfully instead of using Rhea’s replies. Click a choice only if its title says exactly what you did, and otherwise choose **Reply in words**.

Since `resume-builder-answer-key.csv` fits only our sample files, open each source file yourself to check every quote. We tested only our own sample files, not another opening or a reader’s own project.

Picture: The ten rows of `meter-calibration.csv` open in **Files**, each ending “20.0,Rhea Tolland”.

## Sources

- Student Trainee (Physical Science), announcement CEDC-26-1310254-PI-S: facts in our own words | US Army Corps of Engineers, Rock Island District | https://www.usajobs.gov/job/895497600 | Read on 28 December 2026; only facts used, no text copied
- The student, the team project's files, the answer key and the two agents' instructions | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
