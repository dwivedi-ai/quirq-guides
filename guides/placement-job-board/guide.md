---
number: S16
topic: Jobs and college
title: Build a job board from placement notices
card: See which jobs a student qualifies for, the exact line that decides each one, and when a deadline moves earlier.
row: See which jobs fit, the deciding line in each notice, and changed dates.
promise 1: A working job board showing which notices fit the student, the deciding line from each, and every closing date.
promise 2: An updated board after a deadline moves earlier, keeping the old date with its notice, checked against all files.
search: placement job board college careers notices eligibility GPA deadline filter verification student record
simulated: no
made up: Rhea Tolland, Quillmere College, the five employers, the job notices, and the deadline correction are invented.
example: /examples/placement-job-board/
answer key: placement-job-board-answer-key.csv
agents: builder.txt, checker.txt
status: ready
published: 2026-12-29
card picture: An invented notice from Brackwell Transit with line 10 marked, “GPA: above 3.20”, beside the board’s answer for a GPA of 3.20: not met.
---

## Make the agents

You will build a placement job board from five employer notices and one student record, showing which jobs a student qualifies for, the exact line in each notice that decides it, and what happens when a deadline moves earlier.

Create a project in Cowork and name it, for example **Placement job board**, so it appears when you create each agent. Unzip `placement-job-board-starter.zip` on your computer and leave `correction.pdf` outside the project until the step that adds it, because Cowork stores an attached file in the project as soon as it is attached, even before you send a message.

In **Automations → Agents**, choose **Create agent** for each of the two agents: the builder and the checker. Their files are `agents/builder.txt` and `agents/checker.txt` in `placement-job-board-starter.zip`. Copy **Name**, **What it’s for** and **Instructions** into the matching fields. If a field goes empty while you fill in the form, paste it again before you save.

[agents]

For each agent, set **Thinking** to **high**. If the form has no **Thinking**, reload the browser page and open the form again. Change **May** from **Only read the project** to **Read, change files and run commands**, and change **Kept for** from **Every project** to your project. In our run, Cowork showed the project we named “Placement job board” as `placement-job-board`, so the setting read **placement-job-board only**. Leave **Runs on** and **Model** at **Default**, then save each agent.

Result: Two saved agents showing **placement-job-board only** under **Kept for**. The builder creates and updates the board, and the checker verifies every field, line number and decision against the notices.
Picture: The checker’s settings, showing **Runs on** at **Default**, **Model** at **Default**, **Thinking** at **high**, **May** at **Read, change files and run commands**, and **Kept for** at **placement-job-board only**.

## Build the job board

Attach `student-record.md` and `notice-1.pdf` to `notice-5.pdf` in the project chat and send this message. Leave `correction.pdf` unattached for now.

> Save all attached files in the project under their own names, without changing them.
> Build a placement job board in placement-board.html from the student record and five notices.
> Have the builder make the board and save the data, and only after the builder has finished, have the checker check every detail against the notices.
> Leave each agent's model and thinking as I set them.
> Once the checker is satisfied, give me the page to try.

The builder writes `placements.json` and `placement-board.html` in **Files**, and also saves a picture of each notice’s page in `pages/` so you can open it in **Files**. The checker reads each notice afresh and verifies every field, quote, printed line number and calculation. Neither agent opens the page in a browser, so you are the first to try it.

A thread does not show the model’s name. Beside the message box in each agent’s thread, Cowork shows **Default · high**, which is the **Model** setting and the **Thinking** setting.

Cowork does not watch an inbox, so new notices and corrections are attached by hand. This board checks only the three conditions printed in these notices: branch, graduation year and GPA. It is not an employer’s hiring decision, and a real notice can carry requirements that this board does not read.

Result: In our run, both agents used Opus 5.6 with **Thinking** set to **high**, known from the run’s own record because the thread does not show it. The checker found no mismatch with the notices in its first round. It took about 6 minutes from sending the message to getting `placement-board.html` to try, and Cowork shows the file as 24.9 KB.
Picture: The card “I’m satisfied with the board’s data.” in the checker’s thread.

