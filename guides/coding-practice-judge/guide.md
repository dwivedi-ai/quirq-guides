---
number: S19
topic: Code
title: Check a coding solution with a judge
card: Check a coding solution against a simple solver and keep an offline judge page that shrinks any failing list.
row: Compare a coding solution to a simple solver and shrink any failing list.
promise 1: You compare a coding solution with a second, simple one and get a short failing list if the two disagree.
promise 2: You keep an offline JavaScript judge that shrinks failing lists of 1 to 100 whole numbers from -1000 to 1000.
search: coding practice judge longest run JavaScript solver builder compare failing list shrink minimize offline
simulated: The chat in the film is an example we wrote, while the app and its results are real. Your own agents will word things differently.
made up: The exercise, the starter solution and its five examples are invented for this guide.
example: /examples/coding-practice-judge/
answer key: coding-practice-judge-answer-key.csv
agents: builder.txt, solver.txt
status: ready
published: 2026-12-29
card picture: Code from longest-run.js beside the list -166, -166, for which it answers 1 and slow-solution.js answers 2.
---

## Save the two agents

You’ll compare a coding solution against a simple solver, keep an offline judge page called `coding-judge.html`, and shrink any failing list until no single number can be taken out. First create a project in Cowork and name it, for example **Coding practice judge**. The agent form can only list a project that already exists. Unzip `coding-practice-judge-starter.zip`.

In **Automations → Agents**, choose **Create agent** for each of the two agents: builder and solver. Their files are `agents/builder.txt` and `agents/solver.txt` in `coding-practice-judge-starter.zip`. Copy **Name**, **What it’s for** and **Instructions** from each file into the matching fields. If a field goes empty while you fill in the form, paste it again before you save.

[agents]

For each agent, set **Thinking** to **high**. If the form has no **Thinking**, reload the browser page and open the form again. Change **May** from **Only read the project** to **Read, change files and run commands**, and change **Kept for** from **Every project** to the project by its name. Leave **Runs on** and **Model** at **Default**, then save.

Leave `coding-practice-judge-answer-key.csv` outside your Cowork project. Do not attach it, even without sending it, because Cowork stores an attached file in the project straight away. You open it outside the project in “Check the result yourself,” after the rebuilt page gives your hand answer and `node run-examples.js` passes.

Result: You should now see both the builder and solver under **Automations → Agents**. Each shows **Thinking** at **high**, **May** at **Read, change files and run commands**, **Kept for** set to your project’s name, and **Runs on** and **Model** at **Default**.
Picture: The solver’s agent form filled in, showing Thinking **high**, May **Read, change files and run commands**, and Kept for **coding-practice-judge only**.

## Run the five examples

Attach only these four files in the project chat: `exercise.md`, `longest-run.js`, `examples.json` and `run-examples.js`. Do not attach `coding-practice-judge-answer-key.csv` or the agent files. Send this message with the four files.

> Save all attached files in the project under their own names, without changing them. Then run node run-examples.js and show me its output. That is all for now, so please do not review longest-run.js, try other lists on it, or mention any mistake or fix here or in a thread. Pass that request on to any thread you start. If there is a mistake, I want to find it myself.

If the full output is not in the project chat, open the **Threads** tab and click the thread that ran the examples to read it.

`exercise.md` is the assignment sheet. `longest-run.js` is the starter solution in JavaScript, with one function called `longestRun(numbers)`. `examples.json` holds the sheet’s five examples, and `run-examples.js` runs them and prints one line per example followed by the total. If you ever run your own code with `run-examples.js`, keep the last line of `longest-run.js`, because `run-examples.js` needs it to load the file.

Passing the five examples does not prove the solution works for every list allowed by the sheet.

Result: With our files, all five examples print pass, ending with “5 of 5 passed”: `[3, 3, 3, 5, 2]` gives 3, `[4, 1, 1, 7, 7, 7, 7, 2, 2]` gives 4, `[6, 2, 2, 9, 2, 2, 2, 8]` gives 3, `[0, 0, -5, -5, -5, 1, 1]` gives 3, and `[8, 8, 1, 8, 8, 1]` gives 2. No file changed.
Picture: Project chat showing the first message, the four attached files (`exercise.md`, `longest-run.js`, `examples.json`, `run-examples.js`), and Cowork’s answer ending “5 of 5 passed”.

## Build the judge page

Send this message in the project chat to start both saved agents.

> Have the solver write slow-solution.js from exercise.md only, without opening longest-run.js. Once the solver has finished, have the builder compare longest-run.js with slow-solution.js on many small lists and build coding-judge.html. Leave each agent's model and thinking as I set them.
>
> If there is a list where the two answers disagree, show me only one longer failing list. Until I ask, no one in this chat or in any thread should say what any mistake is, why the answers differ, or how to fix it. Pass that request on to any thread you start. Do not change longest-run.js yet.

The solver writes `slow-solution.js` as a slow, simple solution from `exercise.md` alone. It defines `longestRun` like `longest-run.js`, so it can be loaded the same way. It is told not to open `longest-run.js`. Cowork cannot stop an agent from opening a file, so it relies on that instruction.

