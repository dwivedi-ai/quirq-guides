---
number: S02
topic: Research
title: Reproduce a paper’s result
card: Run a raisin study in Python, build an offline lab to vary data splits, and check the accuracy yourself.
row: Check a paper’s accuracy claim in Python and an offline lab.
promise 1: Test a raisin study’s claim in Python, then build an offline lab to switch splits and the L2 penalty.
promise 2: You keep an offline raisin lab to inspect missed rows and a Python script to check one split in Shell yourself.
search: research paper reproduce logistic regression raisin csv accuracy folds splits cross validation l2 penalty scikit-learn python html lab builder checker
simulated: no
limit: UCI’s workbook was converted to CSV with values and row order unchanged. Files offers only Download for a PDF, so the builder saves page 8 as a picture.
example: /examples/reproduce-a-paper/
answer key: reproduce-a-paper-answer-key.csv
agents: builder.txt, checker.txt
status: ready
published: 2026-12-30
card picture: The raisin lab’s list of missed rows with row 101 picked, in front of the paper’s Table 6, where the LR accuracy is 85.22%.
---

## Save the two agents

You’ll test a raisin study’s claim in Python, build an offline lab to switch data splits and inspect missed raisin rows, and keep a script to check the accuracy yourself. First create a project in Cowork and name it, for example **Reproduce a paper**. The agent form can only list a project that already exists. Unzip `reproduce-a-paper-starter.zip`.

In **Automations → Agents**, choose **Create agent** for each of the two agents: builder and checker. Their files are `agents/builder.txt` and `agents/checker.txt` in `reproduce-a-paper-starter.zip`. Copy **Name**, **What it’s for**, and **Instructions** from each file into the matching fields. If a field goes empty while you fill in the form, paste it again before you save.

[agents]

For each agent, set **Thinking** to **high**. If the form has no **Thinking**, reload the browser page and open the form again. Change **May** from **Only read the project** to **Read, change files and run commands**, and change **Kept for** from **Every project** to the project by its name. Leave **Runs on** and **Model** at **Default**, then save.

Leave `reproduce-a-paper-answer-key.csv` outside your Cowork project the whole time, and open it on your own computer in the last step. Do not attach it at any point, even without sending it, because Cowork stores an attached file in the project straight away.

Result: You should now see both `builder` and `checker` under **Automations → Agents**, with **Thinking** set to **high**, **May** set to **Read, change files and run commands**, **Kept for** set to your project’s folder name and **only** (such as **reproduce-a-paper only**), and **Runs on** and **Model** at **Default**.
Picture: The builder’s agent form filled in, with **Thinking** set to **high**, **May** set to **Read, change files and run commands**, **Kept for** set to **reproduce-a-paper only**, and **Runs on** and **Model** at **Default**.

## Run the paper’s test

In the paper, the authors photographed 900 raisins from two varieties produced in Turkey: 450 Kecimen and 450 Besni. From the pictures, they took seven measurements of each raisin. They tested whether a model could tell the two varieties apart.

Attach only `raisin.csv` and `raisin-study.pdf` in the project chat, never `reproduce-a-paper-starter.zip`, UCI’s ZIP file, a spreadsheet, or an ARFF file, and send this message with them.

> Save all attached files in the project under their own names, without changing them. Have the builder try to reproduce the logistic regression accuracy in Table 6 of raisin-study.pdf, save page 8 as pages/page-8.png, run the study on raisin.csv, and save the splits, predictions, and comparisons. Then have the checker verify that work against raisin.csv and raisin-study.pdf and list what I should inspect in the source files. Use only the project's files and your own calculations, and do not look up results online. Leave each agent's model and thinking as I set them.

Expect a wait while `.venv` installs Python packages without an install approval prompt. With our files, `.venv` gets `scikit-learn` 1.10.0, `numpy` 2.6.0, `scipy` 1.18.1, `pandas` 3.1.2, `pypdfium2` 5.16.1, and `pillow` 13.0.0.

These terms come up in the reports. Logistic regression is a model that weights each measurement to predict which of two varieties a raisin belongs to. A fold is one slice of the data held back for testing while the model trains on all the other slices. The L2 penalty gently shrinks large weights so the model does not rely too heavily on any single measurement. Scaling puts unlike measurements on a common scale using the training group’s mean and standard deviation.

