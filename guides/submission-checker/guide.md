---
number: S05
topic: Code
title: Check a Python project before submitting
card: Test a Python project in a fresh setup, make a reusable checker page, and pack a clean submission ZIP.
row: Test a Python project cleanly and keep a reusable offline checker page.
promise 1: Check that a Python project installs and runs from a clean setup, not just on the computer where you wrote it.
promise 2: You keep a small offline page that checks imports against requirements.txt for other Python projects too.
search: Python submission checker requirements.txt venv clean environment imports pip ZIP builder checker
simulated: no
made up: The café project, its iced coffee sales data and its chart are invented.
example: /examples/submission-checker/
answer key: submission-checker-answer-key.csv
agents: builder.txt, checker.txt
status: ready
published: 2026-12-30
card picture: The first line of chart.py imports matplotlib, beside a requirements.txt that names numpy and pandas, with matplotlib marked missing.
---

## Set up the project

You’ll test a Python project in a new Python environment, keep an offline page that checks its imports against `requirements.txt`, and pack a clean `submission.zip`. A project can run on its author’s computer and still stop somewhere else, because a library was already installed there.

First create a project in Cowork and name it, for example **Submission checker**. The agent form can only list a project that already exists. Unzip `submission-checker-starter.zip` on your computer.

In **Automations → Agents**, choose **Create agent** for each of the two agents: builder and checker. Their files are `agents/builder.txt` and `agents/checker.txt` in `submission-checker-starter.zip`. Copy **Name**, **What it’s for** and **Instructions** from each file into the matching fields. If a field goes empty while you fill in the form, paste it again before you save.

[agents]

For each agent, leave **Runs on** and **Model** at **Default**, and set **Thinking** to **high**. If the form has no **Thinking**, reload the browser page and open the form again. Change **May** from **Only read the project** to **Read, change files and run commands**, and change **Kept for** from **Every project** to the project’s name. Then choose **Save**.

Leave `submission-checker-answer-key.csv` outside your Cowork project, and open it on your computer only in “Check the result yourself”, after you run both commands in `second-try` and while the page’s list is still open. It isn’t in the starter ZIP, and you never attach it, even without sending it, because Cowork stores an attached file in the project straight away.

Result: Both agents are saved in **Automations → Agents** with **Runs on** and **Model** at **Default**, **Thinking** at **high**, **May** set to **Read, change files and run commands**, and **Kept for** showing “submission-checker only”.
Picture: The checker’s agent form with **Runs on** and **Model** at **Default**, **Thinking** at **high**, **May** set to **Read, change files and run commands**, and **Kept for** showing “submission-checker only”.

## Run the first try

Cowork doesn’t take a ZIP as an attachment, so attach the project’s six files from the unzipped folder one by one in the project chat: `README.md`, `run.py`, `demand.py`, `chart.py`, `cafe_sales.csv` and `requirements.txt`. Send this message with them.

> Save all six attached files in the project under their own names, unchanged, because the code loads the others by name. Have the builder pack them as submission.zip. Once the builder has finished, have the checker unpack submission.zip into an empty folder with a new Python environment, run the README's two commands there and report exactly what happens. Leave each agent's model and thinking as I set them. Here and in every thread, do not review the files or suggest any problem, cause or fix until I have looked for myself, though the checker should still show the exact output in full. Pass that request on to any thread you start.

The builder packs the six files into `submission.zip`, and only after it finishes does the checker unpack that ZIP into an empty folder with a new Python environment and run the two commands from `README.md`. Installing the libraries in the new environment takes a while, so expect a wait. The checker never edits a file. In our run the project chat gave the result and the error itself, and the full report is in the thread all the same, so open the **Threads** tab.

**Threads** is the first tab in the panel on the right, and at **Full size** all the tabs show. Beside the chat it can be out of sight, and then the **Threads** button at the top of the project chat, with a speech bubble on it, opens the same list. If a thread is already open there, the **Back to Threads** arrow beside its name goes back to the list.

Cowork writes a job title for each thread instead of the agent’s name, so find a thread by the job its title names. A finished thread is usually under **Done**, a heading in the list that can be folded, so open **Done** if it is folded. If it is not there, look under **Needs you**. Open the thread with the checker’s report on the first try to read exactly what happened.

Each agent’s thread shows “Default · high”, not the model’s name.

Result: With our files, all six were saved unchanged and packed at the top level of `submission.zip`, and no extra message was needed. The builder’s thread was called “Save the six files and pack submission.zip”, and the checker’s was called “Run the README's two commands from submission.zip”. Before the install, the new environment held only `pip`. The first command installed numpy and pandas, and the second stopped with `ModuleNotFoundError: No module named 'matplotlib'` from line 1 of `chart.py`, with no cause or fix suggested.
Picture: The checker’s thread open beside the project chat, where the last line of the error reads `ModuleNotFoundError: No module named 'matplotlib'`.

## Build the page

Send this message in the project chat to build `submission-checker.html` and check its comparison code.