The builder compares `longest-run.js` and `slow-solution.js` on many small lists within the sheet’s rules, and builds `coding-judge.html` with `longest-run.js` copied inside word for word. That way, the page and **Shell** run the same JavaScript. The builder also checks the page’s own copy of the solution in **Shell** against `longest-run.js`, and reads the page’s code to verify its size, offline setup and **Preview** limits. Neither agent opens the page in a browser. You try it yourself, using the checklist the builder hands over.

Each agent’s thread shows the model it is using.

Result: With our files, the two solutions were compared on 95,062 lists and 11,021 failed. One longer failing list was `-169, -169, -168, -166, -166, -167, -168, -166, -168, -166, -166, -166`, giving 2 and 3. `coding-judge.html` is 14,195 bytes, holds both files word for word and loads nothing from outside. Your own agents can find a different failing list than ours.
Picture: The long failing list `-169, -169, -168, -166, -166, -167, -168, -166, -168, -166, -166, -166` open on `coding-judge.html`, showing 2 and 3 and “The answers disagree on this list.”

## Shrink a failing list

This working example still uses the starter solution from before any fix, on purpose. Because of that, the two answers disagree on some lists.

[example]

The project chat shows only the first line of an agent’s report, so open the **Threads** tab. **Threads** is the first tab in the panel on the right, and at **Full size** all the tabs show. Beside the chat it can be out of sight, and then the **Threads** button at the top of the project chat, with a speech bubble on it, opens the same list. If a thread is already open there, the **Back to Threads** arrow beside its name goes back to the list. Cowork writes a job title for each thread instead of the agent’s name, so find a thread by the job its title names.

A finished thread is usually under **Done**, a heading in the list that can be folded, so open **Done** if it is folded. If it is not there, look under **Needs you**. Click the thread for comparing the two solutions and building the page to read the builder’s full report, one longer failing list if one was found, and the checklist of what to look at. Messages you send stay in the project chat, while question and approval cards can also show in the agent’s own thread. A new file can be missing from **Files** until you reload the browser page, and reloading clears anything open in **Preview**.

Wait until the builder’s full report on this job is in its thread before you reload or open `coding-judge.html`. That report comes after the build and checks, and an open page does not update when it is rebuilt. If `coding-judge.html` is not in **Files** yet, reload only while nothing unsaved is on the page. After a reload, Cowork can open on **Workspace**, so choose your project again. Open `coding-judge.html` in Cowork’s **Preview** and click **Full size**, which hides the chat.

The page runs JavaScript only and works offline inside **Preview**. It does not submit to any contest site. Code with an endless loop would freeze the page, though this exercise has none.

Type a list of whole numbers and check both answers: one from `longest-run.js` and one from `slow-solution.js`. Try a passing list, and if one longer failing list was found in the builder’s report on comparing the two solutions, type or paste it once and see the two answers disagree. To check that report while keeping the page open, go through the **Threads** tab and back by the **Files** tab. Then use the page’s shortening control to remove one number at a time, until no number can be taken out. The page only drops a number when the shorter list still fails without it.

Press the page’s **Copy** button to copy the short failing list before you leave the page. If **Copy** fails inside **Preview**, the text stays selected and the page tells you to press Ctrl+C or Cmd+C. In **Preview**, browser storage, pop-ups and downloads do not work, and the page starts fresh each time it is opened.

Copy the short failing list and write it down before opening another file, going back to the file list or choosing **Open** or **Decide** on a card in the project chat, because the page starts fresh and copying the next message replaces what you copied. Going back to the chat with **Back beside the conversation**, going to the **Threads** tab and back by the **Files** tab, or opening a **Shell** with **+**, keeps what you typed.

Click **Back beside the conversation** so you can work out the short failing list by hand before sending anything else. Keep the list you wrote down handy.

Result: With our files, `3, 3, 3, 5, 2` gave 3 and 3, and the long list gave 2 and 3. After 10 clicks on **Remove one number**, the list was `-166, -166`, giving 1 from `longest-run.js` and 2 from `slow-solution.js`.
Picture: The shortened list `-166, -166` on `coding-judge.html` after 10 removals, showing 1 and 2.

## Check the result yourself

Work out the short failing list by hand from `exercise.md` before you send the next message. In the sheet, a run is one or more equal numbers next to each other, and a number on its own is a run of 1. The list has 1 to 100 whole numbers, each from -1000 to 1000. On a failing list the two answers differ, so at least one is wrong, and working it out by hand shows which. A mistake that both solutions share never shows up this way, because then their answers match.

Once you have your own answer written down, send this message in the project chat with the short failing list you wrote down.

> My short failing list is [your short failing list]. Have the builder explain why longest-run.js gave the wrong answer, fix longest-run.js, and rebuild coding-judge.html with the fixed file. When both are done, ask for my approval.

