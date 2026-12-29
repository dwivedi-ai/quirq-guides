---
number: S09
topic: Research
title: Paper tracker
card: Compare two dated lists of arXiv papers, sort new, revised and unchanged entries, and check the totals by hand.
row: Compare two arXiv paper lists and check version changes.
promise 1: See which matching papers are new to the later list, revised or unchanged, with each address ready to copy.
promise 2: Keep both lists in memory and away from the agents, then check the totals against both CSVs and the answer key.
search: paper tracker arxiv csv research cs.ir retrieval baseline compare version new revised unchanged builder checker
simulated: The chat in the film is an example we wrote, while the app and its results are real. Your own agents will word things differently.
made up: Nothing about the papers is invented, only selected. The two lists’ format, the answer key and both agents’ instructions were made for this guide.
example: /examples/paper-tracker/
answer key: paper-tracker-answer-key.csv
agents: builder.txt, checker.txt
status: ready
published: 2026-12-29
card picture: Two dated lists of arXiv papers behind a search for retrieval, with the groups New, Revised and Unchanged.
---

## Save the two agents

You’ll make an offline paper tracker that compares two local arXiv CSV lists, sorts matching entries into new, revised and unchanged groups, and lets you inspect each versioned address. First create a project in Cowork and name it, for example **Paper tracker**. The agent form can only list a project that already exists. Unzip `paper-tracker-starter.zip`.

In **Automations → Agents**, choose **Create agent** for each of the two agents: builder and checker. Their files are `agents/builder.txt` and `agents/checker.txt` in `paper-tracker-starter.zip`. Copy **Name**, **What it’s for** and **Instructions** from each file into the matching fields. If a field goes empty while you fill in the form, paste it again before you save.

[agents]

For each agent, set **Thinking** to **high**. If the form has no **Thinking**, reload the browser page and open the form again. Change **May** from **Only read the project** to **Read, change files and run commands**, and change **Kept for** from **Every project** to the project by its name. Leave **Runs on** and **Model** at **Default**, then save.

Leave `paper-tracker-answer-key.csv` outside your Cowork project and open it only in “Check the result yourself”, after you have recorded your own notes. Do not attach it, even without sending it, because Cowork stores an attached file in the project straight away. Keep `cs-ir-to-22-dec.csv` and `cs-ir-to-29-dec.csv` outside the chat as well, because you will choose them inside the page yourself.

Result: You should now see builder and checker saved under **Automations → Agents**, each with **Thinking** set to **high**, **May** set to **Read, change files and run commands**, **Kept for** set to your project’s name, and **Runs on** and **Model** left at **Default**.
Picture: The builder’s agent form filled in, showing **Runs on** at **Default**, **Model** at **Default**, **Thinking** at **high**, **May** at **Read, change files and run commands**, and **Kept for** at **paper-tracker only**.

## Build the tracker

Send this message in the project chat with no files attached.

> Have the builder make paper-tracker.html, a page that compares two lists of arXiv papers which I choose inside the page. Leave each agent's model and thinking as I set them. Neither agent should look up papers or lists online, because I choose the files myself. Once the builder has finished, have the checker check paper-tracker.html, and have the builder fix anything the checker finds so the checker can look again. Once the checker is satisfied, give me the page to try. Do not ask for approval yet.

The builder creates `paper-tracker.html` with its comparison code kept separate from its buttons and boxes, runs that same code in Node on small invented lists, and fixes any problems the checker reports. The checker reads the page without editing it and checks the same code outside a browser using its own invented lists, including repeat IDs, a new ID at a later version, a version increase and bad data. Neither agent receives your two CSV lists, and neither agent opens the page in a browser. You try the page yourself, using the short list the agents hand over.

The project chat shows only the first line of an agent’s report, while the messages you send stay there. The full report sits in that agent’s own thread. Open the **Threads** tab first. **Threads** is the first tab in the panel on the right, and at **Full size** all the tabs show. Beside the chat it can be out of sight, and then the **Threads** button at the top of the project chat, with a speech bubble on it, opens the same list. If a thread is already open there, the **Back to Threads** arrow beside its name goes back to the list.

