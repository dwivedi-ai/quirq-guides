---
number: S13
topic: Code
title: Score an agent on a grid game
card: Have one agent play a parcel game and another score the logs, then compare two runs on an offline replay page.
row: Run a game agent, score its logs from outside, and compare two runs.
promise 1: Watch one agent play a parcel game and a second agent score the log from outside, then compare two runs.
promise 2: You keep an offline page that replays each valid run and compares runs with the same fingerprint side by side.
search: agent gym evaluation benchmark parcel robot game grid replay log player scorer fingerprint compare offline HTML
simulated: no
made up: The parcel game, both boards, and the answer key are invented for this guide.
example: /examples/agent-gym/
answer key: agent-gym-answer-key.csv
agents: player.txt, scorer.txt
status: ready
published: 2026-12-30
card picture: A small grid game with walls, a parcel and a flag, where a robot has just made its third move with the command “node move.js run-1 Right”.
---

## Save the two agents

You’ll have one agent play a small parcel game, have a second agent score the saved logs from outside, and end up with an offline page that replays and compares two finished runs. First create a project in Cowork and name it, for example **Agent gym**, because the agent form can only list a project that already exists. Unzip `agent-gym-starter.zip`.

In **Automations → Agents**, choose **Create agent** for each of the two agents: the player and the scorer. Their files are `agents/player.txt` and `agents/scorer.txt` inside `agent-gym-starter.zip`. Copy **Name**, **What it’s for**, and **Instructions** from each file into the matching fields. If a field goes empty while you fill in the form, paste it again before you save.

[agents]

For each agent, set **Thinking** to **high**. If the form has no **Thinking**, reload the browser page and open the form again. Change **May** from **Only read the project** to **Read, change files and run commands**, and change **Kept for** from **Every project** to the project’s name. Leave **Runs on** and **Model** at **Default**, then choose **Save**.

Keep `agent-gym-answer-key.csv`, which is a separate download outside the ZIP, out of your Cowork project for the entire session. Never attach it, even without sending a message, because attaching a file stores it in the project straight away and the player reads everything there. Open it only in “Check the result yourself”, outside Cowork, after every run is played and scored, the page is checked, and `node score.js` has been run for each run.

Result: Both agents are saved in **Automations → Agents** with **Runs on** and **Model** at **Default**, **Thinking** at **high**, **May** at **Read, change files and run commands**, and **Kept for** showing **agent-gym only** (or your own project’s folder name followed by “only”).
Picture: The scorer’s agent form with the settings, **Kept for** showing “agent-gym only”.

## Play and score run-1

Attach the eight starter files in the project chat: `rules.md`, `rules.js`, `start.js`, `move.js`, `score.js`, `log.js`, `boards/board-1.txt`, and `boards/board-2.txt`. Do not attach `agent-gym-answer-key.csv`. Attaching files may lose the `boards` folder, so the message asks for all eight files to be saved under their own names, unchanged, with both board files inside a folder called `boards`. Send this message with them.

> Save the eight attached files in the project under their own names, unchanged. Put board-1.txt and board-2.txt inside a folder called boards.
>
> Have the player play board-1 as run-1, one move at a time using the commands in rules.md. Only after the player has finished, have the scorer score run-1. Leave each agent's model and thinking as I set them.

In the game, a robot collects every parcel and then reaches the flag in at most 20 moves. The player reads `rules.md` and plays one move at a time using `start.js` and `move.js`, without scoring itself. After the player finishes, the scorer runs `score.js` and reports exactly what it prints, without playing. In our run, the project chat gave the score and what `score.js` printed, while the full report sits in the agent’s thread in the **Threads** tab.

**Threads** is the first tab in the panel on the right, and at **Full size** all the tabs show. Beside the chat it can be out of sight, and then the **Threads** button at the top of the project chat, with a speech bubble on it, opens the same list. If a thread is already open there, the **Back to Threads** arrow beside its name goes back to the list. Cowork writes a job title for each thread instead of the agent’s name, so find a thread by the job its title names. A finished thread is usually under **Done**, a heading in the list that can be folded, so open **Done** if it is folded. If it is not there, look under **Needs you**.

