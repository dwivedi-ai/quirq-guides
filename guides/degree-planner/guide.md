---
number: S17
topic: Jobs and college
title: Plan your degree two ways
card: Compare two ways to finish a major, drop one course to see what moves, and check the rules behind each shift.
row: Plan a major two ways, drop one course, and check why courses move.
promise 1: Compare a faster route and a lighter route to finish a major, built straight from the catalogue rules.
promise 2: You keep an offline planner page that replans when a course drops and explains each move with its rule.
search: degree planner college major courses prerequisites credits schedule faster lighter catalogue rules builder checker
simulated: The chat in the film is an example we wrote, while the app and its results are real. Your own agents will word things differently.
made up: Rhea Tolland, Quillmere College, its course catalogue and her course history are invented.
example: /examples/degree-planner/
answer key: degree-planner-answer-key.csv
agents: builder.txt, checker.txt
status: ready
published: 2026-12-29
card picture: An invented plan of four terms. CIVL 320 is taken out of Spring 2027 and moves to Spring 2028, and CIVL 420 moves to Fall 2028.
---

## Save the two agents

You’ll get a planner page showing two ways for Rhea Tolland to finish her remaining six major courses, and save both routes as `plan.json` with whichever course you took out, if any. First create a project in Cowork and name it, for example **Degree planner**. The agent form can only list a project that already exists. Unzip `degree-planner-starter.zip`.

In **Automations → Agents**, choose **Create agent** for each of the two agents: builder and checker. Their files are `agents/builder.txt` and `agents/checker.txt` in `degree-planner-starter.zip`. Copy **Name**, **What it’s for** and **Instructions** from each file into the matching fields. If a field goes empty while you fill in the form, paste it again before you save.

[agents]

For each agent, leave **Runs on** and **Model** at **Default**, and set **Thinking** to **high**. If the form has no **Thinking**, reload the browser page and open the form again. Change **May** from **Only read the project** to **Read, change files and run commands**, and change **Kept for** from **Every project** to the project by its name. Then choose **Save**.

Keep `degree-planner-answer-key.csv` outside your Cowork project for good, and open it outside Cowork only after `plan.json` is saved. Do not attach it, even without sending it, because Cowork stores an attached file in the project at once.

Result: Both the builder and the checker are saved under **Automations → Agents**, with **Runs on** and **Model** at **Default**, **Thinking** at **high**, **May** at **Read, change files and run commands**, and **Kept for** set to your project’s name.
Picture: The builder’s agent form, filled in with **Thinking** at **high**, **May** set to “Read, change files and run commands”, and **Kept for** set to **degree-planner only**.

## Ask for the planner

Attach only `catalogue.md` and `course-history.md` in the project chat and send this message with them.

> Save both attached files in the project under their own names, without changing them. Have the builder save the catalogue's rules and courses with their pages in rules.json, work out the two routes Rhea wants, and build degree-planner.html. Only after the builder has finished, have the checker test both plans against every rule from catalogue.md itself. Leave each agent's model and thinking as I set them.
>
> Once the checker is satisfied, hand over the page for me to try.

The builder writes `rules.json`, builds `degree-planner.html` and fixes anything the checker reports. The checker reads `catalogue.md` and `course-history.md` afresh, works out the plans its own way and never edits the page. Neither agent opens the page. You try it, using the short list the agents hand over.

Result: You should now have `rules.json` with 5 catalogue rules and 15 courses, and `degree-planner.html` as one file of 32,479 bytes that loads nothing from outside. With our files, the faster route finishes Spring 2028 and the lighter route finishes Fall 2028.
Picture: The checker’s report in its thread, saying that all 14 plans keep every rule and finish as early as they can.

## Compare both routes

The project chat shows only the first line of an agent’s report. The full report, with any figures, count, list or answer in it, is in that agent’s own thread. Your messages stay in the project chat, while question and approval cards can also show in the agent’s own thread. Open the **Threads** tab.

**Threads** is the first tab in the panel on the right, and at **Full size** all the tabs show. Beside the chat it can be out of sight, and then the **Threads** button at the top of the project chat, with a speech bubble on it, opens the same list. If a thread is already open there, the **Back to Threads** arrow beside its name goes back to the list. Cowork writes a job title for each thread instead of the agent’s name, so find a thread by the job its title names. A finished thread is usually under **Done**, a heading in the list that can be folded, so open **Done** if it is folded. If it is not there, look under **Needs you**.