Cowork writes a job title for each thread instead of the agent’s name, so find a thread by the job its title names. A finished thread is usually under **Done**, a heading in the list that can be folded, so open **Done** if it is folded. Wait until the project chat gives you the page, after the checker finishes and any fixes have been checked again. If there is more than one report, read the latest one at the end of the checker’s thread or in a newer thread.

Once the chat gives you the page, check the **Files** tab. If `paper-tracker.html` is not listed there, reload the browser page. Reloading clears whatever is open in **Preview**, and after a reload Cowork can open on **Workspace**, where you choose your project again. Read the short list at the end of the checker’s latest report, open `paper-tracker.html` from **Files** in **Preview**, and click **Full size**.

Result: With our files, `paper-tracker.html` is one offline page of 23,383 bytes with none of the lists in it. All 9 of the builder’s checks and all 109 of the checker’s checks on invented lists passed. Neither agent opened the page in a browser, and the checker’s report ends with the short list for **Preview**.
Picture: The page as it opens, with **Earlier list** and **Later list** empty and “No baseline yet”.

## Read the first list

With `paper-tracker.html` open at **Full size** in **Preview**, look at the two list slots. Both lists in `paper-tracker-starter.zip` were made on 29 December 2026 from arXiv’s own records (with the API feed updated at 05:18:56 UTC), one with submissions of 22 December UTC and the other through the 29 December retrieval, and the page fetches nothing itself. The cutoffs are retrospective views rather than collection dates, and the later view covers only records already available at retrieval, not the whole day.

Use **Choose CSV** under **Earlier list** to choose `cs-ir-to-22-dec.csv` from your computer. In **Search titles by whole word**, type `retrieval`. The search matches one case-insensitive whole word in the title, with hyphens delimiting words. Choose **Save baseline** to save this filtered view in memory as the baseline.

The page has no expected totals and keeps your chosen list in memory only. Check the matching rows and their full plain-text source addresses before loading the next file. Links do not open inside **Preview**, so the page shows each full `https://arxiv.org/abs/` address as text with a **Copy** button.

Result: With our files, the page shows **Baseline 9**, along with the matching titles, versioned IDs, a row marked **Details** that shows more about that paper, and full plain-text source addresses with **Copy** buttons.
Picture: The earlier list loaded, "retrieval" typed, **Baseline 9** and the matching papers.

## Compare the next list

Keep `retrieval` in **Search titles by whole word**, so both views use the exact same filter. Use **Choose CSV** under **Later list** to choose `cs-ir-to-29-dec.csv` from your computer. Then choose **Compare lists** to run the comparison.

The tracker compares the retained rows of both filtered views by arXiv base ID, which is the part before the terminal version number. Repeated rows for the same base ID inside one file keep the highest numeric version. In the later view, a base ID absent from the baseline counts as new to this list regardless of its version number, the same base ID with a greater numeric version counts as revised, and the same version counts as unchanged. Any entry found only in the baseline stays in a separate group, with no claim that it was deleted. Changing the search word recomputes both views from the original lists in memory, and running the comparison again produces the same result.

Use **All**, **New**, **Revised**, **Unchanged** and **Baseline-only** to look at each group separately, and open entries with a click on the entry’s title or on the row marked **Details** to see the earlier and later versioned IDs, timestamps, title, categories and full plain-text source address. To open an address, use its **Copy** button and paste it into a separate browser outside **Preview**. If **Copy** cannot run in **Preview**, the address stays selected so you can press Ctrl+C or Cmd+C.

Write down the totals and the examples you want to check before you leave this page, because going back to the file list or opening another file clears what you loaded and compared in **Preview**.

Result: With our files, the page shows **Baseline 9 · Later 20**, with 11 new, 1 revised, 8 unchanged and 0 baseline-only. Two papers both carry version 2 in the later list. “Counterfactual Sparse Matching for Shift-Robust Retrieval in Camera Networks” (2612.36485) was in the earlier list as version 1 from 22 December and appears in the later list as version 2 from 23 December, so it is revised. “From Static Compression to Query-Adaptive Representation for Efficient Visual Document Retrieval” (2612.39255) was not in the earlier list at all and appears as version 2 (first submitted 23 December, updated 24 December), so it is new.
Picture: The revised paper opened, showing version 1 from the earlier list and version 2 from the later list side by side with their dates and the **Copy** button.

## Check the result yourself