## Open and try the board

The project chat shows only the first line of an agent’s report, while messages you send stay there. Wait until the project chat gives you the page, because the checker checks the first version and any fixes are made and checked again before the checker is satisfied. Seeing `placement-board.html` in **Files** does not mean it is ready.

An open page does not update when it is rebuilt, so you would have to go back to the file list and open it again, which clears what you did on it.

Open the **Threads** tab. **Threads** is the first tab in the panel on the right, and at **Full size** all the tabs show. Beside the chat it can be out of sight, and then the **Threads** button at the top of the project chat, with a speech bubble on it, opens the same list. If a thread is already open there, the **Back to Threads** arrow beside its name goes back to the list.

Cowork writes a job title for each thread instead of the agent’s name, so find a thread by the job its title names. A finished thread is usually under **Done**, a heading in the list that can be folded, so open **Done** if it is folded. If it is not there, look under **Needs you**.

Click the thread with the checker’s report on the board to read its latest report and the short list at the end before opening the board. If the checker ran more than once, that latest report can be further down in the same thread or in a new one.

A card with only **Reply in words** and **Done** can show there, titled “I’m satisfied with the board’s data.” in our run. Leave it alone, because it is not the approval, which comes only after the second message. The project chat can also show a small card for it with **Open** and **Decide**, so leave that one alone too.

A new file can be missing from **Files** until the browser page is reloaded, and reloading clears what is open in **Preview**, so reload only once the project chat gives you the page, only if `placement-board.html` is missing from **Files**, and before you have work open there. If a reload opens on **Workspace**, choose your project again.

Open `placement-board.html` from the **Files** tab in **Preview**, click **Full size**, and work through that list on the board. Its last item in our run was to make the window narrow and check that nothing overlaps. The panel beside the chat is not narrow enough for that, so it takes a browser window about 390 pixels wide, about the width of a phone. Make the window as narrow as it goes, and if it does not reach 390 pixels, carry on, because nothing later depends on it.

You do not need to attach any files here.

Enter Rhea’s branch, graduation year and GPA in the board controls (Civil Engineering, 2028 and 3.20), then open one job she can apply for and one she cannot. Compare `notice-1.pdf` and `notice-5.pdf`: both mention `3.20`, where `notice-1.pdf` prints `3.20 or higher` on line 11 and `notice-5.pdf` prints `above 3.20` on line 10. Open one job ruled out by graduation year or branch, and look at `notice-2.pdf` and `notice-4.pdf` to see how the board marks details that a notice leaves out.

What you enter in **Preview** stays when you switch between **Full size** and **Back beside the conversation** or visit **Threads**, and the board cannot save your choices on its own. Going back to the file list, opening another file or clicking **Open** on a card in the project chat empties what you entered, so finish checking the board before leaving **Preview**, then click **Back beside the conversation**.

Result: In our run, 2 of the 5 jobs fit Rhea and 3 are ruled out. She qualifies for Halden Reach Bridges (`notice-1.pdf`) and Corvane Water (`notice-2.pdf`). Pellworth Structures (`notice-3.pdf`) is ruled out by graduation year, Lumenfold Energy (`notice-4.pdf`) by branch, and Brackwell Transit (`notice-5.pdf`) by GPA. The board quotes `notice-1.pdf` at line 11 as “GPA: 3.20 or higher, on a 4.0 scale.” For `notice-3.pdf`, it quotes line 7 as “Required graduation year: 2027 only.” For `notice-5.pdf`, it quotes line 10 as “GPA: above 3.20, on a 4.0 scale.” For `notice-2.pdf`, the deadline displays “Time zone: not stated”, and for `notice-4.pdf`, Pay displays “Not stated”.
Picture: `placement-board.html` open at **Full size** in **Preview** with Civil Engineering, 2028 and 3.20 entered, showing the job Transport Planning Trainee from `notice-5.pdf` with GPA marked **Not met**.

## Add the correction

