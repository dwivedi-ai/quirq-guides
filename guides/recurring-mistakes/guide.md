---
number: S03
topic: Study
title: Find recurring mistakes in marked work
card: Find recurring mistakes across three marked papers, practice a new problem and check your working.
row: Spot repeating mistakes in marked work and check a new problem.
promise 1: Turn three old marked papers into a tracker that groups repeated mistakes and keeps single slips separate.
promise 2: You keep an offline tracker with a fourth problem to try, plus feedback on every line of your working.
search: recurring mistakes marked work homework handwriting algebra math study tracker practice feedback builder checker
simulated: The chat in the film is an example we wrote, while the app and its results are real. Your own agents will word things differently.
made up: Rhea Tolland, Dr. Theo Askerby, Quillmere College, the three marked assignments and the fourth problem are invented for this guide, and the typed answer to the fourth problem was prepared for the role play.
example: /examples/recurring-mistakes/
answer key: recurring-mistakes-answer-key.md
agents: builder.txt, checker.txt
status: ready
published: 2026-12-29
card picture: A marked assignment beside three circled lines, one from each of three assignments.
---

## Save the two agents

You’ll turn three old marked assignments from Fall 2024 into `mistake-tracker.html`, work through a fourth problem in that page, save your working as `fourth-problem-answer.md` and compare everything with an answer key. The marker left no written comments.

First create a project in Cowork and name it, for example **Recurring mistakes**. The agent form can only list a project that already exists. Unzip `recurring-mistakes-starter.zip`.

In **Automations → Agents**, choose **Create agent** for each of the two agents: builder and checker. Their files are `agents/builder.txt` and `agents/checker.txt` in `recurring-mistakes-starter.zip`. Copy **Name**, **What it’s for** and **Instructions** from each file into the matching fields. If a field goes empty while you fill in the form, paste it again before you save.

[agents]

For each agent, leave **Runs on** and **Model** at **Default**, and set **Thinking** to **high**. If the form has no **Thinking**, reload the browser page and open the form again. Change **May** from **Only read the project** to **Read, change files and run commands**, and change **Kept for** from **Every project** to the project by its name. Then choose **Save**.

Keep `recurring-mistakes-answer-key.md` unopened and outside your Cowork project until `fourth-problem-answer.md` is saved. Do not attach it earlier, even without sending a message, because Cowork stores an attached file in the project at once.

Result: Both builder and checker appear in **Automations → Agents** with **Runs on** and **Model** at **Default**, **Thinking** at **high**, **May** at **Read, change files and run commands**, and **Kept for** showing your project’s folder name followed by “only”.
Picture: The builder’s agent form, filled in, with **Thinking** set to **high**, **May** set to **Read, change files and run commands**, and **Kept for** set to **recurring-mistakes only**.

## Ask for the tracker

Attach `assignment-1.png`, `assignment-2.png`, `assignment-3.png` and `fourth-problem.txt` in the project chat and send this message with them.

> Save all attached files in the project under their own names, without changing them. Have the builder read these three marked assignments, look for any mistake that comes back, list every line where it happens with its paper, keep anything seen once apart, and make mistake-tracker.html. Have the checker read the pictures separately and check every line. Leave each agent's model and thinking as I set them.
>
> Include fourth-problem.txt for me to try, without its answer. Once the checker is satisfied, give me the page to try. Until my own working is saved, please do not give an answer, a step or a hint for fourth-problem.txt, or comment on that problem in any way, in this chat or any thread. Pass that request on to any thread you start.

The builder reads the marked papers, groups any mistake that comes back across them, keeps anything that happened only once apart and builds `mistake-tracker.html` without putting the answer to `fourth-problem.txt` inside it. The checker reads the three pictures on its own and checks every line without editing the page. Neither agent opens the page in a browser. You try it yourself, using the short list they hand over.

Result: With our files, `mistake-tracker.html` is 62,470 bytes and loads nothing from outside. One mistake comes back in three lines, one in each paper, and one other mistake was seen once and is kept apart. No line had to be corrected, and our own check confirmed all four wrong lines match the pictures.
Picture: `mistake-tracker.html` at **Full size** as it opens, with three headings on the left: “Comes back”, “Happened once” and “To try”.

## Explore the tracker

The project chat shows only the first line of an agent’s report, while the full report with any figures, count, list or answer is in that agent’s own thread. Messages you send stay in the project chat, while question and approval cards can also appear in an agent’s thread. Open the **Threads** tab.

