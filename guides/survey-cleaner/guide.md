---
number: S18
topic: Data
title: Clean a survey and keep the original
card: Review doubtful survey answers in an interactive page and save a clean copy beside the unchanged original.
row: Review doubtful survey rows and save a clean copy beside the original.
promise 1: Get clean survey data you can explain and a review page showing each doubtful row with its reason.
promise 2: You decide every fix while watching the average move, save the clean CSV, and keep the original file safe.
search: survey cleaner CSV data cleaning mixed units repeats average SHA-256 builder checker
simulated: The chat in the film is an example we wrote, while the app and its results are real. Your own agents will word things differently.
made up: The commute survey is sample data invented for this guide and nobody was surveyed.
example: /examples/survey-cleaner/
answer key: survey-cleaner-answer-key.csv
agents: builder.txt, checker.txt
status: ready
published: 2026-12-29
card picture: Rows of a commute survey. An answer of 1.5 hours becomes 90 minutes, and an answer of 40 has no unit.
---

## Save the two agents

You’ll end up with clean survey data you can explain, a review page showing each doubtful row with its reason, a comparison table, and the unchanged original file beside them. First create a project in Cowork and name it, for example **Survey cleaner**. The agent form can only list a project that already exists. Unzip `survey-cleaner-starter.zip`. The `commute-survey.csv` file inside it is sample data made for this guide, and nobody was surveyed.

In **Automations → Agents**, choose **Create agent** for each of the two agents: builder and checker. Their files are `agents/builder.txt` and `agents/checker.txt` in `survey-cleaner-starter.zip`. Copy **Name**, **What it’s for** and **Instructions** from each file into the matching fields. If a field goes empty while you fill in the form, paste it again before you save.

[agents]

For each agent, set **Thinking** to **high**. If the form has no **Thinking**, reload the browser page and open the form again. Change **May** from **Only read the project** to **Read, change files and run commands**, and change **Kept for** from **Every project** to the project by its name. Leave **Runs on** and **Model** at **Default**, then save.

Leave `survey-cleaner-answer-key.csv` unopened outside your Cowork project until `comparison.md` is saved, then open it outside Cowork in “Check the result yourself”. Never attach it in Cowork, even without sending it, because Cowork stores an attached file in the project straight away.

Result: You should now see both builder and checker saved in **Automations → Agents** with **Thinking** at **high**, **May** at **Read, change files and run commands**, **Kept for** set to your project, and **Runs on** and **Model** at **Default**.
Picture: The builder’s agent form filled in, with **Thinking** at **high**, **May** at **Read, change files and run commands**, **Kept for** showing **survey-cleaner only**, and **Runs on** and **Model** at **Default**.

## Make the review page

Attach only `commute-survey.csv` in the project chat and send this message with it.

> Save the attached file in the project as commute-survey.csv, unchanged. Have the builder look through commute-survey.csv for mixed units and possible repeats, list each doubtful row with its reason, and build survey-cleaner.html without changing commute-survey.csv. Have the checker check the list against commute-survey.csv. Have the builder fix anything the checker finds in the page without changing commute-survey.csv, and the checker check again. Once the checker is satisfied, give me the page to try. Leave each agent's model and thinking as I set them.

The builder inspects `commute-survey.csv`, builds `survey-cleaner.html`, and runs the page’s checking code on the CSV. The checker checks the doubtful rows and numbers its own way against `commute-survey.csv` and never edits the page. If the checker finds a problem in the page, the builder fixes it without changing `commute-survey.csv` and the checker checks again. Once the checker is satisfied, the project chat gives you the page to try. Neither agent opens the page in a browser. You try the page yourself, using the short list the builder hands over.


Result: With our files, `commute-survey.csv` stayed unchanged, and `survey-cleaner.html` is 25,335 bytes and loads nothing from outside. The builder’s list of doubtful rows and the checker’s own list matched each other, and both agents’ calculations matched the page’s.
Picture: `survey-cleaner.html` open in **Preview** before any choice, showing the doubtful rows in **Clear conversions**.

## Review the changes

The project chat shows only the first line of an agent’s report, so open the **Threads** tab first, before clicking **Full size**.

**Threads** is the first tab in the panel on the right, and at **Full size** all the tabs show. Beside the chat it can be out of sight, and then the **Threads** button at the top of the project chat, with a speech bubble on it, opens the same list. If a thread is already open there, the **Back to Threads** arrow beside its name goes back to the list. Cowork writes a job title for each thread instead of the agent’s name, so find a thread by the job its title names. A finished thread is usually under **Done**, a heading in the list that can be folded, so open **Done** if it is folded. If it is not there, look under **Needs you**.