A random seed is a starting number that lets the same procedure repeat a shuffle. A split is one way of dividing all 900 raisins into the ten folds. For the split names, `ordered` keeps the file’s order within each variety without shuffling, and `seed-0` through `seed-19` are 20 fixed shuffles.

In our run, the project chat gave a short summary with the main figures and named the agents’ threads, where the full reports stay. Open the **Threads** tab. **Threads** is the first tab in the panel on the right, and at **Full size** all the tabs show. Beside the chat it can be out of sight, and then the **Threads** button at the top of the project chat, with a speech bubble on it, opens the same list. If a thread is already open there, the **Back to Threads** arrow beside its name goes back to the list.

Cowork writes a job title for each thread instead of the agent’s name, so find a thread by the job its title names. A finished thread is usually under **Done**, a heading in the list that can be folded, so open **Done** if it is folded. If it is not there, look under **Needs you**. Open the builder’s thread, then go back to the list to open the checker’s thread, to read their full reports on the study runs, the verification, and what to inspect in the source files. With our files, the first run stopped at the limit of 100 iterations and is kept separate, and the checker recalculated all 45 runs across all 21 splits, matching the builder’s predictions for every raisin.

Result: You should now see `pages/page-8.png`, `raisin-study.py`, `raisin-splits.json`, `raisin-predictions.csv`, and `raisin-comparisons.md` in **Files**. With our files, the 20 shuffles run from 86.11% (775) to 86.78% (781) with the L2 penalty on, and from 84.89% (764) to 86.22% (776) with the L2 penalty off. Keeping the L2 penalty on got more raisins right than turning it off in all 20 shuffles, by 2 to 14 raisins.
Picture: The checker’s report in its thread, showing the list of what to inspect in the source files.

## Check the paper’s claim

Once both agents have finished writing, if `raisin-comparisons.md` or `pages/page-8.png` is not in **Files** yet, reload the browser page, which is safe because there is no lab open yet; if Cowork opens on **Workspace** after reloading, choose your project again. Open `raisin-comparisons.md` first and write down the first result, any warnings (reading the saved warning text itself for the reason), and the final scaled settings before opening the picture, because you will see those final scaled settings again on the lab as our choices.

With our files, the first run gives 768 of 900 (85.33%), unfinished because nine of ten folds stopped at the 100-iteration limit, so it cannot be set beside the paper’s figure as a match. The final scaled settings (our choices, not from the paper) standardize each measurement on the nine training folds only and use solver `lbfgs`, tolerance `1e-8`, an iteration limit of 5,000, L2 penalty on at strength 1 or off, and no class weights.

Next, open `pages/page-8.png` in **Files** (because **Files** offers only **Download** for a PDF and does not display its pages), and find Table 6, the Accuracy row, and the LR column. Because an agent made that picture, open page 8 (printed page 207) of your own `raisin-study.pdf` in the unzipped folder outside Cowork, compare the table number, the headings, and that number in both, and write down the printed number before you leave the paper. The paper prints 85.22% (Çınar, Koklu, and Taşdemir, 2020).

The paper says that it grouped the rows at random into ten parts. It does not give which row went where, the random seed, the exact splitting procedure, or the scaling, penalty, solver, tolerance, and iteration limit, so the authors’ exact groups cannot be recovered. Every extra choice in the Python runs is ours, and the lab will use the choices from the final scaled runs later.

Result: With our files, `pages/page-8.png` matches page 8 of `raisin-study.pdf`, and Table 6’s Accuracy row in the LR column reads 85.22%.
Picture: `pages/page-8.png` open, at Table 6, the Accuracy row, and the LR column.

## Build the raisin lab

Send this second message in the project chat with no attachments.

> Have the builder make raisin-check.py and raisin-lab.html from the saved settings and groups. Then have the checker compare both files against fresh Python fits of its own and report any differences or other problems. Have the builder fix them and the checker check again, and have the checker list what I should look at in Preview. Use only the project's files and your own calculations, and do not look up results online. Then ask for my approval of raisin-lab.html.

An approval for `raisin-lab.html` will come, so leave it alone wherever it shows, in an agent’s thread or in the project chat, until every check in “Check the result yourself” is done. Reading the thread is fine. If a small approval card shows in the project chat, do not press its **Open** or **Decide**, because both empty the page in **Preview**. Do not send another message in the project chat or in the thread that is asking while the approval is waiting, because that can remove it. If something looks wrong, wait and use **Send back** on the approval card when you answer it.