**Threads** is the first tab in the panel on the right, and at **Full size** all the tabs show. Beside the chat it can be out of sight, and then the **Threads** button at the top of the project chat, with a speech bubble on it, opens the same list. If a thread is already open there, the **Back to Threads** arrow beside its name goes back to the list. Cowork writes a job title for each thread instead of the agent’s name, so find a thread by the job its title names. A finished thread is usually under **Done**, a heading in the list that can be folded, so open **Done** if it is folded. If it is not there, look under **Needs you**.

Wait until the project chat gives you the page to try, after the checker has finished and any fixes are made and checked again. Seeing `mistake-tracker.html` in **Files** does not mean it is ready, because an open page does not update when it is rebuilt, and reopening it from the file list clears what you did on it. Open the thread with the builder’s report in the **Threads** tab.

If the builder has more than one report, read its latest one, because an earlier report can list problems that have since been fixed. The latest report can be further down in the same thread or in a new one. Read the short list at the end of it. Open `mistake-tracker.html` in Cowork’s **Preview** and click **Full size**, which hides the chat and gives the page more room. The list and the page are in different tabs, so you cannot see them together.

Switch to the **Threads** tab to read the list and come back by the **Files** tab, which keeps everything you typed and chose. A new file can be missing from **Files** until you reload the browser page, and reloading clears what is open in **Preview**, so if `mistake-tracker.html` is not there yet, reload only once the project chat gives you the page and before you type anything into it. After a reload, Cowork can open on **Workspace**, so choose your project again.

The mistake that comes back is already open when the page loads, with its lines cut from the marked pages. The one that happened once opens when you click its button on the left, under “Happened once”. Anything that happened only once sits in its own separate section.

Stay on this page until your working is saved. Clicking the **Files** tab is safe, but going back to the file list inside that tab, opening another file, or choosing **Open** or **Decide** on a card in the project chat, starts it fresh.

Result: With our files, the mistake that comes back is **Taking away a bracket with a minus inside**, with three clear ringed lines: assignment 1 question 3 (`5x − 2x − 6 = 18`), assignment 2 question 2 (`4x² + 3x − 1 − x² − 5x`) and assignment 3 question 2 (`3x + 15 − 2x − 2 = 24`). **Undoing a division** (assignment 2 question 3) sits in its own separate section. Every item on the short list matched when we opened the page in a browser, and the page also opens in Cowork’s own **Preview**.
Picture: The mistake that comes back, with its three ringed lines cut from the papers.

## Try the fourth problem

Stay inside `mistake-tracker.html` at **Full size** and work through the problem from `fourth-problem.txt`. Type your own working into the page. The tracker holds your practice and copies out what you wrote, and does not contain an answer, a solved step or a hint tied to the fourth problem. You send your working in the project chat, and read the checker’s full reply in the checker’s own thread.

Press the page’s **Copy** button when you are ready. If **Copy** fails inside **Preview**, the text stays selected and the page tells you to press Ctrl+C or Cmd+C. Click **Back beside the conversation**, paste your working into the project chat and send this message with it.

> Save my pasted working as fourth-problem-answer.md without changing it. Have the checker reply to my working line by line, not only to the answer.

In our example, the working typed here is a prepared one, written for the demo: `6x + 1 − 4x + 8 = 3x + 4`, `2x + 9 = 3x + 4` and `x = 5`. In our own check, line 1 gets the sign right (`−4(x − 2)` became `−4x + 8`) and has one wrong step (`2(3x + 1)` became `6x + 1` instead of `6x + 2`), while lines 2 and 3 follow correctly from line 1. One answer cannot show whether a habit has gone or stayed.

Wait until `fourth-problem-answer.md` is saved, then open **Threads** and go back to the list to find the checker’s report on your working, line by line. It can appear below the older report in the checker’s earlier thread, or in a new thread in the list. If it is in neither place yet, look in both again later. Going to the list and the thread keeps the page open. If `fourth-problem-answer.md` is not in **Files** once Cowork says it is saved, reload the browser page.

Result: You should now have `fourth-problem-answer.md` saved unchanged from what you pasted, plus a line by line reply in the checker’s thread. With our files, `fourth-problem-answer.md` holds the exact three lines as typed, and our own check noted one wrong step (`2(3x + 1)` became `6x + 1`) while the sign in `−4x + 8` is right.
Picture: The checker’s reply to the working in its thread, line by line.

## Check the result yourself

Only now, after `fourth-problem-answer.md` is saved, attach `recurring-mistakes-answer-key.md` in the project chat and send this message with it. Two message boxes can be on screen after reading a thread, so use the project chat’s own box, not “Reply to the agent…”, which sends to that agent.

[answer key]

> Save the attached file in the project as recurring-mistakes-answer-key.md, without changing it. Have the checker compare recurring-mistakes-answer-key.md with the saved fourth-problem-answer.md and with the pattern reported from the three marked assignments. Do not change my saved answer or mistake-tracker.html. Then ask for my approval of mistake-tracker.html.