Wait until the project chat gives you the page before opening `survey-cleaner.html`, because a file showing up in **Files** does not mean it is ready. An open page does not update when it is rebuilt, so opening it early means going back to the file list to open it again, which clears what you did on it. Once the project chat gives you the page, open the builder’s latest report, which can be further down in the same thread or in a new one, and read the short list at its end.

If `survey-cleaner.html` is still missing from **Files**, reload the browser page, because a new file can stay missing until you reload and reloading clears anything open in **Preview**. After a reload Cowork can open on **Workspace**, so choose your project again.

Then open `survey-cleaner.html` in Cowork’s **Preview**, click **Full size** to hide the chat and give the page more room, and go through that list.

Your choices are saved nowhere yet, so going back to the file list inside the **Files** tab, opening another file, or choosing **Open** or **Decide** on a card in the project chat starts the page fresh. Clicking the **Threads** tab and back to the **Files** tab keeps your choices, so you can look at the builder’s list again. Each doubtful row appears as it was typed, with the proposed change and its reason, grouped into clear conversions, possible repeats, and rows the file cannot settle. Leaving a row alone is always a choice. As you decide on each row, watch the before and after averages change side by side, along with how many answers each average covers and how many were left out.

Matching answers do not prove a repeat because the survey has no names or emails, so you are making a judgment. The clean average covers only answers that could be put into minutes and counts each person once, whether they travel two days a week or six. The page helps you decide, and it cannot tell you what somebody meant.

Result: You should now have a choice picked for each doubtful row, with **Before** unchanged and **After** updated to match. With our choices on the sample file, we converted all 13 hour rows, removed R020 and R087, kept both R061 and R088, read R026 and R081 as 40 min, and left R053 as typed. That kept **Before** at 25.18 from 96 answers and moved **After** to 32.72 from 93, leaving out 3 answers. Other choices give another **After**.
Picture: `survey-cleaner.html` open at **Full size** in **Preview** after making choices, showing **Not settled** and both averages.

## Save the clean copy

Press the page’s **Copy** button to copy the clean CSV text. If **Copy** fails inside **Preview**, the text stays selected and the page tells you to press Ctrl+C or Cmd+C.

Your choices stay while you go back to the chat to save the clean copy, and what clears the page next is opening `comparison.md`. Before you open another file, write down both averages with how many answers each covers, note the response numbers of any doubtful rows you left as typed, and save `commute-survey-clean.csv` first.

Click **Back beside the conversation**, paste the copied text into the project chat, and send this message with it. Cowork may show the long paste as an attached file. That is fine.

> Have the builder save the pasted text as commute-survey-clean.csv, exactly as pasted, without changing commute-survey.csv. Have the checker compare commute-survey-clean.csv with commute-survey.csv, check that each difference is a change the page offers for a doubtful row, save the table of differences with both averages and their counts as comparison.md, and ask for my approval.

An approval for `commute-survey-clean.csv` and `comparison.md` will come, so leave it alone wherever it shows, in an agent’s thread or in the project chat, until every check in “Check the result yourself” is done. Reading the thread is fine. If a small approval card shows in the project chat, do not press its **Open** or **Decide**. Do not send another message in the project chat or in the thread that is asking while the approval is waiting, because that can remove it. If something looks wrong, wait and use **Send back** on the approval card when you answer it.

Wait until `commute-survey-clean.csv` and `comparison.md` are saved and the checker finishes. If either file is missing from **Files** once the checker finishes, reload the browser page only after your averages, counts, and row notes are written down, then open `comparison.md` in **Files**. For the checker’s latest report on `comparison.md`, open the **Threads** tab, go back to the list, and check for a new thread or further down in its earlier thread. If that report is in neither place yet, go on and check again later.

Result: You should now see `commute-survey-clean.csv` and `comparison.md` in **Files**, with `commute-survey.csv` still unchanged. With our files and choices, `comparison.md` has 16 differing rows and both averages, and all 16 changes are ones the page offers.
Picture: `comparison.md` open in **Files**, showing the table of differences and both averages.

## Check the result yourself

Your clean copy is saved and compared by the checker, so you can open the answer key now.

[answer key]

Open `survey-cleaner-answer-key.csv` outside Cowork and compare it with `commute-survey-clean.csv` and the averages you wrote down, matching rows by response number because the key’s `line` column counts lines in the original. Some choices on the page are your own to make, and the answer key gives the averages for the answers it marks “fill unit”, whether you update all of those, only one, or none, without covering other unsettled answers or other choices. With our choices, R026, R081, R053, and the three pairs were our own judgment calls. Reading both 40s as 40 min matched the answer key’s “both 40s filled in” line, with **After** at 32.72 from 93 answers. Leaving both alone also matched the key at 32.56 from 91.