Open `placements.json` in **Files** first and leave it open while the agents work, because **Show changes** works only on a file that stayed open during the change. Do not reload the browser page while they work, because that closes `placements.json` and **Show changes** will not work. Then attach `correction.pdf` in the project chat and send this message.

> Save the attached file in the project as correction.pdf, without changing it.
> Update placement-board.html with the attached correction.
> Have the builder update the board and data, and only after the builder has finished, have the checker check every detail against all files.
> Once the checker is satisfied, give me the updated page to try and ask for my approval before calling it finished.

An approval for `placement-board.html` will come, so leave it alone wherever it shows, in an agent’s thread or in the project chat, until every check in “Check the result yourself” is done. Reading the thread is fine. If a small card with **Open** and **Decide** shows in the project chat, do not press either button, because in our run it belonged to the checker’s card with **Reply in words** and **Done** rather than the approval, and both buttons empty what is open in **Preview**. Do not send another message in the project chat or in the thread that is asking while the approval is waiting, because that can remove it. If something looks wrong, wait and use **Send back** on the approval card when you answer it.

Wait until the project chat gives you the updated page before starting, because the checker must finish and any fixes must be made first, and until then `placements.json` and the board can still change. In the open `placements.json`, choose **Show changes** first, before pressing anything on a card in the project chat, to see what changed after the correction.

Once you are finished with **Show changes**, open the **Threads** tab and go back to the list. Open the thread with the report on checking the correction, or look further down in the earlier thread with the checker’s first report. If the builder fixed something and the checker looked again, there can be two reports on the correction, so read the latest one.

If the report is in neither place yet, go on and look again later before you answer the approval. Switch back to the **Files** tab. Then open the updated `placement-board.html` in **Preview** and click **Full size**.

Because opening the updated page starts the filters fresh, enter Rhea’s branch, graduation year and GPA again, then open the updated job to check that both the new deadline and the earlier deadline appear alongside the file each came from.

Leave the updated board open in **Preview** for the checks in the next step.

Result: In our run, **Show changes** marks old lines in red and new lines in green. Only the job from `notice-1.pdf` is marked: its deadline (with the date, source, quote and line) and `earlier_deadlines`, which was empty and now holds the old date. On the board, that job lists two deadlines one under the other: 19 March 2027, marked **Current**, with `correction.pdf` at line 5, and 26 March 2027, marked **Replaced**, with `notice-1.pdf` at line 12. The job list on the left shows only 19 March 2027. All five decisions stayed the same, and the checker found no mismatch. It took about a minute and a half from sending the correction to the approval card, and `placement-board.html` is still about 25 KB.
Picture: The updated `placement-board.html` in **Preview** with the job Bridge Inspection Intern open, showing both dates and the file each came from.

## Check the result yourself

With `placement-board.html` still open at **Full size** in **Preview**, select the corrected job to see which file name stands behind each date. Note what the board shows for `notice-1.pdf` and `notice-5.pdf` before you leave the board, so you can compare it with their pictures last.

Compare your finished board with `placement-job-board-answer-key.csv`, a separate download that is not in the ZIP and must stay outside the Cowork project.

[answer key]

- Every decision, reason, quote and printed line number on `placement-board.html` matches `student-record.md` and `notice-1.pdf` to `notice-5.pdf`. In our run, we compared all five jobs on both the first board and the corrected board against the answer key and the notices, and every one matched.
- Details that a notice leaves out, such as the time zone in `notice-2.pdf` and the pay in `notice-4.pdf`, are shown as not stated and not guessed.
- After the correction, the job from `notice-1.pdf` shows both the new deadline and the old deadline, with the file each came from.
- Changing branch, graduation year or GPA works out every job again at once without reloading. Raising the GPA from 3.20 to 3.21 moved Brackwell Transit to “Qualifies” in our run. We tested four invented students in all, Rhea and three others, with five jobs each, and all 20 answers were right.
- `placement-board.html` is one file under 1 MB, about 25 KB in our run, and loads nothing from the internet. The pictures of the notices are separate files in `pages/`.