Wait until the project chat hands over the page, which happens once the checker has finished and any fixes are made and checked again. Seeing `degree-planner.html` in **Files** does not mean it is ready, because an open page does not update when it is rebuilt. Going back to the file list to reopen it clears what you did on it.

Only then open the thread with the builder’s report in the **Threads** tab and read the latest report, because an earlier one can list problems that have since been fixed. It can be further down in the same thread or in a new one. Read the short list at the end of it first.

A new file can be missing from **Files** until you reload the browser page, which clears what is open in **Preview**. If `degree-planner.html` is not in **Files** yet, reload only once the project chat has handed it over and while nothing unsaved is on the page. After a reload, Cowork can open on **Workspace**, where you choose your project again.

Then open `degree-planner.html` from the **Files** tab in **Preview** and click **Full size**.

Compare the faster route and the lighter route side by side. Notice each route’s finishing term and the credit load in each term. The catalogue sets its own term limit, and the lighter route adds Rhea’s own lower limit from `course-history.md`. Check that the page treats Rhea’s limit as her choice, not a catalogue rule.

The planner uses only this static catalogue, with no live timetable and no free places. It covers only the major’s courses, not the rest of the degree, so finishing means finishing the major rather than graduation. A college adviser has the last word.

Result: With our files, the faster route runs Spring 2027 (6 credits), Fall 2027 (9 credits) and Spring 2028 (4 credits), finishing Spring 2028. The lighter route runs Spring 2027 (6 credits), Fall 2027 (6 credits), Spring 2028 (4 credits) and Fall 2028 (3 credits), finishing Fall 2028. Under **Faster**, the page says “Catalogue limit: 9 credits a term (Rule 4, page 1)”. Under **Lighter**, it says “Rhea’s own limit: 6 credits a term (not a catalogue rule)”.
Picture: `degree-planner.html` at **Full size** with both routes side by side as the page opens, **Faster** finishing Spring 2028 and **Lighter** finishing Fall 2028.

## Drop one course

Still in **Full size**, take out **Soil Mechanics** so it cannot be taken in the term it was planned for. Watch the planner recalculate both routes itself.

Look at how each route rearranges. Pick a course that moved to see its old term, its new term and the reason it shifted, including the catalogue rule and page number or the lighter route’s own limit. Write down its reason and its catalogue page number for the last check, because opening `catalogue.md` empties the page.

You can also try taking out a different course to see the planner work it out fresh, then set **Soil Mechanics** back as the dropped course if that is the plan you want to keep.

Result: With our files, taking **CIVL 320 Soil Mechanics** out of Spring 2027 moves Soil Mechanics to Spring 2028 in both routes. On the faster route, Foundation Design moves from Fall 2027 to Fall 2028 because of Rule 2 on page 1 (it needs Soil Mechanics passed with a C or better in an earlier term, and Rule 3 on page 1 says it runs in Fall only), so the faster route finishes Fall 2028. On the lighter route, the capstone moves from Spring 2028 to Spring 2029 because of Rhea’s own limit of 6 credits, not a catalogue rule (with Soil Mechanics, Spring 2028 would make 7 credits, over 6), so the lighter route finishes Spring 2029. Taking out another course also works: with **CIVL 310 Fluid Mechanics** out, both routes finish in Spring 2029.
Picture: `degree-planner.html` with Soil Mechanics taken out and Foundation Design selected in the faster route, showing Rule 2 on page 1 as the reason.

## Save the plan

Choose which course is taken out, if any, in `degree-planner.html` (both routes stay together in `plan.json`) and press the page’s **Copy** button. If **Copy** fails inside **Preview**, the text stays selected and the page tells you to press Ctrl+C or Cmd+C.

Do not open another file, go back to the file list or choose **Open** or **Decide** on a card in the project chat until `plan.json` is saved, because that empties the page. Click **Back beside the conversation**, which keeps your work, and paste the copied plan into the project chat. Send this message with it. Cowork may show the long paste as an attached file. That is fine.

> Save this plan as plan.json exactly as pasted. Then have the checker test plan.json against every rule in catalogue.md. Then ask for my approval of degree-planner.html.

An approval for `degree-planner.html` will come, so leave it alone wherever it shows, in an agent’s thread or in the project chat, until every check in “Check the result yourself” is done. Reading the thread is fine. If a small approval card shows in the project chat, do not press its **Open** or **Decide**, because both empty the page in **Preview**. Do not send another message in the project chat or in the thread that is asking while the approval is waiting, because that can remove it. If something looks wrong, wait and use **Send back** on the approval card when you answer it.