- `survey-cleaner.html` is one file under 1 MB and works offline without browser storage or pop-ups.
- `commute-survey-clean.csv` keeps the original columns, order, and response numbers, ends every answer the page changes in `min`, and leaves unsettled rows as typed.
- `comparison.md` lists every changed or removed row beside its reason, with the before and after averages and counts underneath.
- If your choices match one of the combinations in `survey-cleaner-answer-key.csv`, the averages and counts you wrote down match it too.
- With our files and our choices, 16 rows were changed or removed (14 changed and 2 removed), leaving 94 rows in `commute-survey-clean.csv`, **Before** at 25.18 from 96, and **After** at 32.72 from 93; other choices are right too if the table and your notes agree.

The checker checks that each difference between `commute-survey-clean.csv` and `commute-survey.csv` is a change the page offers, yet it cannot see what you chose, so compare `comparison.md` with your note. Because the page is cleared by now, open the **Threads** tab, go back to the list, and check the builder’s report on `survey-cleaner.html` from after any fixes for the full list of doubtful rows. It is not the builder’s latest report, since the clean copy came after it, and if the builder stayed in one thread it sits further up. The thread and `comparison.md` cannot be on screen together, though your own note outside Cowork can be compared with either.

Every doubtful row should be in `comparison.md` or in your note, except the kept row of a possible repeat unless it changed too, and no row you left as typed should appear in the table. Make sure the averages and counts underneath match yours and `commute-survey.csv` stayed unchanged.

With our choices, all 16 rows in `comparison.md` matched what we picked on the page, and both averages and counts matched our notes. R053, R061, and R088 did not appear in the table because we left them as typed.

Open a **Shell** with **+** and run `sha256sum commute-survey.csv` to check the original file’s fingerprint. A fingerprint is a code worked out from every character of a file, so changing even one character changes the code. It must match `396472f2b4baa7d194bb0b9313b2d72acf56eca8b93eb62ef0e990356af7b059`. A different code means `commute-survey.csv` in the project is no longer the original, so do not approve. An untouched copy is still in the folder you unzipped. With our finished files, running `sha256sum commute-survey.csv` printed the same code shown above.

The commute survey is sample data with no names or emails, so matching answers cannot prove a repeat. The clean average counts each included person once across answers with a clear unit in minutes.

At **Full size**, click **Back beside the conversation** to bring the project chat into view. Even if the **Threads** tab shows an orange dot, the approval usually sits right above the message box on a card with **Approve** and **Send back**. Read it first and check that it is about this work and not about something else that is waiting. Choose **Approve** if every check is right, or **Send back** if one fails and say what differed.

If that card is not there, open the **Threads** tab, and if a thread is already open, click the **Back to Threads** arrow beside its name to return to the list. Look under **Needs you** for a thread whose card has those two buttons. An entry named **Coordinator** means the approval waits in the project chat, and clicking it only leads back there. A card with only **Reply in words** and **Done** is not the approval and needs no answer.

After **Approve**, the chat shows “Approved” and no files change. After **Send back**, a box asks “What should it do instead? (optional)”, the agent makes the change, and once a new card comes, go back to the file list in **Files**, open both `commute-survey-clean.csv` and `comparison.md` again, and repeat the checks before choosing.

You can also try these steps with your own survey. Create a new project so you do not overwrite these files. Save both agents again for that project under **Kept for**, and update their instructions before the first message. For both, repeat all the settings you used in the first step, with only **Kept for** changed to the new project. Make sure you set **May** to **Read, change files and run commands**, because a new agent starts at **Only read the project** and can’t build or save anything.

Change `one_way_commute`, `response` numbers, and the `min` and `minutes` rules to match your columns and units. Your CSV file needs a number column, a unit column beside it, response numbers that number the answers, and answer times showing when each answer was sent. Remove any names and emails first, because the survey is copied into the page and its clean version is pasted into the chat.

A very large survey will not fit, because the page must stay under 1 MB. Attach your CSV with the first message, which saves your file as `commute-survey.csv`.

Since our answer key and printed code fit only the sample file, check `comparison.md` instead. Run `sha256sum commute-survey.csv` twice, right after the first message and again at the end, and make sure your two codes match each other, not the code printed above.

Only our sample `commute-survey.csv` was tried, and no other survey, unit, or column layout has been tested.

Picture: A **Shell** showing the printed fingerprint code for `commute-survey.csv`, matching the code printed on this page.

## Sources

- Commute survey, the answer key and the two agents' instructions | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