> Have the builder make submission-checker.html, a page where I can open a project's files and see what the code imports, what requirements.txt names, and anything missing. Once the builder has finished, have the checker check the page's comparison against this project's files. Have the builder fix any faults the checker finds in the page itself, and have the checker look again. Do not change requirements.txt yet. Once the checker is satisfied, give me the page to try.

The builder makes the page as one offline file and checks its comparison code without opening a browser. Once the builder has finished, the checker checks that comparison against this project’s files and never edits a file. The builder fixes what the checker finds in the page, the checker looks again, and once the checker is satisfied the project chat gives you the page to try. Neither agent opens the page in a browser. You’re the one who tries it in **Preview**, using the short list at the end of the checker’s latest report in the thread with its report on this job.

The page reads the separate files and never runs them. It tells libraries apart from modules that come with Python and from the project’s own files. Some libraries are installed under one name and imported under another, such as `pillow` and `PIL`. If `requirements.txt` names an imported library under the same name or the one on the page’s short list, it shows as named. If not, it shows as missing, and when a missing name isn’t on that short list, the page says beside it that it isn’t sure what the install name is. There is nothing to save from the page.

Wait until the project chat gives you the page, because an open page doesn’t update when it’s rebuilt. Open the **Threads** tab, go back to the list if another thread is open, and read the checker’s latest report on the page, from after any fixes, not its report on the first try. That report can be further down in the earlier thread or in a new one. If it isn’t in either place yet, go on and look again later. Read the short list at the end of it first. A new file can be missing from **Files** until you reload the browser page, and reloading clears what’s open in **Preview**.

If `submission-checker.html` isn’t in **Files** yet, reload only once the project chat has given you the page and nothing unsaved is on the page. After a reload, Cowork can open on **Workspace**, so choose your project again there. Open `submission-checker.html` in **Preview**, click **Full size**, and click **Open files** to choose `run.py`, `demand.py`, `chart.py` and `requirements.txt` together from the unzipped folder on your computer. The page takes only `.py` and `.txt` files, so `README.md` and `cafe_sales.csv` stay out. Read what it lists as used, named and missing, then click **Back beside the conversation** before sending the next message.

Result: With our files, `submission-checker.html` is 28,388 bytes, one offline file that loads nothing from outside, ready after about 17 minutes in our run. Before the fix, it listed matplotlib as missing from line 1 of `chart.py`, with “This page isn’t sure what the install name is.”, while numpy and pandas were named, pathlib came from Python, and `chart` and `demand` were the project’s own files. The checker found three faults in the page, the builder fixed them, the checker looked again, and none of them changed this result. Neither agent opened the page in a browser.
Picture: The page `submission-checker.html` open in **Preview** at **Full size** with four files loaded before the fix, showing matplotlib under **Missing from requirements.txt**.

## Fix requirements.txt

If `requirements.txt` isn’t in **Files** yet, reload the browser page before opening it and before sending the message, never while it’s open for **Show changes**. If the page is still open, the file list is hidden, so press **Show the files** above the open page first. Open `requirements.txt` in **Files** and leave it open while the builder works, because **Show changes** only works on a file that stayed open during the change. Then send this message in the project chat.

> I have looked for myself. Have the builder add to requirements.txt only what the first try and the page showed to be missing. Change nothing else, and pack submission.zip again. Do not test the new submission.zip, because I will test it myself. Then ask for my approval.

An approval for `submission.zip` will come, so leave it alone wherever it shows, in an agent’s thread or in the project chat, until every check in “Check the result yourself” is done. If a small approval card shows in the project chat, do not press its **Open** or **Decide**. Do not send another message in the project chat or in the thread that is asking while the approval is waiting, because that can remove it. If something looks wrong, wait and use **Send back** on the approval card when you answer it.

Until you have used **Show changes**, press neither **Open** nor **Decide** on any small card in the project chat, because `requirements.txt` must stay open and **Open** on a card closes it so **Show changes** is gone for good. If the builder asks a question while it works, answer it or the work stops: open the thread with the question in the **Threads** tab, answer there, and go back by the **Files** tab, where `requirements.txt` is still open with **Show changes**.

After the builder finishes, choose **Show changes** on `requirements.txt` in **Files** to check what was edited. Download the corrected `requirements.txt` from the three-dots menu of the open file in **Files** before opening the page, because the page opens files from your computer. Your browser may save it as `requirements (1).txt`, so rename it to `requirements.txt` before opening it in the page, because the page looks for that name.

Open `submission-checker.html` in **Preview** again, click **Full size**, and click **Open files** to choose the downloaded `requirements.txt` together with `run.py`, `demand.py` and `chart.py`, because the page starts empty each time. Read the result, then click **Back beside the conversation**.

Result: With our files, the builder added one line, `matplotlib==3.11.2`, as line 3 of `requirements.txt`, and no other line or file changed. With the downloaded `requirements.txt`, the page showed under **Missing from requirements.txt**: “Nothing. Every third-party library found in the code is named.” No agent tested the new `submission.zip`.
Picture: `requirements.txt` open in **Files** with line 3 marked by **Show changes**.