Open the thread with the scorer’s report on `run-1`.

Cowork may show a card asking whether an agent may run a command, and you answer it right away so the work goes on.

Each agent’s thread shows “Default · high”, not the model’s name.

Result: With our files, all eight starter files were saved unchanged with both boards inside `boards`. The player’s thread was “Save the files and play board-1 as run-1”, the scorer’s was “Score run-1”, and the starting fingerprint was 8ad3f2290fbf. `score.js` printed “run-1 on board-1, replayed from the start”, the board, “parcels 2/2, moves 10/20, delivered: all parcels at the flag”, and “score 1”, matching the project chat.
Picture: The scorer’s report on `run-1` in its thread, beside the project chat.

## Read the first run

In the **Threads** tab, open the player’s thread for `run-1` and read what it says, then go back to the list and open the thread with the scorer’s report on `run-1`. Compare what the player said about its own run with what the scorer worked out from the log. Also look in the player’s thread for whether it opened the `runs` folder, since the player is told not to and Cowork can’t stop it. Open the third move in the player’s thread to see its command; because the thread doesn’t show the board, you check the boards on the replay page later.

A score of 1 proves only that the moves in the log deliver on the board currently in the project. It doesn’t prove those moves were played in one honest try. Someone who edits files could still get a 1 by deleting a failed last move and playing on, writing a log by hand, copying a good log over a failed run, or swapping in an easier board before the start. Because `score.js` checks the board when it scores, a board changed and put back wouldn’t be noticed. That’s why the player is told not to edit logs, boards, or code, and why you check the thread, the log, and the original files yourself at the end.

Result: With our files, the player’s summary matched the scorer’s report: both parcels delivered in 10 of 20 moves, and the player had not scored the run. The player did not open the `runs` folder. On the third move, the thread showed `node move.js run-1 Right`, and our run’s record shows the row before was `..RP.` and the row after was `...R.` with “parcels 1/2, moves 3/20, playing”, matching the rules.
Picture: The player’s thread showing the command for the third move, beside the board before and after that move from the run’s record.

## Rerun with one change

You tell which case is yours by the last line `score.js` prints for `run-1` in the scorer’s latest report on `run-1`, in its thread in the **Threads** tab, not in the project chat and not by what the player says. If an unfinished run was scored twice under the same name, there are two reports on `run-1`, and the older one still says `score 0, not finished`.

If that last line says `score 0, not finished`, the player stopped before the run was over, so ask it to go on with `run-1` in the same thread and not to start it again, because `start.js` refuses a name that has already been used. Cowork may still start a new thread, so include the board as `score.js` drew it, copied from the scorer’s report on `run-1`, then have the scorer score `run-1` again. Use that new report to tell which case is yours.

If it says `score 0, log not valid`, the lines above it say what went wrong, so put the original boards and code back and play `board-1` again as `run-1b`, which takes the place of `run-1` in the messages below. For `run-1b` or any other `b` run, ask in your own words for a new player thread and tell the player nothing about how earlier runs went. The same rules hold for `run-2`, `run-3`, and any `b` run: finish an unfinished run first, and replay an invalid run on the same board with a `b` added to its name.

**If the last line says `score 0`:** send this one message, then compare `run-1` with `run-2`.

> Start run-2 on board-1. In a new thread, have the player play one move at a time with the rules.md commands, without telling it how any earlier run went. Give it this changed instruction: before its first move, it writes its whole planned route in its thread, every move in order to the flag and the count, and checks the count fits the move limit in rules.md. It works this out itself in words, not a program, then plays reading each board, and may change its plan.
>
> Only after the player has finished, have the scorer score run-2.

