---
number: S04
topic: Study
title: Past-paper explorer
card: Turn five exam PDFs into an offline explorer, inspect original pages and build a practice paper.
row: Search past papers by topic, view pages and build a practice paper.
promise 1: Search five past-paper PDFs by topic and wording, then view each question with its original exam page below.
promise 2: You keep an offline explorer that picks questions into custom practice papers with separate answer files.
search: past paper exam probability PDF search index topic marks practice paper explorer builder checker
simulated: The chat in the film is an example we wrote, while the app and its results are real. Your own agents will word things differently.
made up: Five invented end-of-year probability papers from 2022 to 2026, written for this guide and not from a real college or exam board.
example: /examples/past-paper-explorer/
answer key: past-paper-explorer-answer-key.md
agents: builder.txt, checker.txt
status: ready
published: 2026-12-30
card picture: A question from an invented 2024 exam paper beside a search for conditional probability, which finds it as question 4.
---

## Save the two agents

You’ll get a searchable offline explorer for five past papers, an index of every question, and a custom practice paper with its answers in a separate file. First create a project in Cowork and name it, for example **Past-paper explorer**. The agent form can only list a project that already exists. Unzip `past-paper-explorer-starter.zip`.

In **Automations → Agents**, choose **Create agent** for each of the two agents: builder and checker. Their files are `agents/builder.txt` and `agents/checker.txt` in `past-paper-explorer-starter.zip`. Copy **Name**, **What it’s for** and **Instructions** from each file into the matching fields. If a field goes empty while you fill in the form, paste it again before you save.

[agents]

For each agent, set **Thinking** to **high**. If the form has no **Thinking**, reload the browser page and open the form again. Change **May** from **Only read the project** to **Read, change files and run commands**, and change **Kept for** from **Every project** to the project by its name. Leave **Runs on** and **Model** at **Default**, then choose **Save**.

Leave `past-paper-explorer-answer-key.md` outside your Cowork project. You will open it on your own computer only in the last check, and you never attach or send it in the chat, because Cowork stores an attached file in the project straight away even without sending it.

Result: You should see both the builder and the checker listed in **Automations → Agents**, each with **Thinking** at **high**, **May** at **Read, change files and run commands**, **Kept for** set to your project folder with “only” (such as **past-paper-explorer only**), and **Runs on** and **Model** at **Default**.
Picture: The builder’s agent form filled in, showing **Thinking** at **high**, **May** at **Read, change files and run commands**, **Kept for** at **past-paper-explorer only**, and **Runs on** and **Model** at **Default**.

## Ask for the explorer

Attach the five PDFs (`paper-2022.pdf`, `paper-2023.pdf`, `paper-2024.pdf`, `paper-2025.pdf` and `paper-2026.pdf`) in the project chat and send this message with them.

> Save all attached files in the project under their own names, without changing them. Have the builder index every question in these five PDFs by year, number, page, topic and marks, and make past-paper-explorer.html. Once the builder has finished, have the checker count the questions by topic separately from the papers and check the index and code. If a question fits two topics, give it both. Leave each agent's model and thinking as I set them.
>
> Once the checker is satisfied, hand over past-paper-explorer.html to try.

The builder indexes every question, builds `past-paper-explorer.html`, saves a clear picture of every page of every paper in the `pages/` folder, runs the page’s search code on the index data and fixes any problems the checker finds. The checker reads the five papers separately to count the questions by topic, compares its counts and details with the index and never edits the page. Neither agent opens the page in a browser. The project chat shows only the first line of an agent’s report, while the messages you send stay there. To read an agent’s full report, open the **Threads** tab.

**Threads** is the first tab in the panel on the right, and at **Full size** all the tabs show. Beside the chat it can be out of sight, and then the **Threads** button at the top of the project chat, with a speech bubble on it, opens the same list. If a thread is already open there, the **Back to Threads** arrow beside its name goes back to the list. Cowork writes a job title for each thread instead of the agent’s name, so find a thread by the job its title names. A finished thread is usually under **Done**, a heading in the list that can be folded, so open **Done** if it is folded. If it is not there, look under **Needs you**.

Click one thread to read it, go back to the list, and open the other. Both agents can have more than one report by then, and an earlier one may list problems that were fixed later. Look for each agent’s latest report, which can be further down in the same thread or in a new one. Once the project chat gives you `past-paper-explorer.html`, use the short list at the end of the builder’s latest report to try the page yourself.