Before returning to the chat, check your notes outside Cowork. Open `cs-ir-to-22-dec.csv` and `cs-ir-to-29-dec.csv` in a spreadsheet or text editor, pick one matching title from your notes, and match its arXiv base ID (the part before the terminal `v` and version number) across both files by hand. Confirm its earlier and later versions and dates.

[answer key]

Now open `paper-tracker-answer-key.csv` outside Cowork and compare your recorded totals and selected examples against it.

Return to **Preview** and click **Back beside the conversation** so you can send the next message in the chat. Keep your notes outside Cowork rather than copying them into the chat, because the agents are not meant to see what is in your lists. Send this message in the project chat and wait without sending any other message while it is being worked on or while the approval waits, because another message can remove the approval.

> Have the checker finish the code check on the saved paper-tracker.html. If anything is left, have the builder fix it and have the checker look again. Once the checker is satisfied, ask me for my approval of paper-tracker.html.

Wait until the checker finishes and, if anything needed a fix, until the builder fixes it and the checker looks again. Open the **Threads** tab (or click the **Threads** button beside the chat) to read the checker’s latest report, going back with **Back to Threads** if another thread is open and checking under **Done** if needed. The checker never changes the page, only the builder does. If the builder rebuilt `paper-tracker.html`, the open copy does not change by itself, so go back to the file list in **Files** and open it again, which clears what was loaded in **Preview**.

Check these points before you answer the card:

- `paper-tracker.html` is one file under 1 MB that loads nothing from outside.
- In both CSV files, 2612.36485 (“Counterfactual Sparse Matching for Shift-Robust Retrieval in Camera Networks”) is `2612.36485v1` in `cs-ir-to-22-dec.csv` (22 December) and `2612.36485v2` in `cs-ir-to-29-dec.csv` (23 December).
- With our files, 11 new, 1 revised, 8 unchanged and 0 baseline-only match all 20 rows in `paper-tracker-answer-key.csv` (only the 20 papers of the later view, not all 75).
- A version 2 can be new or revised, and whether the base ID appears in the earlier list decides.
- The checker’s latest report has nothing left to fix, and neither agent opened the page in a browser.

At **Full size**, click **Back beside the conversation** to bring the project chat into view. Even if the **Threads** tab shows an orange dot, the approval usually sits right above the message box on a card with **Approve** and **Send back**. Read it first and check that it is about `paper-tracker.html`. Choose **Approve** if every check is right, or **Send back** if one fails and say what differed.

If that card is not there, open the **Threads** tab, and if a thread is already open, click the **Back to Threads** arrow beside its name to return to the list. Look under **Needs you** for a thread whose card has those two buttons. An entry named **Coordinator** means the approval waits in the project chat, and clicking it only leads back there. A card with only **Reply in words** and **Done** is not the approval and needs no answer.

After **Approve**, the chat shows “Approved” and no files change. After **Send back**, a box asks “What should it do instead? (optional)”, the agent makes the change, and once a new card comes, go back to the file list in **Files**, open `paper-tracker.html` again, and repeat the checks before choosing.

You can use this same setup with your own files. Start a new project so you do not overwrite the first build or your sample notes. Because each agent is saved for one project under **Kept for**, save both agents again for the new project before sending the first message, and change their instructions while saving them if needed. For both, repeat all the settings you used in the first step, with only **Kept for** changed to the new project.

Make sure you set **May** to **Read, change files and run commands**, because a new agent starts at **Only read the project** and can’t build or save anything. Use two dated exports that share the same six columns and the same scope. Change the search word, time window, category and both agents’ instructions if your own exports differ. Check the results directly against your own CSV files, because `paper-tracker-answer-key.csv` fits only the sample files. Only our two sample lists were tried.

Picture: The comparison showing the five status buttons and their totals: **All 20**, **New 11**, **Revised 1**, **Unchanged 8** and **Baseline-only 0**.

## Sources

- cs.IR paper records | arXiv and the authors listed in SOURCES.txt | https://export.arxiv.org/api/query?search_query=cat:cs.IR&sortBy=submittedDate&sortOrder=descending&max_results=100 | CC0 1.0. Selected metadata and reconstructed version lists, 29 December 2026 UTC.
- The two list formats, answer key and agents’ instructions | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