Neither agent opens `raisin-lab.html` in a browser. First, the builder creates `raisin-check.py` and `raisin-lab.html` from `raisin-comparisons.md` and `raisin-splits.json`, runs `raisin-check.py`, and compares the lab’s JavaScript calculation against Python outside a browser. Next, the checker reads the saved settings and repeats two scaled cases on its own in Python: `ordered` with the L2 penalty `off`, and `seed-0` with it `on`. It also compares row predictions and `raisin-check.py` outputs, runs the lab’s JavaScript calculation outside a browser, and reads the page’s code before listing what to look at in **Preview**.

Before opening `raisin-lab.html`, open the **Threads** tab to read the builder’s report on making `raisin-check.py` and `raisin-lab.html`, then go back to the list to read the checker’s report on its fresh fits and the list for **Preview**. If the builder fixed problems and the checker checked again, read the checker’s latest report from after any fixes, because earlier findings may have been fixed. Each agent’s report may sit further down in its earlier thread or in a new thread in the list.

If a report is in neither place yet, go on with anything that does not depend on it and check again later, though opening `raisin-lab.html` does depend on the checker’s latest report. With our files, `raisin-lab.html` is 190,333 bytes, gives the same prediction for every raisin as the builder’s saved Python runs across all 42 scaled cases, and agrees with `raisin-check.py` on the five figures; for `ordered` with L2 `off` and `seed-0` with L2 `on`, the checker also made fresh Python fits of its own, and they agree. In our run, the checker found two small display problems on the page, the builder fixed them, and the checker’s second check found nothing left to fix.

Result: You should now have `raisin-check.py` and `raisin-lab.html` in **Files**, the final list for **Preview** in the **Threads** tab, and an approval waiting for `raisin-lab.html`, which in our run came in the project chat.
Picture: The checker’s report in its thread, showing the list for **Preview**.

## Try the raisin lab

Wait to open `raisin-lab.html` until the checker has checked any fixes and its latest report ends with the list for **Preview** and leaves nothing for the builder to fix. A file showing up in **Files** is not enough, because an open page does not update when it is rebuilt and opening it again clears what was chosen on it. You also need the checker’s final list before opening the lab, because the next step follows it. Once that report is ready, reload the browser page only if `raisin-lab.html` is not in **Files** yet, which is safe because nothing has been chosen on the lab yet. Then open it from **Files** in **Preview** and click **Full size**. Neither agent opens the lab in a browser, so you try it.

Follow the checker’s list in order: choose a split, inspect a missed raisin’s row number, fold, actual variety, and predicted variety, and write down the split, the penalty, that row number, its fold, its actual and predicted variety, and the figures before changing either control, because that raisin may no longer be a mistake afterward. Then change only the split, change only the L2 penalty, and compare the displayed accuracy with the paper’s 85.22%.

With our files, choosing `seed-3` with the L2 penalty on gives 775 of 900 (86.11%, 53 Kecimen and 72 Besni errors) with row 101 missed in fold 9 as Actual Kecimen, Predicted Besni; changing only the split to `seed-17` gives 781 of 900 (86.78%, 52 and 67 errors) with row 101 predicted correctly in fold 8; and changing only the L2 penalty to `off` gives 776 of 900 (86.22%, 56 and 68 errors) with row 101 missed again.

Opening another file, going back to the file list, reloading, or choosing **Open** or **Decide** on a card in the project chat resets the lab, so afterward open `raisin-lab.html` from **Files** again and pick your settings again. Coming back through the **Files** tab from **Threads** or a Shell does not reset the lab, and to return to the chat without resetting it, click **Back beside the conversation**; nothing on `raisin-lab.html` needs to be saved.

Result: With our files, all five things on the list worked in our own browser.
Picture: The raisin lab with `seed-3` and the L2 penalty on, 775 of 900, and row 101 picked and missed, with the paper’s 85.22% on the page.

## Check the result yourself

In `raisin-lab.html`, pick `seed-0` with the L2 penalty `on`, and write down the correct count, the total, the accuracy, and the mistakes for each actual variety. Choose **Back beside the conversation** if you are still in **Full size**, open a **Shell** with **+**, and run this command from the project’s main folder:

`.venv/bin/python raisin-check.py seed-0 on`

