---
number: S12
topic: Jobs and college
title: Scholarship application desk
card: Sort two scholarship notices against your record, track papers and deadlines, and draft a letter request.
row: Check two scholarships, track deadlines and papers, and draft a request.
promise 1: See what fits, is ruled out or needs confirming, with each notice’s exact words and printed line numbers.
promise 2: Keep papers and deadlines together, draft a letter request and update the saved list as you apply.
search: scholarship application desk college eligibility deadline postmarked received missing letter recommendation transcript builder checker
simulated: The chat in the film is an example we wrote, while the app and its results are real. Your own agents will word things differently.
made up: Rhea Tolland, her college, her teachers and both scholarship organizations are invented.
example: /examples/scholarship-desk/
answer key: scholarship-desk-answer-key.csv
agents: builder.txt, checker.txt
status: ready
published: 2026-12-29
card picture: Two invented awards on the desk. The Ellerby Scholarship has a condition to confirm, and the Tarrowby Award is ruled out by line 6 of its notice.
---

## Save the two agents

You’ll make a scholarship desk that checks two notices against a student record, tracks deadlines and papers, drafts a letter request you send yourself, and saves your updates. First create a project in Cowork and name it, for example **Scholarship desk**. The agent form can only list a project that already exists. Unzip `scholarship-desk-starter.zip`.

In **Automations → Agents**, choose **Create agent** for each of the two agents: builder and checker. Their files are `agents/builder.txt` and `agents/checker.txt` in `scholarship-desk-starter.zip`. Copy **Name**, **What it’s for** and **Instructions** from each file into the matching fields. If a field goes empty while you fill in the form, paste it again before you save.

[agents]

For each agent, set **Thinking** to **high**. If the form has no **Thinking**, reload the browser page and open the form again. Change **May** from **Only read the project** to **Read, change files and run commands**, and change **Kept for** from **Every project** to the project by its name. Leave **Runs on** and **Model** at **Default**, then save.

Leave `scholarship-desk-answer-key.csv` outside your Cowork project and open it only in “Check the result yourself”, after your update is saved. Do not attach it, even without sending it, because Cowork stores an attached file in the project straight away.

Result: You should now see builder and checker saved under **Automations → Agents**, each with **Thinking** set to **high**, **May** set to **Read, change files and run commands**, **Kept for** set to your project’s name, and **Runs on** and **Model** left at **Default**.
Picture: The builder’s agent form filled in, showing Thinking **high**, May **Read, change files and run commands**, and Kept for **scholarship-desk only**.

## Ask for the desk

Attach `student-record.md`, `documents.md`, `award-1.pdf` and `award-2.pdf` in the project chat and send this message with them.

> Save all attached files in the project under their own names, without changing them. Have the builder make application-desk.html and awards.json from these two notices, student-record.md and documents.md, and once the builder finishes, have the checker check both against the notices. Leave each agent's model and thinking as I set them.
>
> Show each condition against the record with its exact words and printed line number or page, each deadline, and the papers needed. Once the checker is satisfied, give me the desk to try.

The builder reads both notices and the two student files, saves `awards.json` and `application-desk.html`, runs the page’s logic on the saved data and fixes any problems the checker finds. The checker reads both notices afresh, compares every condition, quote, paper and deadline with `awards.json` and the page, and never edits the page. Neither agent opens the page. You try it yourself, using the short list the agents hand over.

Result: With our files, `application-desk.html` is 23,776 bytes, one file that loads nothing from outside, alongside `awards.json`, `pages/award-1.png` and `pages/award-2.png`. All 9 conditions, 5 papers and 2 deadlines match the two notices and the student’s files, with every quote on its printed line. The builder did not open the page in a browser.
Picture: Checker’s report in its thread saying all 9 conditions, 5 papers and 2 deadlines match both notices and the student’s files.

## Read the desk

All of this step happens inside Cowork. The project chat shows only the first line of an agent’s report, while the messages you send stay there. The full report with any figures, lists or answers sits in that agent’s own thread.

Open the **Threads** tab first. **Threads** is the first tab in the panel on the right, and at **Full size** all the tabs show. Beside the chat it can be out of sight, and then the **Threads** button at the top of the project chat, with a speech bubble on it, opens the same list. If a thread is already open there, the **Back to Threads** arrow beside its name goes back to the list.