An approval for `mistake-tracker.html` will come, so leave it alone wherever it shows, in an agent’s thread or in the project chat, until every check in “Check the result yourself” is done. Reading the thread is fine. If a small approval card shows in the project chat, do not press its **Open** or **Decide**, because both empty the page in **Preview**. Do not send another message in the project chat or in the thread that is asking while the approval is waiting, because that can remove it. If something looks wrong, wait and use **Send back** on the approval card when you answer it.

Open **Threads** and go back to the list to find the checker’s report comparing `recurring-mistakes-answer-key.md` with your work. It can appear below the older report in the checker’s earlier thread, or in a new thread in the list. If it is in neither place yet, look in both again later, and do not send a message to ask for it because an approval may already be waiting and a message can remove it. The project chat shows the first line of the checker’s report when it is there. Open `fourth-problem-answer.md` in **Files** to check that it matches what you pasted. Opening `fourth-problem-answer.md` empties the tracker, so open `mistake-tracker.html` again from **Files** and pick the grouped mistake. Compare its lines with `assignment-1.png`, `assignment-2.png` and `assignment-3.png` in the unzipped starter folder outside Cowork, because opening a picture in **Files** would empty the tracker again.

- `mistake-tracker.html` is one file under 1 MB, works offline and does not contain an answer, a solved step or a hint tied to `fourth-problem.txt`.
- Each line listed from `assignment-1.png`, `assignment-2.png` and `assignment-3.png` matches the handwriting and red ring on the original picture.
- `fourth-problem-answer.md` matches the working pasted from the tracker, unchanged.
- `recurring-mistakes-answer-key.md` was attached only after `fourth-problem-answer.md` was saved.
- With our files, the repeating mistake is **Taking away a bracket with a minus inside** in assignment 1 question 3, assignment 2 question 2 and assignment 3 question 2, with **Undoing a division** (assignment 2 question 3) kept apart.
- With our files, the one wrong step and the right steps in our working match `recurring-mistakes-answer-key.md`. Your own working will differ, so compare yours with the answer key yourself.

At **Full size**, click **Back beside the conversation** to bring the project chat into view. Even if the **Threads** tab shows an orange dot, the approval usually sits right above the message box on a card with **Approve** and **Send back**. Read it first and check that it is about `mistake-tracker.html`. Choose **Approve** if every check is right, or **Send back** if one fails and say what differed.

If that card is not there, open the **Threads** tab, and if a thread is already open, click the **Back to Threads** arrow beside its name to return to the list. Look under **Needs you** for a thread whose card has those two buttons. An entry named **Coordinator** means the approval waits in the project chat, and clicking it only leads back there. A card with only **Reply in words** and **Done** is not the approval and needs no answer.

After **Approve**, the chat shows “Approved” and no files change. After **Send back**, a box asks “What should it do instead? (optional)”, the agent makes the change, and once a new card comes, go back to the file list in **Files**, open `mistake-tracker.html` again, and repeat the checks before choosing.

Three assignments can show a pattern, not prove why it happens. One right answer would not prove a habit has gone. The page holds the practice and copies out what you wrote, and the reply to your working comes in the checker’s thread.

You can also try this with your own marked work. Start a new project so `mistake-tracker.html`, `fourth-problem-answer.md` and `fourth-problem.txt` do not overwrite the first result. Each agent is saved for one project, so save both agents again and pick the new project under **Kept for**. For both, repeat all the settings you used in the first step, with only **Kept for** changed to the new project. Make sure you set **May** to **Read, change files and run commands**, because a new agent starts at **Only read the project** and can’t build or save anything.

Edit both agents’ instructions while saving them, before the first message. Replace `assignment-1.png`, `assignment-2.png`, `assignment-3.png` and the description of the pages in both instructions so they match yours. If your teacher did not circle the first wrong line, change the `red ring` lines both agents check. If your count differs, change `three` in both instructions, “these three marked assignments” in the first message and “the three marked assignments” in the last message.

Attach your pages as PNG or JPEG pictures and a new problem as a text file named `fourth-problem.txt`. Save iPhone HEIC photos as JPEG or PNG first, because Cowork refuses HEIC even if renamed. Our answer key fits only the sample papers, so check against your own marking or worked solution. If you have neither, skip the last message and no approval card comes, which is not a fault. We tested only the three sample papers.

Picture: The checker’s comparison with `recurring-mistakes-answer-key.md` in its thread.

## Sources

- The three assignments, the fourth problem, the answer key and the two agents' instructions | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
- The role-played answer | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
- Caveat, the handwriting font in the assignments | The Caveat Project Authors | https://github.com/googlefonts/caveat | SIL Open Font License 1.1