Write down what it prints, and when you want to look at the lab again, switch back through the **Files** tab, which keeps the lab as it was while Shell and Preview take each other’s place in the panel. With our files, `raisin-check.py seed-0 on` prints a small table showing “correct 780”, “total 900”, “accuracy 86.67%”, “Kecimen errors 51”, and “Besni errors 69”, and the lab shows the same five figures.

[answer key]

Next, open `reproduce-a-paper-answer-key.csv` outside Cowork, find the row with `split` equal to `seed-0` and `l2` equal to `on`, and compare `correct`, `total`, `accuracy_pct`, `kecimen_errors`, and `besni_errors` with both sets of notes. With our files, the `seed-0`, `on` row in `reproduce-a-paper-answer-key.csv` shows the same five figures (`780`, `900`, `86.67`, `51`, and `69`).

- `raisin-lab.html` is one self-contained file under 1 MB and works offline.
- The paper says that rows were grouped at random into ten parts, without saying which row went where, and `raisin-lab.html` states that along with which settings are ours.
- Confirm that `raisin-lab.html` and `raisin-check.py` give the same counts for `seed-0` with the L2 penalty `on`. With our files, both give 780 of 900 correct (86.67%), with 51 Kecimen errors and 69 Besni errors.
- Confirm that the answer key row for `seed-0` and `on` shows the same numbers. With our files, the `seed-0`, `on` row in the answer key shows the same five figures.

Matching totals alone do not prove that the groups or the predictions for single raisins are the same, and if any numbers differ, that needs looking into. Seeing how much accuracy shifts across splits shows a plausible source of variation, while neither a match nor a difference identifies the authors’ groups or proves why any gap exists between our result and 85.22%.

This setup suits logistic regression on a small table with two varieties, while other methods need rewritten instructions, and a new project lets the saved file names stay without the agents overwriting your first result. Because **Kept for** ties each agent to one project, save both again for the new project before the first message, updating the input file names, table, and page number there and in both instructions, plus the measurements, label column, variety names, metric, evaluation settings, and row counts in the instructions.

For both, repeat all the settings you used in the first step, with only **Kept for** changed to the new project. Make sure you set **May** to **Read, change files and run commands**, because a new agent starts at **Only read the project** and can’t build or save anything. Keep `raisin-lab.html` under 1 MB, and note that our answer key covers only our files. Only this raisin study and `raisin.csv` were tried.

At **Full size**, click **Back beside the conversation** to bring the project chat into view. Even if the **Threads** tab shows an orange dot, the approval usually sits right above the message box on a card with **Approve** and **Send back**. Read it first and check that it is about `raisin-lab.html`. Choose **Approve** if every check is right, or **Send back** if one fails and say what differed.

If that card is not there, open the **Threads** tab, and if a thread is already open, click the **Back to Threads** arrow beside its name to return to the list. Look under **Needs you** for a thread whose card has those two buttons. An entry named **Coordinator** means the approval waits in the project chat, and clicking it only leads back there. A card with only **Reply in words** and **Done** is not the approval and needs no answer.

Before approving, because nothing in the project’s files confirms the CC BY 4.0 license named on `raisin-lab.html`, you can check UCI’s dataset page at https://doi.org/10.24432/C5660T for the data’s license and the journal’s general statement at the foot of the article’s page at https://dergipark.org.tr/en/pub/gmbd/article/777134 saying that it publishes open access articles under CC BY 4.0.

After **Approve**, the chat or thread where you approved shows “Approved” and no files change. After **Send back**, a box asks “What should it do instead? (optional)”, the agent makes the change, and once a new card comes, go back to the file list in **Files**, open `raisin-lab.html` again, and repeat the checks before choosing.

Picture: A **Shell** showing the five figures printed by `raisin-check.py seed-0 on`: 780 correct, 900 total, 86.67 accuracy, 51 Kecimen errors, and 69 Besni errors.

## Sources

- Classification of Raisin Grains Using Machine Vision and Artificial Intelligence Methods, Table 6 | İlkay Çınar, Murat Koklu and Şakir Taşdemir, Gazi Journal of Engineering Sciences 6(3), 2020 | https://doi.org/10.30855/gmbd.2020.03.03 | CC BY 4.0. Original PDF unchanged.
- Raisin | Çinar, İ., Koklu, M., and Tasdemir, S., UCI Machine Learning Repository, 2020 | https://doi.org/10.24432/C5660T | CC BY 4.0. Workbook converted to CSV, values and order preserved.
- The answer key and the two agents’ instructions | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