Cowork writes a job title for each thread instead of the agent’s name, so find a thread by the job its title names. A finished thread is usually under **Done**, a heading in the list that can be folded, so open **Done** if it is folded. If it is not there, look under **Needs you**.

Click the thread for checking the desk and read the short list at the end of the checker’s latest report before opening the desk. If there is more than one report, look further down in the same thread or in a new thread.

Wait until the project chat gives you the page, once the checker has finished and any fixes have been made and checked again. Seeing `application-desk.html` in **Files** is not a sign that it is ready, because an open page does not update when rebuilt and going back to the file list to reopen it clears what you did on it.

Once the chat gives you the page, if `application-desk.html` is not in **Files**, reload the browser page before you change anything on it. A new file can stay hidden until you reload, reloading clears whatever is open in **Preview**, and after a reload Cowork can open on **Workspace** where you choose your project again.

Open `application-desk.html` from the **Files** tab in Cowork’s **Preview**, click **Full size**, and go through the list.

Open the award marked ruled out and read the line that does it. Then look at the other award, including any condition marked unknown. Check the two kinds of deadline, the paper listed under both awards, and the missing letter.

When you have looked through both awards, click **Back beside the conversation** so you can send the next message in the chat.

Result: With our files, Tarrowby Award is ruled out by line 6, with 75 credits against 90. Ellerby Scholarship is to confirm because permanent home address is unknown at line 11. Ellerby’s deadline is received by 8 April 2027 at 4:00 p.m., Central Time, and Tarrowby’s is postmarked by 1 April 2027. The official transcript appears on both lists, and the recommendation letter is missing.
Picture: `application-desk.html` at **Full size** in **Preview**, showing Tarrowby Award ruled out with the credits line.

## Ask for the letter

Send this message in the project chat.

> Have the builder draft a polite request for the missing letter using only the facts in the files, and save it as letter-request.md. Do not send it. Then have the checker check it against the files.

The builder writes `letter-request.md` without sending anything. Wait for the checker to finish, then open the **Threads** tab and go back to the list if needed. Read the checker’s latest report on the letter in the thread for that job, or further down in its earlier thread if it continued there. If the report is in neither place yet, wait and check again later. There can be two reports on the letter if the builder fixed it and the checker looked again, so copy the letter only after any fixes. If `letter-request.md` is not in **Files**, reload the browser page (which is safe here because nothing unsaved is open on the desk). Then open `letter-request.md` in **Files**, copy or download the text, and send the request yourself outside Cowork.

Result: With our files, `letter-request.md` is saved as a draft and nothing was sent. It names Ellerby Scholarship and its deadline, received by 8 April 2027 at 4:00 p.m., Central Time, and lists both teachers while leaving the choice and courses open. Every fact matches the student’s two files and `award-1.pdf` without claiming eligibility.
Picture: `letter-request.md` open in **Files**, showing the table of two teachers at the top and the draft below it starting at Subject.

## Update the saved desk

Open `application-desk.html` in **Preview** again and click **Full size**. Mark the missing letter as **asked for** and press the page’s **Copy** button. If **Copy** fails inside **Preview**, the text stays selected and the page tells you to press Ctrl+C or Cmd+C.

Your changes stay while you go back to the chat or open the **Threads** tab and return by the **Files** tab. Going back to the file list, opening another file, or pressing **Open** or **Decide** on a card in the project chat starts the page fresh, so the update has to be saved first.

Click **Back beside the conversation**, paste the copied text into the project chat, and send this message with it. Cowork may show the long paste as an attached file. That is fine.

> Have the builder save this update in awards.json and rebuild application-desk.html from it. Then give the checker this pasted update and have it check both again to confirm they hold that exact change. Then ask for my approval.

An approval for `application-desk.html` will come, so leave it alone wherever it shows, in an agent’s thread or in the project chat, until every check in “Check the result yourself” is done. Reading the thread is fine. If a small approval card shows in the project chat, do not press its **Open** or **Decide**, because both empty the page in **Preview**. Do not send another message in the project chat or in the thread that is asking while the approval is waiting, because that can remove it. If something looks wrong, wait and use **Send back** on the approval card when you answer it.

Wait until the builder saves `awards.json` and rebuilds `application-desk.html`, and the checker finishes checking both files. Open the **Threads** tab and go back to the list if needed. Read the checker’s latest report on your update, not an earlier one, either in a thread for that job or further down in an earlier thread.

