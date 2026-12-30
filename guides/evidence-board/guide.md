---
number: S20
topic: Research
title: Interview evidence board
card: Group five interviews into themes with exact quotes and line numbers, then verify every quote in the transcripts.
row: Group five interviews into themes and verify every quote word for word.
promise 1: Turn five interview transcripts into a theme board with support on one side and disagreement on the other.
promise 2: Check every quote word for word against its transcript and read surrounding lines before deciding where it sits.
search: interview transcript themes evidence board quotes line numbers verification context builder checker research
simulated: The chat in the film is an example we wrote, while the app and its results are real. Your own agents will word things differently.
made up: All five passenger interviews about late buses on route 14 are invented for this guide.
example: /examples/evidence-board/
answer key: evidence-board-answer-key.md
agents: builder.txt, checker.txt
status: ready
published: 2026-12-30
card picture: A line from an invented interview marked in its transcript, beside quotes that support a theme and quotes that disagree.
---

## Save the two agents

You’ll turn five bus interviews into an interactive evidence board with themes, exact quotes and line numbers, and check every quote against the transcripts. First create a project in Cowork and name it, for example **Evidence board**. The agent form can only list a project that already exists. Unzip `evidence-board-starter.zip`.

In **Automations → Agents**, choose **Create agent** for each of the two agents: builder and checker. Their files are `agents/builder.txt` and `agents/checker.txt` in `evidence-board-starter.zip`. Copy **Name**, **What it’s for** and **Instructions** from each file into the matching fields. If a field goes empty while you fill in the form, paste it again before you save.

[agents]

For each agent, set **Thinking** to **high**. If the form has no **Thinking**, reload the browser page and open the form again. Change **May** from **Only read the project** to **Read, change files and run commands**, and change **Kept for** from **Every project** to the project by its name. Leave **Runs on** and **Model** at **Default**, then save.

Keep `evidence-board-answer-key.md` on your own computer and never attach or send it in the chat. You will open it in “Check the result yourself” only after reading the checker’s count and running your own `grep` search.

Result: Both agents, builder and checker, appear in **Automations → Agents** with **Runs on** and **Model** at **Default**, **Thinking** at **high**, **May** at **Read, change files and run commands**, and **Kept for** showing the project’s folder name and “only”, such as **evidence-board only**.
Picture: The builder’s agent form filled in, with **Thinking** set to **high**, **May** set to **Read, change files and run commands**, and **Kept for** showing the project’s folder name and “only”, such as **evidence-board only**.

## Ask for the board

Attach `interview-1.txt`, `interview-2.txt`, `interview-3.txt`, `interview-4.txt` and `interview-5.txt` in the project chat and send this message with them.

> Save all attached files in the project under their own names, without changing them. Have the builder group what people said across these five interviews into themes with support on one side and disagreement on the other, each with an exact quote and its interview and line number, and build evidence-board.html. Have the checker check every quote word for word against the transcripts and read surrounding lines. Leave each agent's model and thinking as I set them.
>
> Once the checker is satisfied, give me the page to try. Until my next message, don't comment here or in any thread on what a single quote means, or which side it belongs on or why, except when the checker tells the builder what to fix. Pass that request on to any thread you start.

The builder reads the transcripts, groups the quotes into themes, builds `evidence-board.html` and fixes any problems the checker finds. The checker checks every quote against the transcripts, reads the lines around it and never edits the page. Neither agent opens the page. You try the board yourself, using the short list the builder hands over.

Result: With our files, `evidence-board.html` is 36,956 bytes, loads nothing from outside, and holds 6 themes with 15 quotes for support and 14 for disagreement. Interview 4 stands as disagreement about late buses, and interview 5’s view of the app is kept. Read the lines around a quote before trusting its side, because your own board may get one wrong.
Picture: Invented interviews. The board in **Preview** at **Full size**, with six theme buttons on the left, the first theme chosen, and **Support** beside **Disagreement**.

## Explore the themes

The project chat shows only the first line of an agent’s report, while your messages stay there. Open the **Threads** tab.