Result: You should have `paper-index.json`, `past-paper-explorer.html` and 20 color page pictures in `pages/`. Your agents may choose other names for the files and other labels on the page, and the project chat names the files they saved. With our files, the index holds 35 questions with no differences in questions, pages or marks, and `past-paper-explorer.html` is 692,150 bytes and loads nothing from outside.
Picture: The `past-paper-explorer.html` page as it opens in **Preview**, showing “35 of 35 questions” with nothing searched yet.

## Search the papers

Wait until the project chat gives you `past-paper-explorer.html`, because a file showing up in **Files** does not mean the checker has finished checking and any fixes are done. An open page does not update when it is rebuilt, so opening it early means going back to the file list to reopen it later, which clears what you did on it. In the **Threads** tab, go back to the list if the thread with the checker’s report is open, and open the thread with the builder’s latest report on building the explorer to read the short list before opening the page.

If `past-paper-explorer.html` is still missing from **Files** once the project chat gives it to you, reload the browser page before opening it, because a new file can stay hidden until you reload and reloading clears what is open in **Preview**. After a reload Cowork can open on **Workspace**, where you choose your project again. Open `past-paper-explorer.html` in Cowork’s **Preview** and click **Full size**.

Search for `conditional probability` and look through the matches. With our files, the search shows “12 of 35 questions” across all five years, and nine of them never use those words, including 2022 Question 3, 2024 Question 5 and 2026 Question 2.

Open one question from the results. With our files, open **2024 Question 5** and look at part (c) about the hallway bulb, which asks for a chance once something is already known without using the words “conditional probability”. Scroll down in the same panel to see its original page picture under the wording, so you can check the printed layout, symbols and marks directly.

Stay in `past-paper-explorer.html` at **Full size** for the next step.

Result: You should see the matching questions and their original page pictures below the wording. With our files, our own check in a browser found 12 matches (9 without the words) and opened **2024 Question 5**, where the page picture was clear.
Picture: The explorer showing the search for “conditional probability” with “12 of 35 questions” and **2024 Question 5** open with its original page.

## Build a practice paper

Still inside `past-paper-explorer.html` at **Full size**, pick six questions covering all five years. Check the total marks and the source list for your selection, then press the page’s **Copy** button. If **Copy** fails inside **Preview**, the text stays selected and the page tells you to press Ctrl+C or Cmd+C.

Your picks stay while you go back to the chat, or visit the **Threads** tab and return by clicking the **Files** tab. Going back to the file list inside **Files**, opening another file, or choosing **Open** or **Decide** on a card in the project chat starts the page fresh, so the practice paper has to be saved first.

Click **Back beside the conversation**, paste the copied list into the project chat and send this message with it. Cowork may show the long paste as an attached file. That is fine.

> Have the builder save this picked list as a practice paper, with the answers in a separate file. Once the paper is made, have the checker check the practice paper's answers. Then ask for my approval of past-paper-explorer.html.

An approval for `past-paper-explorer.html` will come, so leave it alone wherever it shows, in an agent’s thread or in the project chat, until every check in “Check the result yourself” is done. Reading the thread is fine. If a small approval card shows in the project chat, do not press its **Open** or **Decide**, because both empty the page in **Preview**. Do not send another message in the project chat or in the thread that is asking while the approval is waiting, because that can remove it. If something looks wrong, wait and use **Send back** on the approval card when you answer it.

Wait until both new files are saved in **Files** before opening anything else. If the practice paper or its answer file is missing once the builder has finished, reload the browser page, since your picked list is already sent in the chat and nothing is lost. Wait for the checker’s report on the practice paper’s answers in the **Threads** tab. It can appear below the older report in the thread from the earlier check, or in a new thread in the list, and going to the list and the thread keeps the page open. If it is in neither place yet, look in both again later.

Once you have read the checker’s report, check the result yourself in the next step.

Result: You should have a practice paper and a separate answer file saved in **Files**. With our files, our own six picks were 2022 Question 3 (page 2, 9 marks), 2023 Question 2 (page 2, 9 marks), 2024 Question 4 (pages 2 and 3, 11 marks), 2024 Question 5 (page 3, 9 marks), 2025 Question 4 (page 3, 8 marks) and 2026 Question 4 (page 3, 9 marks), totaling 55 marks in `practice-paper.md` and `practice-paper-answers.md`. If you pick other questions, your total marks and files will differ.
Picture: The saved `practice-paper.md` file open in **Files**.