An approval for `coding-judge.html` will come, so leave it alone wherever it shows, in an agent’s thread or in the project chat, until every check in “Check the result yourself” is done. Reading the thread is fine. If a small approval card shows in the project chat, do not press its **Open** or **Decide**, because both empty the page in **Preview**. Do not send another message in the project chat or in the thread that is asking while the approval is waiting, because that can remove it. If something looks wrong, wait and use **Send back** on the approval card when you answer it.

Wait until the builder explains the reason, updates `longest-run.js` and rebuilds `coding-judge.html`. Then open the **Threads** tab, go back to the list if another thread is open, and read the builder’s report on the fix, with the reason and comparison, either in a new thread for the fix or further down in the old one. No browser reload is needed, but the open copy does not update by itself, so go back to the file list in **Files** and open `coding-judge.html` again. That is safe, because the short failing list has already been sent.

Click **Full size**, and type the same short failing list. Both answers should now agree with the answer you worked out by hand. A different fix can be right too. What counts is three things together: your short failing list now gives the answer you worked out by hand, the builder’s report says the fixed file agrees with `slow-solution.js` again on the many small lists, and the five examples still pass. With our files, one line changed in `longest-run.js`: `return longest;` became `return Math.max(longest, count);`.

Open a **Shell** with **+** and run `node run-examples.js`. Opening a **Shell** does not empty the page in **Preview**. Confirm every example still passes.

Click **Back beside the conversation**.

Now open the answer key outside the project. It has 1,092 lists, each with the right answer, the starter solution’s answer, and a mark where that answer is wrong. It covers only lists of one to six numbers made from 1, 2 and 3, so your short failing list may not be in it, and it gives no reason and no fix.

[answer key]

- `coding-judge.html` is one file under 1 MB, loads nothing from outside and states on the page that it runs JavaScript.
- `coding-judge.html` holds `longest-run.js` word for word, so the page and **Shell** run the same JavaScript.
- `slow-solution.js` defines `longestRun` and can be loaded the same way as `longest-run.js`.
- The rebuilt `coding-judge.html` gives matching answers on the short failing list, matching what you worked out by hand.
- `node run-examples.js` passes after the fix.
- With our files, `-166, -166` is 2 by hand, the starter solution gave 1, and both answers on the rebuilt page are 2.

Passing many small lists does not prove a solution is correct, and both solutions could still share a mistake on lists nobody checked. The judge does not submit to a contest site. It runs JavaScript only, and code with an endless loop would freeze the page, though this exercise has none.

At **Full size**, click **Back beside the conversation** to bring the project chat into view. Even if the **Threads** tab shows an orange dot, the approval usually sits right above the message box on a card with **Approve** and **Send back**. Read it first and check that it is about `coding-judge.html`. Choose **Approve** if every check is right, or **Send back** if one fails and say what differed.

If that card is not there, open the **Threads** tab, and if a thread is already open, click the **Back to Threads** arrow beside its name to return to the list. Look under **Needs you** for a thread whose card has those two buttons. An entry named **Coordinator** means the approval waits in the project chat, and clicking it only leads back there. A card with only **Reply in words** and **Done** is not the approval and needs no answer.

After **Approve**, the chat shows “Approved” and no files change. After **Send back**, a box asks “What should it do instead? (optional)”, the agent makes the change, and once a new card comes, go back to the file list in **Files**, open `coding-judge.html` again, and repeat the checks before choosing.

After **Send back**, run `node run-examples.js` again too, because `longest-run.js` may have changed.

To try this on your own exercise, start in a new project so the same file names don’t overwrite your first result. Before saving the agents, edit the builder’s instructions to replace `1 to 100 whole numbers, each from -1000 to 1000, never empty` and `1 to 100 whole numbers from -1000 to 1000, never empty` with your own limits, and remove `(though this exercise has none)`. If your sheet has a rule about the whole list, such as at least three numbers, add it after `Only remove a number if the remaining list still makes the two solutions disagree.` Without it, the page can shorten a list into one your sheet doesn’t allow.

Each agent is saved for one project, so save both agents again and choose the new project under **Kept for**. For both, repeat all the settings you used in the first step, with only **Kept for** changed to the new project. Make sure you set **May** to **Read, change files and run commands**, because a new agent starts at **Only read the project** and can’t build or save anything. Do all of this before the first message. Attach your sheet, solution and examples under the same four names, with our unchanged `run-examples.js`. Keep `longestRun` as the function name and keep the last line of `longest-run.js`.

Your exercise must take one list of whole numbers and give one number, so exercises about text or with two inputs don’t fit. Other languages and exercises with several right answers don’t fit either. Our answer key covers only this exercise, so check any short failing list by hand against your sheet. Send the last message for approval only if you find a short failing list. If your solution has none, no approval card comes, which isn’t a fault: you can try more lists on the page, or stop there. We tested only the sample files, never another exercise.

Picture: The rebuilt `coding-judge.html` showing `-166, -166` with both answers at 2.

## Sources

- The exercise, the solution, the examples, the answer key and the two agents' instructions | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