**Threads** is the first tab in the panel on the right, and at **Full size** all the tabs show. Beside the chat it can be out of sight, and then the **Threads** button at the top of the project chat, with a speech bubble on it, opens the same list. If a thread is already open there, the **Back to Threads** arrow beside its name goes back to the list. Cowork writes a job title for each thread instead of the agent’s name, so find a thread by the job its title names. A finished thread is usually under **Done**, a heading in the list that can be folded, so open **Done** if it is folded. If it is not there, look under **Needs you**.

Wait until the project chat gives you the page, after the checker finishes and any fixes are checked again. Seeing `evidence-board.html` in **Files** earlier does not mean it is ready, because an open page does not update when rebuilt, and reopening it from the file list clears what you did on it. Open the builder’s latest report, which may sit further down in the same thread or in a new one, since an earlier report may list problems that are now resolved, and read the short list at its end.

A new file can also be missing from **Files** until you reload the browser page, and reloading clears whatever is open in **Preview**, so reload only once the project chat gives you the page and nothing unsaved is open. If `evidence-board.html` is missing from **Files** then, reload the browser page, and choose your project again if Cowork opens on **Workspace**. Open `evidence-board.html` in Cowork’s **Preview** and click **Full size**. Because the thread and the board are tabs in the same panel and cannot stay on screen together, switch to the **Threads** tab to check the list and back by the **Files** tab, which keeps the board as it was.

Pick a theme and compare the quotes on the support side with the quotes on the disagreement side. Look closely for an odd quote: “Oh, I like it when the evening bus is late.” in `interview-3.txt`, line 10.

Result: With our files, **Keeping to the timetable matters most** has 2 quotes for support and 5 for disagreement. Your own board may name its themes differently.
Picture: Invented interviews. **Keeping to the timetable matters most**, with its support quotes beside its disagreement quotes.

## Check a quote in Files

Open a quote in place on the board to read the lines before and after it and see what the speaker meant. Nothing on the board needs saving. Note the interview file and line number you want to verify, because opening a transcript in **Files** resets what you had open on the board.

Click **Back beside the conversation**. If that transcript is not in **Files** yet, reload the browser page only after noting the interview and the line number, because reloading empties the board. Open that transcript in **Files**, and find the same line number to check the exact wording and surrounding turns. The line number to look for is the one printed at the start of the line in the transcript.

Result: **Show lines around** opens lines 8 to 12, though the button and lines can differ on yours. In `interview-3.txt`, line 10 matches word for word, and line 14 explains that when the bus is on time this person misses it and waits almost an hour. They are not fine with late buses, because the timetable does not fit their shift. Our board puts it on the disagreement side under **Keeping to the timetable matters most**, so check both theme and side. If yours puts it under a theme that makes this person sound fine with late buses, note it, then in “Check the result yourself” choose **Send back** and write "interview-3.txt lines 10 and 14 are under the wrong theme. Lines 12 and 14 show this person isn't fine with late buses: the timetable doesn't fit their shift." using the line numbers your board shows.
Picture: Invented interviews. One quote with the lines around it open in its card.

## Check the result yourself

Open `evidence-board.html` again from **Files** so you have its quotes and themes in front of you. Send this message in the project chat to verify every quote on the board against the source files.

> Have the checker search for every quote on evidence-board.html word for word in the five interview transcripts. Give a plain count of the exact matches out of all quotes on the board, and list any quote that does not match word for word. Then ask for my approval of evidence-board.html.

An approval for `evidence-board.html` will come, so leave it alone wherever it shows, in an agent’s thread or in the project chat, until every check in “Check the result yourself” is done. Reading the thread is fine. If a small approval card shows in the project chat, do not press its **Open** or **Decide**, because both empty the page in **Preview**. Do not send another message in the project chat or in the thread that is asking while the approval is waiting, because that can remove it. If something looks wrong, wait and use **Send back** on the approval card when you answer it.

Wait for the checker’s report with the count of exact matches, whose first line appears in the project chat when it is ready. Open the **Threads** tab and go back to the list, where the report may appear either in a new thread or below the older report in the checker’s earlier thread. If it is in neither place yet, look in both again later, and do the `grep` search while you wait. Do not send a message to ask for it, because the approval may already be waiting and a message can remove it.