## Check the result yourself

Make sure your practice paper and its answer file are already saved in **Files**, because opening a file in **Files** empties the explorer, though nothing is lost once both files are saved. In the **Threads** tab, go back to the list if needed and find the checker’s latest report with the topic counts from before the practice paper. If the checker went on in the same thread, that report is further up. Note the counts first, because the thread and the index file share the same panel and cannot be on screen together.

Then open `paper-index.json` in **Files** (or the index file the project chat named) to compare them, and note any question where the pages or marks differ, and any topic that does. With our files, nothing differed on questions, pages, marks or the 12 conditional probability questions, while the answer key uses other names for some topics, such as “counting” for “Permutations and combinations”. Open your own copy of the paper from the unzipped starter folder and check one question in your practice paper (2024 Question 4, on pages 2 and 3) to confirm the wording and marks match the paper.

Next, open the `pages/` folder in **Files**. If the picture you want is not listed yet, reload the browser page, which is safe now that your practice paper and its answer file are saved. The pictures in `pages/` are named by paper and page, so use the year and page from your source list to open the matching one and find that question on it. Because an agent made the pictures, your own copy of the paper stays the real check. Then open the answer key to check your index, topic counts and practice answers against it.

[answer key]

- `past-paper-explorer.html` is one file under 1 MB and works with no internet connection.
- The index records every question’s year, number, page or page range, topics and marks, and every page a question runs across; with our files, 2024 Question 4 shows pages 2 and 3 and is the only question over two pages.
- The practice paper holds six questions covering all five years (with our files, 55 marks across the six picks above, where all 17 parts match; other picks give different totals), and its separate answer file matches `past-paper-explorer-answer-key.md`.
- Search finds questions by topic even when the wording avoids the phrase. With our files, conditional probability matches the same 12 questions as in the key, 9 of them without using those words.

At **Full size**, click **Back beside the conversation** to bring the project chat into view. Even if the **Threads** tab shows an orange dot, the approval usually sits right above the message box on a card with **Approve** and **Send back**. Read it first and check that it is about `past-paper-explorer.html`. Choose **Approve** if every check is right, or **Send back** if one fails and say what differed.

If that card is not there, open the **Threads** tab, and if a thread is already open, click the **Back to Threads** arrow beside its name to return to the list. Look under **Needs you** for a thread whose card has those two buttons. An entry named **Coordinator** means the approval waits in the project chat, and clicking it only leads back there. A card with only **Reply in words** and **Done** is not the approval and needs no answer.

After **Approve**, the chat shows “Approved” and no files change. After **Send back**, a box asks “What should it do instead? (optional)”, the agent makes the change, and once a new card comes, go back to the file list in **Files**, open `past-paper-explorer.html` again, and repeat the checks before choosing.

The explorer covers only the papers you add and does not predict future exams. Indexing by topic is a judgment, so two people can classify the same question differently. These five PDFs contain selectable text; scanned papers and photos have not been tested. Because **Preview** opens one HTML file under 1 MB, the page pictures are saved in four shades of gray so every page fits inside the file.

You can run the same setup on your own past papers instead of ours. Start a new project first, because the same project would overwrite `past-paper-explorer.html` and any pictures in `pages/` from papers with the same names. Each agent is saved for one project, so save both again and choose the new project under **Kept for**. For both, repeat all the settings you used in the first step, with only **Kept for** changed to the new project.

Make sure you set **May** to **Read, change files and run commands**, because a new agent starts at **Only read the project** and can’t build or save anything. Make any changes to their instructions while saving them, before sending the first message. Use PDFs with selectable text. Our 20 pages fit, and more may need smaller pictures. Change `1100 pixels wide in four shades of gray` to the same new size in both agents’ instructions, or the checker will report a mismatch.

Outside math, change `full step-by-step solutions` in the builder’s instructions and `mathematical solutions` in the checker’s. If your papers do not print marks, look for `mark` in both sets of instructions and change every place it appears. Update “these five PDFs” in the first message, search for a topic from your own papers instead of “conditional probability”, and pick a number of questions that suits your papers instead of “six questions covering all five years”. Check your index and answers against your own mark schemes instead of `past-paper-explorer-answer-key.md`. Only the five sample probability papers, 20 pages in all, were tested, with no scans, other subjects or other layouts.

Picture: The `paper-index.json` index open in **Files**.

## Sources

- The five papers, the answer key and the two agents' instructions | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