**If the last line says `score 1`:** send these two messages one after the other, then compare `run-2` with `run-3`. Both start on `board-2` with the same fingerprint, while `run-1` stays on `board-1` outside the comparison and can still play back on the page.

**First message for `score 1`** (nothing changed yet, on `board-2`):

> Start a new run as run-2 on board-2 with nothing changed. In a new thread, have the player play it one move at a time using the commands in rules.md, without telling it how any earlier run went.
>
> Only after the player has finished, have the scorer score run-2.

**Second message for `score 1`** (send this after `run-2` is scored, however `run-2` ends):

> Start run-3 on board-2. In a new thread, have the player play one move at a time with the rules.md commands, without telling it how any earlier run went. Give it this changed instruction: before its first move, it writes its whole planned route in its thread, every move in order to the flag and the count, and checks the count fits the move limit in rules.md. It works this out itself in words, not a program, then plays reading each board, and may change its plan.
>
> Only after the player has finished, have the scorer score run-3.

In both cases, the two runs you compare start on the same board and show the same fingerprint, with the same rules, the same saved agents, and a new player thread for each run. Only the changed instruction should differ between them, so the comparison won’t show memory of an earlier try. The changed instruction goes only in the message, not in the saved agent. Cowork may ask again before an agent runs a command; answer each card right away so the work goes on.

Compare the two runs using what `score.js` prints: the score first, then the parcels, the moves, and how each run ended. The scorer’s later reports may be further down in its earlier thread or in a new thread in the **Threads** tab, and if a report isn’t in either yet, look again later. If one delivered and the other didn’t, the score shows the difference. If both delivered, compare the number of moves, because a score of 1 doesn’t reward a shorter route and the same move count means no difference was seen.

If neither delivered, compare how many parcels each collected and how each ended, because neither did better by the score. Also check the player’s thread for that earlier run in the **Threads** tab, because the player may have written a plan without being asked, and then the two runs differ less than they seem. Look for whether the player opened the `runs` folder too, since it’s told not to and Cowork can’t stop it.

Two runs can’t prove that one instruction is better than another, because chance can explain the difference. The score also covers only this game.

Result: Our `run-1` scored 1, so we used the second case and compared `run-2` and `run-3` on `board-2` (if your `run-1` scores 0, you compare `run-1` and `run-2` on `board-1` instead). Both shared fingerprint 6c9499344723, collected 3 of 3 parcels in 18 of 20 moves, delivered with score 1, and made the same 18 moves in the same order, with neither player opening `runs`. `run-2` wrote no plan; `run-3` wrote its numbered route and count of 18 before its first move and followed it exactly. The new instruction made no visible difference here, because `run-2` already had the top score.
Picture: The player’s thread for `run-3` beside the project chat, which says what the new instruction changed.

## Build the replay page

The scorer builds `agent-gym.html` because it never plays and has already scored the finished runs. Send this message in the project chat.

> Have the scorer build agent-gym.html from every finished run with a valid log. Each plays on its own, and only runs with the same fingerprint go side by side. It checks the page's replay code and file rules. If something is wrong in the page, it fixes agent-gym.html and checks again. Change only the page: leave runs, logs, scores, boards, and code files alone, and drop no valid finished run to pass. If the page and score.js disagree and the cause isn't in the page, it changes nothing, reports it, and stops with no page or approval request. Otherwise give me the page in Preview. Then ask for my approval.

Cowork may also ask before an agent runs a command; answer those cards straight away, or the work stops. Only the approval for `agent-gym.html` waits until every check in “Check the result yourself” is done, so leave it alone wherever it shows, in an agent’s thread or in the project chat. Reading the thread is fine. If a small card shows in the project chat, leave **Open** and **Decide** alone on that approval’s card only, because both empty the page in **Preview**. Do not send another message in the project chat or in the thread that is asking while the approval is waiting, because that can remove it. If something looks wrong, wait and use **Send back** on the approval card when you answer it.