If the report is in neither place yet, wait and check again later before you answer the approval. There can be two reports on the update if the builder fixed something and the checker checked again, so wait until any fixes are finished before you open the desk again, because this is the version you check and approve.

The open desk does not update by itself and still shows your own mark, so go back to the file list in **Files** and open `application-desk.html` again in **Preview** to check that it shows **asked for** from the saved file. Going back to the file list is safe now because the update is saved.

Next, check the rebuilt desk and the saved files against the notice pictures and the answer key.

Result: With our files, `awards.json` is identical to the pasted desk update, and the rebuilt `application-desk.html` shows the recommendation letter as **Asked for**. Only that paper’s state changed from the first version.
Picture: The rebuilt `application-desk.html` in **Preview**, showing Ellerby Scholarship with the recommendation letter marked **Asked for**.

## Check the result yourself

If `pages/award-1.png` and `pages/award-2.png` are not in **Files** yet, reload the browser page first, which is safe because no unsaved changes remain on the desk. Next open `application-desk.html` in **Preview** and note the deciding line on the notice that ruled out an award, its printed line number, and both deadlines. Then open `pages/award-1.png` and `pages/award-2.png` in **Files**, which empties the desk, and check your notes against the pictures.

[answer key]

Open `application-desk.html` again from **Files**, then open `scholarship-desk-answer-key.csv` outside Cowork, alongside your project, and compare every condition, quote, printed line number, paper and deadline against `application-desk.html` first. Opening `awards.json` empties the desk, so only after that open `awards.json` in **Files** and compare the answer key against it.

Cowork does not send the request or submit an application, so you do both yourself. A status of `to confirm` does not mean eligible, because the organization decides. The papers for both awards go in on paper.

- With our files, `application-desk.html` is 23,778 bytes after the update, one file that loads nothing from outside, and its data matches `awards.json`.
- Every condition quote stands on its printed line, and permanent home address stays marked unknown after the update.
- The received by deadline at line 15 prints a time and time zone, the postmarked by deadline at line 10 prints neither, and the page ignores today’s date.
- `letter-request.md` names Ellerby Scholarship and its deadline, uses only facts from the student’s files, leaves the teacher open and was not sent.
- All 9 conditions, 5 papers and 2 deadlines match `scholarship-desk-answer-key.csv`, with only the recommendation letter’s state changed after the update.

At **Full size**, click **Back beside the conversation** to bring the project chat into view. Even if the **Threads** tab shows an orange dot, the approval usually sits right above the message box on a card with **Approve** and **Send back**. Read it first and check that it is about `application-desk.html`. Choose **Approve** if every check is right, or **Send back** if one fails and say what differed.

If that card is not there, open the **Threads** tab, and if a thread is already open, click the **Back to Threads** arrow beside its name to return to the list. Look under **Needs you** for a thread whose card has those two buttons. An entry named **Coordinator** means the approval waits in the project chat, and clicking it only leads back there. A card with only **Reply in words** and **Done** is not the approval and needs no answer.

After **Approve**, the chat shows “Approved” and no files change. After **Send back**, a box asks “What should it do instead? (optional)”, the agent makes the change, and once a new card comes, go back to the file list in **Files**, open `application-desk.html` again, and repeat the checks before choosing.

You can use this same setup with your own files. Start a new project so you do not overwrite the first result and Rhea’s sample files.

Because each agent is saved for one project under **Kept for**, save both agents again for the new project before the first message, and make any changes to their instructions while saving them. For both, repeat all the settings you used in the first step, with only **Kept for** changed to the new project.

Make sure you set **May** to **Read, change files and run commands**, because a new agent starts at **Only read the project** and can’t build or save anything.

Change `award-1.pdf` and `award-2.pdf` in both agents’ instructions, and “these two notices” in the first message, if your count or file names differ. The desk handles only branch, enrollment, GPA, credits and home conditions, and only received and postmarked deadlines, so add anything else such as family income, an essay or an online form to both agents’ instructions.

Then attach your own `student-record.md`, `documents.md` and PDF notices of one page each to the first message itself. Scans, photos, Word files, web pages and longer notices have no sample files.

Check the desk directly against your own notices, because `scholarship-desk-answer-key.csv` fits only our sample files. We tested only our sample files, never another student’s record or notices.

Picture: `application-desk.html` in **Preview**, showing Tarrowby Award and its **Postmarked by** deadline.

## Sources

- The student record, the document list, the two notices, the answer key and the two agents' instructions | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