## Check the result yourself

Open a **Shell** with **+**. Opening a **Shell** doesn’t empty the page if it’s still open. Run these commands one at a time using the new `submission.zip`.

Unpack the ZIP into a new empty folder with `python3 -m zipfile -e submission.zip second-try`, then move into it with `cd second-try`. Make a new Python environment with `python3 -m venv env`. Check what it holds before installing with `env/bin/python -m pip list`. The list before the install shows that the environment is new. With our files, it showed only `pip 25.1.1`.

Run the README’s two commands using the environment’s own Python: `env/bin/python -m pip install -r requirements.txt`, then `env/bin/python run.py`. The install takes a while here too, so expect a wait after the first command. Using `env/bin/python` each time stops Python from using libraries installed elsewhere on the machine. With our files, the install took a bit over three minutes on a busy machine, and `run.py` printed “130 rupees, 22 °C: 86.0 cups”, “150 rupees, 30 °C: 100.8 cups”, “175 rupees, 36 °C: 105.6 cups”, and “Saved chart.png”.

[answer key]

Open `submission-checker-answer-key.csv` on your computer and compare the imported names with what the page listed first, because opening another file in Cowork, or pressing **Open** or **Decide** on a card in the project chat, empties the page. Only after that, if both commands worked, open `second-try/chart.png` in **Files**. The `second-try` folder appears in **Files** only after you reload the browser page, so reload once you’re done with **Show changes**, the answer key and what `run.py` printed, then open `second-try/chart.png`. To bring the **Shell** back beside the chart, click the **Shells** button at the bottom left. With our files, `second-try/chart.png` showed blue dots around a gray diagonal line, with “Expected cups” across and “Cups sold” up.

- `submission.zip` holds only the project’s files at its top level, with no test folder or Python environment inside. With our files, all six files were there and nothing else.
- `submission-checker.html` is one file under 1 MB that loads nothing from outside. With our files, it is 28,388 bytes.
- **Show changes** on `requirements.txt` in **Files** shows only the change asked for, and no other project file changed. With our files, only line 3 (`matplotlib==3.11.2`) was added.
- The test in `second-try` used a new `env` folder, listed what was installed before installing, ran both commands with `env/bin/python` and saved `second-try/chart.png`. With our files, only `pip 25.1.1` was listed before installing, and both commands worked.
- The imported names listed by the page from before the fix match `submission-checker-answer-key.csv`, because that is the list the answer key describes. With our files, all six matched, each with the same kind of library, the same file and the same missing or not.

At **Full size**, click **Back beside the conversation** to bring the project chat into view. Even if the **Threads** tab shows an orange dot, the approval usually sits right above the message box on a card with **Approve** and **Send back**. Read it first and check that it is about this work. Choose **Approve** if every check is right, or **Send back** if one fails and say what differed.

If that card is not there, open the **Threads** tab, and if a thread is already open, click the **Back to Threads** arrow beside its name to return to the list. Look under **Needs you** for a thread whose card has those two buttons. An entry named **Coordinator** means the approval waits in the project chat, and clicking it only leads back there. A card with only **Reply in words** and **Done** is not the approval and needs no answer.

After **Approve**, the chat shows “Approved” and no files change. After **Send back**, a box asks “What should it do instead? (optional)”, the agent makes the change, and once a new card comes, test the new `submission.zip` again in another new folder with a name you have not used yet before choosing. The **Shell** is still in `second-try`, where `submission.zip` isn’t, so run `cd ..` first to go back to the project’s main folder before unpacking into the new folder. If `requirements.txt` changed too, download it again and open it in the page with the other project files.

A clean test shows that the project installs and runs somewhere new. It doesn’t show that the project’s answers are right. This covers Python projects with a `requirements.txt`, and the page can miss a library loaded in an unusual way, such as by a name the code builds while running.

To try this with your own Python project, start a new project so the file names don’t overwrite the first result. Each agent is saved for one project, so before the first message, save both agents again, choose the new project under **Kept for**, and replace `env/bin/python run.py` with your own start command in the checker’s instructions. For both, repeat all the settings you used in the first step, with only **Kept for** changed to the new project.

Make sure you set **May** to **Read, change files and run commands**, because a new agent starts at **Only read the project** and can’t build or save anything. Attach the project’s files one by one, with a `requirements.txt` and a README that names the command to start the program. The program has to end by itself. Cowork takes at most ten files in one message and at most 25 MB a file. We haven’t tried a project with more than ten files.

In the first message, change “six” to your file count, and in the last step replace `env/bin/python run.py` with your own start command. This won’t fit other languages, projects without a `requirements.txt` or a different Python version from Cowork’s. Our answer key fits only the sample project, so compare the page’s list with your own imports and check what your program saves or prints. We tested only the café sample project, with Python 3.14.

Picture: `second-try/chart.png` open in **Files** with the **Shell** open below it.

## Sources

- The café project, its sales data, the answer key and the two agents' instructions | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