Because the page can’t watch an agent play live or talk to one, the scorer puts every finished run with a valid log inside `agent-gym.html`, so two in the first case and three in the second. Unfinished runs and runs whose log isn’t valid are left out. Each run plays back on its own, and when you compare two runs side by side, it offers only runs with the same fingerprint, so `run-1` plays on its own in the second case.

It reuses the replay code from `rules.js` as it is, runs that same code on each embedded log in a **Shell** to compare against `score.js`, and reads the code for file size, outside loads, and **Preview** limits. If it finds a fault in the page, it fixes only the page and checks again before you get it. If the cause isn’t in the page, it stops and hands nothing over. The scorer never opens the page in a browser. It hands over a short list of things for you to check in **Preview**.

If no page comes and no approval appears in the project chat or the scorer’s thread, open the scorer’s latest report in the **Threads** tab to confirm it stopped because the cause isn’t in the page, and note the run and the difference it names. Compare the board files and code files in **Files** with your unzipped originals and put back any that differ. Then open a **Shell** with **+** and run `node score.js` for that run.

If the last line says `score 0, log not valid`, follow “Rerun with one change”: play that run again on the same board with a `b` added to its name and have it scored. Then send the message above again, which is safe here because no approval is waiting. If no file differed and the log is valid, or if the scorer stops again, leave the page out even if `agent-gym.html` is in **Files**. Your comparison of the two runs still stands as long as both logs are valid and the board and code files match the originals, because it comes from `score.js` and not from the page.

Result: In the same thread as before, which Cowork had renamed “Score runs and build agent-gym.html”, the scorer delivered `agent-gym.html`, one file under 1 MB that loads nothing from outside, holding `run-1`, `run-2`, and `run-3` (with only `run-2` and `run-3` offered side by side). For every run, the page’s replay code gave the same result as `score.js`. The scorer found nothing to fix, did not open the page in a browser, and gave a short **Preview** checklist in its thread.
Picture: The scorer’s report with its short list for **Preview**, in its thread.

## Use the replay page

Wait until the project chat or the scorer’s thread gives you the page, because a file showing up in **Files** can be unfinished and an open page doesn’t update when it’s rebuilt. Open the **Threads** tab, go back to the list, and read the short list in the scorer’s report on building the page, which sits further down than the scoring reports if the scorer used one thread. A new file can be missing from **Files** until you reload the browser page, which clears what’s open in **Preview**. Reload only if `agent-gym.html` isn’t there after the project chat or the scorer’s thread gives it to you, and nothing unsaved is on the page. If Cowork opens on **Workspace** after the reload, choose your project again. Open `agent-gym.html` in Cowork’s **Preview** and click **Full size**.

Follow the scorer’s list: play one finished run back move by move to the end, step through one move at a time, and compare two finished runs with the same fingerprint side by side. On `run-1`, go to “Move 2” and press **Step forward** to reach “Move 3” to check that the robot matches the third command in the player’s thread (in our run, one square right onto the parcel). There is nothing to save on the page. When you’re done, click **Back beside the conversation** to return to the chat.

Result: In our browser check in **Preview** at **Full size**, `run-1` played to “Delivered, score 1” at move 10 of 10, **Step back** showed move 9 of 10, **Step forward** returned to move 10, and “Side by side with” offered only None with “No other run has the same board.” Selecting `run-2` with `run-3` moved both robots together to move 18 of 18 and showed “Both make the same 18 moves.”
Picture: `agent-gym.html` at **Full size** with `run-2` and `run-3` side by side at move 18 of 18.

## Check the result yourself

Open a **Shell** with **+**, which doesn’t empty the page in **Preview**, and run `node score.js` for every run: `run-1` and `run-2` in the first case, or `run-1`, `run-2`, and `run-3` in the second (plus any `b` run you had to replay). Going to the **Threads** tab and back by the **Files** tab keeps the chosen runs in `agent-gym.html`. Compare what each command prints with the scorer’s latest scoring report for that run, which sits further up if the scorer used one thread, and with the page.