The pictures come last because opening another file or reloading the browser clears your choices in **Preview**. Once you finish every check on the board, click **Back beside the conversation** and open `pages/notice-1.png` and `pages/correction.png` in **Files** to compare the printed dates directly, reloading the browser page first only if a picture is missing from **Files**. Then open `pages/notice-1.png` and `pages/notice-5.png` in **Files** to compare their GPA wording: `notice-1.pdf` prints `3.20 or higher` on line 11, while `notice-5.pdf` prints `above 3.20` on line 10. In our run, the board marked GPA **Met** for `notice-1.pdf` with “Qualifies: all three conditions are met”, and marked GPA **Not met** for `notice-5.pdf` with “Ruled out by GPA”, while branch and graduation year were **Met** for both.

At **Full size**, click **Back beside the conversation** to bring the project chat back into view. The approval sits in the project chat right above the message box on a card with **Approve** and **Send back**, even if the **Threads** tab shows an orange dot. Under **Needs you** in **Threads**, **Coordinator** means the approval is waiting in the project chat, and clicking it only leads back there. Another thread can sit there too with a card that has only **Reply in words** and **Done**, which is not the approval and needs no answer. Because the approval card does not name `placement-board.html`, read it first to check that it is about the updated placement board and has **Approve** and **Send back**. Choose **Approve** if every check is right, or choose **Send back** if one fails and say what differed.

In our run, the approval appeared in the project chat both times while the checker’s thread was also waiting, and the top of the project chat showed “Coordinator needs you”. The card’s title was “Approve the updated placement board as finished”, and the checker’s waiting card in **Threads** closed by itself after we approved.

After **Approve**, the chat shows “Approved” and no files change. After **Send back**, a box asks “What should it do instead? (optional)”, the agent makes the change, and once a new card comes, go back to the file list in **Files**, open `placement-board.html` again, and repeat the checks before choosing.

In our run, when the first board was ready, the project chat had warned that on a phone the labels “Graduation year” and “GPA” could touch in some fonts and had offered to have it fixed, and it said so again with the corrected board. In a window 390 pixels wide, we saw those two labels run into each other, though at **Full size** and beside the chat they did not.

We chose **Send back** and asked to keep them apart. The builder added one line of styling, the checker checked again, no data changed, and the update took about 2 minutes. When the new card arrived, we checked that nothing overlapped from 1440 pixels wide down to 390, then chose **Approve**. The chat then showed “Approved · Approve the placement board as finished, with the label overlap fixed”.

You may not see the overlap at all, because the page uses your device’s own font and ours is a wide one.

To try this with your own files, start a new project. In the same project, the agents would overwrite your first result because they always use the same file names, and the sample `correction.pdf` would still be there and get used.

Each agent is saved for one project (**Kept for**), so save both agents again with **Kept for** set to the new project, and with every change to their instructions, before the first message. For both, repeat all the settings you used in the first step, with only **Kept for** changed to the new project. The setting then reads the new project’s name followed by “only”, as it read **placement-job-board only** for ours.

Make sure you set **May** to **Read, change files and run commands**, because a new agent starts at **Only read the project** and can’t build or save anything.

Attach your own `student-record.md` and up to nine PDF notices of one page each, then attach a changed notice later as `correction.pdf`. In the first message, change “five notices” to match your count. In both agents’ instructions, change `notice-1.pdf` to `notice-5.pdf` to match your files.

The board reads only branch, graduation year and GPA. A notice that prints only a date, with no closing time, does not fit the instructions as they are. Neither does a notice with another rule, such as no failed courses. To handle those, add them to both agents’ instructions. Make sure your record and your notices use the same GPA scale.

Because `placement-job-board-answer-key.csv` fits only the sample files, check your board against your own notices and `pages/` pictures instead. Only our own sample files were tested.

Picture: `placement-board.html` in **Preview** with the job Bridge Inspection Intern open, showing both dates and the file each came from.

## Sources

- The student record, the five notices, the correction, the answer key and the two agents' instructions | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
- Geist font | The Geist Project Authors | https://github.com/vercel/geist-font | SIL Open Font License 1.1