Wait until the checker finishes. Go to the **Threads** tab and back to the list to find the checker’s report on `plan.json`, which may be in a new thread or further down in its earlier one. If it is in neither place yet, go on and look again later, before you answer the approval. Back in **Files**, the planner is still open, so return to the file list to open `plan.json` and check it is there. That empties the planner, which is fine because the plan is saved by then. If `plan.json` is missing, reload only once the checker’s report says it is saved.

Result: You should now see `plan.json` saved in **Files**, identical to the text you copied from the page. In our check, every rule holds in both routes of `plan.json`, and both finish as early as they can with Soil Mechanics taken out of Spring 2027: faster finishes Fall 2028 and lighter finishes Spring 2029.
Picture: The checker’s report in its thread, saying that every rule holds in both routes of `plan.json`.

## Check the result yourself

Open `catalogue.md` in **Files** and find the rule and page behind why Foundation Design moved (Rule 2 on page 1). Check that the page showed the same rule and page number. Do not reopen `degree-planner.html` expecting your choice to still be there, because opening another file clears what was in **Preview**.

[answer key]

Open `degree-planner-answer-key.csv` and compare it with your saved `plan.json`. A plan that breaks no rule and finishes in the same term is also correct, even if it differs from the key. Check **Files** to confirm `plan.json` was saved, and keep the answer key out of the project.

- `degree-planner.html` is one file under 1 MB and loads nothing from outside.
- `rules.json` lists all 5 rules and 15 courses from `catalogue.md`, each with its right page number.
- `plan.json` holds `routes` with `faster` and `lighter`, each with `finishes` and `terms`, and `taken_out`, saved exactly as pasted.
- With our files, both routes in `plan.json` are the same as in `degree-planner-answer-key.csv`.
- With our files, taking Soil Mechanics out moves Foundation Design from Fall 2027 to Fall 2028 in the faster route because of Rule 2 on page 1, and moves the capstone from Spring 2028 to Spring 2029 in the lighter route because of Rhea’s own limit of 6 credits, not a catalogue rule.

This planner works only from this static catalogue, with no live timetable or free places, and covers only the major’s courses rather than graduation. A college adviser has the last word.

At **Full size**, click **Back beside the conversation** to bring the project chat into view. Even if the **Threads** tab shows an orange dot, the approval usually sits right above the message box on a card with **Approve** and **Send back**. Read it first and check that it is about `degree-planner.html`. Choose **Approve** if every check is right, or **Send back** if one fails and say what differed.

If that card is not there, open the **Threads** tab, and if a thread is already open, click the **Back to Threads** arrow beside its name to return to the list. Look under **Needs you** for a thread whose card has those two buttons. An entry named **Coordinator** means the approval waits in the project chat, and clicking it only leads back there. A card with only **Reply in words** and **Done** is not the approval and needs no answer.

After **Approve**, the chat shows “Approved” and no files change. After **Send back**, a box asks “What should it do instead? (optional)”, the agent makes the change, and once a new card comes, go back to the file list in **Files**, open `degree-planner.html` again, and repeat the checks before choosing.

To use your own degree, start a new project so `rules.json`, `degree-planner.html`, `plan.json`, `catalogue.md` and `course-history.md` aren’t overwritten.

Each agent is saved for one project, so save both agents again and pick the new project under **Kept for**. For both, repeat all the settings you used in the first step, with only **Kept for** changed to the new project.

Make sure you set **May** to **Read, change files and run commands**, because a new agent starts at **Only read the project** and can’t build or save anything. Make any changes to their instructions while you save them, before the first message.

Put your major’s rules and courses in `catalogue.md`. Copy the text in first from any PDF or web page, add headings like “Page 2”, and list each course’s code, title, credits, offered terms and what it needs first. Put your passed courses, grades, next term and lighter credit limit in `course-history.md`.

In the first message, change “the two routes Rhea wants” so it doesn’t name Rhea. The planner always makes one faster route and one lighter route, using your own credit limit for the lighter one. Drop one of your own remaining courses instead of Soil Mechanics.

If you have summer classes, change `summer terms` in the checker’s instructions. The instructions ask for `every rule`, but they don’t cover a choice between two courses, electives, two courses taken together, or courses that don’t run every year.

`degree-planner-answer-key.csv` fits only the sample files, so check each term against your own catalogue. No reader’s own files have been tried yet, and we tested only the sample files, 15 courses with 6 left to take.

Picture: `plan.json` open in **Files**.

## Sources

- The catalogue, the course history, the answer key and the two agents' instructions | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