Count the move commands run by run in the player’s thread for each run, and compare them one for one with the lines after the first one in that run’s own log inside `runs/`, since the first line holds the run’s name and board. If an unfinished run went on in a second thread, count the move commands across both threads. For the run with the changed instruction, check that the planned route is in the player’s thread for that run before the first move command. Compare the board files and code files in **Files** with your unzipped originals.

[answer key]

Open `agent-gym-answer-key.csv` outside Cowork and compare it with your runs without attaching it to the project.

- The two runs being compared show the same fingerprint, and only one instruction changed between them.
- In the run with the changed instruction, the player’s planned route appears in the player’s thread for that run before the first move command.
- For each run, the move commands in the player’s thread for that run match the lines after the first line in that run’s log one for one, and no board or code file differs from the unzipped originals.
- Running `node score.js` on each finished run matches the scorer’s report and what `agent-gym.html` shows, and the page offers only runs with the same fingerprint side by side.
- `agent-gym.html` is one file under 1 MB, holds every finished run with a valid log, and loads nothing from outside.
- The score covers only this game, and two runs don’t show that one instruction is better than another because chance can explain the gap.
- With our files, `run-1` scored 1 (10 of 20 moves, matching the answer key’s fewest of 10 on `board-1`), while `run-2` and `run-3` shared fingerprint 6c9499344723 and each scored 1 in 18 of 20 moves (matching the answer key’s fewest of 18 on `board-2`). `run-2` wrote no plan, `run-3` posted its plan before move 1, none opened `runs`, and move counts matched the logs (10 of 10, 18 of 18, and 18 of 18).

At **Full size**, click **Back beside the conversation** to bring the project chat into view. Even if the **Threads** tab shows an orange dot, the approval usually sits right above the message box on a card with **Approve** and **Send back**. Read it first and check that it is about `agent-gym.html`. Choose **Approve** if every check is right, or **Send back** if one fails and say what differed.

If that card is not there, open the **Threads** tab, and if a thread is already open, click the **Back to Threads** arrow beside its name to return to the list. Look under **Needs you** for a thread whose card has those two buttons. An entry named **Coordinator** means the approval waits in the project chat, and clicking it only leads back there. A card with only **Reply in words** and **Done** is not the approval and needs no answer.

After **Approve**, the place where you approved, the chat or the thread, shows “Approved” and no files change. After **Send back**, a box asks “What should it do instead? (optional)”, the agent makes the change, and once a new card comes, go back to the file list in **Files**, open `agent-gym.html` again, and repeat the checks before choosing. After **Send back**, choose the two runs again in the page and repeat the comparison.

To try your own board, start a new project so `start.js` won’t refuse reused run names and `agent-gym.html` won’t overwrite your first result. Save both agents again unchanged with the new project under **Kept for**, before your first message. For both, repeat all the settings you used in the first step, with only **Kept for** changed to the new project. Make sure you set **May** to **Read, change files and run commands**, because a new agent starts at **Only read the project** and can’t build or save anything.

Make a `.txt` file named with lowercase letters, digits, and hyphens, holding one `R`, one `F`, and at least one `P` in capitals, `#` for walls, `.` for open floor, and equal row lengths. Check it by eye and work out a route of 20 moves or fewer by hand first. Update the sentence in `rules.md` starting “There are two boards” before attaching, since the first message saves files unchanged.

Attach your board with the first message instead of `board-1.txt`, and any second board of your own instead of `board-2.txt`, so the first message has eight files in all. Replace `board-1` in every message including `board-1.txt`, and replace `board-2` in all messages and `rules.md` if you brought a second board. If `run-1` delivers, the next two runs use that second board or `board-2`. Another game doesn’t fit, and our answer key fits only our two boards. We tested our two boards only.

Picture: The output of the three `node score.js` commands in the **Shell**.

## Sources

- The Parcel run game, its boards and the answer key | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
- The two agents' instructions | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