Going to the list and the thread keeps the board open. Then you can run the same word for word search yourself by opening a **Shell** with **+** and running `grep` on one transcript, such as `grep -F "part of a quote from your board" interview-1.txt`. Replace the words inside the double quotation marks and the file name with part of a quote that has no double quotation marks and the transcript file from your board, keeping the outer double quotation marks in case the quote has an apostrophe.

It prints the whole line, which starts with its number in the transcript, if the words match exactly, and prints nothing if they don’t. When you finish with the thread and **Shell**, go back to the board by the **Files** tab, which keeps it as it was. With our files, we ran `grep -F "Oh, I like it when the evening bus is late." interview-3.txt`, and it printed line 10. In our own check by script across all 29 quotes, all 29 matched word for word, long dashes and punctuation included.

[answer key]

After reading the checker’s count and running your own `grep` search, open `evidence-board-answer-key.md` and compare your themes, side placements, exact words and line numbers against it. A board may pick other quotes from the transcripts and still be right.

- `evidence-board.html` is one file under 1 MB and works with no internet connection.
- Every quote on the board matches its transcript word for word with its original punctuation, and shows its interview file and line number.
- Quotes sit under both the right theme and the right side for what the speaker meant in context rather than a single line on its own, and five people are never described as most passengers. If line 10 of `interview-3.txt` sits under a theme that makes this person sound fine with late buses, the check fails, so choose **Send back**, not **Approve**, with the words from “Check a quote in Files”.
- With our files, 29 of 29 quotes match across 6 themes, and `interview-3.txt` line 10 sits on the disagreement side under **Keeping to the timetable matters most**.

At **Full size**, click **Back beside the conversation** to bring the project chat into view. Even if the **Threads** tab shows an orange dot, the approval usually sits right above the message box on a card with **Approve** and **Send back**. Read it first and check that it is about `evidence-board.html`. Choose **Approve** if every check is right, or **Send back** if one fails and say what differed.

If that card is not there, open the **Threads** tab, and if a thread is already open, click the **Back to Threads** arrow beside its name to return to the list. Look under **Needs you** for a thread whose card has those two buttons. An entry named **Coordinator** means the approval waits in the project chat, and clicking it only leads back there. A card with only **Reply in words** and **Done** is not the approval and needs no answer.

After **Approve**, the chat shows “Approved” and no files change. After **Send back**, a box asks “What should it do instead? (optional)”, the agent makes the change, and once a new card comes, go back to the file list in **Files**, open `evidence-board.html` again, and repeat the checks before choosing. Choose **Approve** once every check passes.

Grouping interviews into themes is a judgment, and another careful reader could name the themes differently. Everything on the board comes from written transcripts only, not audio recordings.

You can also try this setup with your own interviews. First check that the people you interviewed, and your college if it has rules, allow sending their words to the agents’ AI model. Know that sharing the board shares their exact words too. Create a new project so `evidence-board.html` is not overwritten. Each agent is saved for one project, so before your first message, save both agents again and choose the new project under **Kept for**.

For both, repeat all the settings you used in the first step, with only **Kept for** changed to the new project. Make sure you set **May** to **Read, change files and run commands**, because a new agent starts at **Only read the project** and can’t build or save anything. While saving them, update `five people` and `passenger` in both agents’ instructions, and update `the number printed at the start of its line in the transcript, not its position in the file` in both if your lines are not numbered.

Attach plain text files in place of `interview-1.txt` to `interview-5.txt`, saving any Word file as plain text first and leaving out recordings. Change “five interviews” and “five interview transcripts” in the messages, and check your board against your own transcripts in **Files** and with `grep` instead of `evidence-board-answer-key.md`. Only these five invented interviews, of 30 or 32 lines each, were tested.

Picture: Invented interviews. The **Shell** search on `interview-3.txt` with `evidence-board-answer-key.md` open beside it on the computer.

## Sources

- The five interviews, the answer key and the two agents' instructions | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
