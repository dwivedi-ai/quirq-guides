---
number: S15
topic: Study
title: Practice a viva on a lab report
card: Work through a typed viva on a lab report, then use an offline practice page and check the averages.
row: Do a typed viva on a report, make a practice page and check the sums.
promise 1: Get a typed practice viva on a lab report and its raw timings, one question at a time, shaped by your answers.
promise 2: You keep an offline practice page for the report and check its averages before you open the answer key.
search: viva exam oral defense lab report pendulum gravity raw timings data check practice examiner builder follow-up average
simulated: no
made up: Rhea Tolland, Quillmere College, Dana Mirelle, Dr. Paula Wrenfield, the lab report and its ten timings are invented, and the typed answers in the viva were prepared for the role play.
example: /examples/viva-examiner/
answer key: viva-examiner-answer-key.md
agents: examiner.txt, builder.txt
status: ready
published: 2026-12-30
card picture: A lab report titled “Finding g with a simple pendulum”, with a chart of ten timings beside it. Nine sit close together, and the one at 19.72 s is circled.
---

## Save the two agents

You will work through a typed practice viva on a lab report, get a small offline practice page you can use inside Cowork, and check the timing averages yourself against an answer key. First create a project in Cowork and name it, for example **Viva examiner**. The agent form can only list a project that already exists. Unzip `viva-examiner-starter.zip`.

In **Automations → Agents**, choose **Create agent** for each of the two agents: examiner and builder. Their files are `agents/examiner.txt` and `agents/builder.txt` in `viva-examiner-starter.zip`. Copy **Name**, **What it's for** and **Instructions** from each file into the matching fields. If a field goes empty while you fill in the form, paste it again before you save.

[agents]

For each agent, set **Thinking** to **high**. If the form has no **Thinking**, reload the browser page and open the form again. Change **May** from **Only read the project** to **Read, change files and run commands**, and change **Kept for** from **Every project** to the project by its name. Leave **Runs on** and **Model** at **Default**, then choose **Save**.

Leave `viva-examiner-answer-key.md` outside your Cowork project. Open it on your own computer only in “Check the result yourself”, after you check both averages, and do not send it in the chat. Do not attach it, even without sending it, because Cowork stores an attached file in the project straight away.

Result: Both agents are saved in **Automations → Agents**. **Kept for** shows “viva-examiner only”, **Runs on** and **Model** are at **Default**, **Thinking** is at **high**, and **May** is set to **Read, change files and run commands**.
Picture: The examiner’s agent form with **Runs on** and **Model** at **Default**, **Thinking** at **high**, **May** at **Read, change files and run commands**, and **Kept for** showing “viva-examiner only”.

## Start the viva

Attach only `pendulum-report.md` and `raw-timings.csv` in the project chat and send this message with them.

> Save both attached files in the project under their own names, without changing them. Have the examiner give me a practice viva on pendulum-report.md and raw-timings.csv. Leave each agent's model and thinking as I set them.
>
> Ask one question at a time and wait for my answer before asking the next one. Apart from the examiner's own questions, do not say what you notice in the report or the timings until I ask. That holds in this chat and every thread. The examiner can still ask about anything in both files. Pass that request on to any thread you start.

The examiner reads both the report and the raw timings, then asks one question at a time in its own thread. Keep your own copies of `pendulum-report.md` and `raw-timings.csv` from the unzipped starter folder open outside Cowork while you answer. To find the viva, open the **Threads** tab.

**Threads** is the first tab in the panel on the right, and at **Full size** all the tabs show. Beside the chat it can be out of sight, and then the **Threads** button at the top of the project chat, with a speech bubble on it, opens the same list. If a thread is already open there, the **Back to Threads** arrow beside its name goes back to the list. Cowork writes a job title for each thread instead of the agent’s name, so find a thread by the job its title names. A finished thread is usually under **Done**, a heading in the list that can be folded, so open **Done** if it is folded. If it is not there, look under **Needs you**.

Open the thread named after the viva, which may be under **Waiting** or **Needs you**. If the examiner asks in plain words, answer in the box “Reply to the agent…”. The viva’s card in the project chat may then say “Stalled” while the examiner waits. Nothing is wrong. If it asks on a card in the same thread, the card shows **Reply in words** and **Done**. The thread is then listed under **Needs you**, and there is no “Stalled”. Answer with **Reply in words** or in the box “Reply to the agent…”, and leave the card’s **Done** button alone.

This is typed practice, not a spoken exam. The next question depends on what you write. The answers in our pictures were made up for this demo.

The examiner ends every reply on a question, so the viva never ends by itself. Stop whenever you like and leave the last question unanswered. If the last question was in plain words, the card may still say “Stalled” then.

Result: You should now have a first question in the examiner’s own thread and a next question shaped by your answer. In our run we played the student with prepared answers, and the examiner’s first question asked on its own how the ten readings in `raw-timings.csv` became the report’s mean time and what was decided about individual readings. After our vague prepared answer, it did not accept it, gave nothing away, and asked us to be more exact. In a separate project, a clearer prepared answer got a different next question.
Picture: The examiner’s first question in its own thread, beside the project chat.

## Build the practice app

Two message boxes are on screen now. Type this message in the project chat’s own box, because anything typed in the thread’s box, “Reply to the agent…”, goes to the examiner instead. Send this message in the project chat to have the builder make `viva-practice.html`.

> Have the builder make viva-practice.html from pendulum-report.md and raw-timings.csv. Leave each agent's model and thinking as I set them.
>
> Let me choose any reading to leave out and compare the averages with and without it. Show the readings on a chart, include follow-up questions written from the report, and say plainly that the page cannot judge my answer. When it is ready, hand over a short list of what to look at in Preview.

The builder writes `viva-practice.html`, runs its calculation code on `raw-timings.csv` against a separate calculation, and checks the file rules without opening a browser. Because no agent opens the page in a browser, you go through it using the short list the builder hands over.

The practice page is not the examiner. Its follow-up questions are written in advance from the report and it cannot judge your answer. Live back and forth stays in the examiner’s thread.

Result: One offline file, `viva-practice.html`, under 1 MB, that loads nothing from outside. The builder compared the page’s calculations with a separate script across all 1,024 combinations of readings, and they agreed. It did not open the page in a browser.
Picture: The builder’s report in its thread, ending with its short list for **Preview**.

## Use the practice page

In our run, the project chat gave a short summary and named the builder’s thread, where the full report and short list sit, while the messages you send stay in the project chat. Question cards and approval cards can also show in an agent’s own thread. In the **Threads** tab, go back to the list and open the thread with the builder’s report on the practice page. Read the full report there first, with the short list at its end.

A new file can be missing from **Files** until you reload the browser page, and reloading clears what is open in **Preview**. If `viva-practice.html` is not in **Files** yet after the builder finishes saving it, reload the page first, as long as nothing unsaved is open. After a reload, Cowork can open on **Workspace**, so choose your project again. Open `viva-practice.html` in Cowork's **Preview** and click **Full size**. Look through the chart and leave out a reading you want to inspect to see how the average changes.

Write a short explanation in the page and read the follow-up question it shows. The explanation in our pictures was made up for this demo. Press the page's **Copy** button to copy your explanation. If **Copy** fails inside **Preview**, the text stays selected and the page tells you to press Ctrl+C or Cmd+C.

Do not open another file, go back to the file list, or choose **Open** or **Decide** on a small card until you have compared both averages with the Shell in the next section, because that empties the page. Click **Back beside the conversation**, paste your explanation into the project chat’s own box, not a thread’s, and send it with this message.

> Save my pasted explanation as my-explanation.md without changing anything, and have the examiner reply to it with one follow-up question. Once my-explanation.md is saved, ask for my approval of viva-practice.html without waiting for the examiner.

An approval for `viva-practice.html` will come, so leave it alone wherever it shows, in an agent’s thread or in the project chat, until every check in “Check the result yourself” is done. Reading the thread is fine. If a small approval card shows in the project chat, do not press its **Open** or **Decide**, because both empty the page in **Preview**.

The examiner also ends its reply in its own thread on one more question, and the approval may sit right above the reply box in that same thread. Do not send a message in the project chat or reply to the examiner while the approval is waiting, because sending a message in either place can remove it. If something looks wrong, wait and use **Send back** on the approval card when you answer it. So the order is to read the question, finish every check, answer the approval first, and only then reply to the examiner if you want to go on. You do not have to answer that question at all.

Wait until the project chat or the builder’s thread says that `my-explanation.md` is saved. Going through the **Threads** tab keeps the practice page open, so go back to the list and look under **Waiting**, **Needs you** or **Done** for the examiner’s reply about the explanation you just pasted. It may come below the old unanswered question in the viva’s thread or in a new thread in the list. If it is in neither place yet, go on with the checks and look in both places again later. If an approval card sits in front of the reply, go on with the checks and read the question after **Approve**. Then go back to the page through the **Files** tab.

Result: `my-explanation.md` held exactly what we pasted. The examiner asked one more question in the viva’s own thread, tied to our explanation, and we left it unanswered. The approval card came in the builder’s thread.
Picture: `viva-practice.html` open at **Full size** in **Preview**, with all ten readings in and nothing left out.

## Check the result yourself

With `viva-practice.html` still open, note the average of all ten readings. Do not go back to the file list or open another file yet, because that clears the page. Then leave out whichever reading stood out on the chart, and note the average of the remaining readings. Always keep both averages in view, because leaving a reading out only to make the result look better is not good practice.

Open the Shell with **+**. Opening a Shell does not empty the page in **Preview**. To print the average of all ten timings from `raw-timings.csv`, run this command:

`awk -F, 'NR>1 {s+=$2; n++} END {print s/n}' raw-timings.csv`

To leave out one reading, run the next command and change the `1` after `!=` to the number of the reading you left out in `viva-practice.html`:

`awk -F, 'NR>1 && $1!=1 {s+=$2; n++} END {print s/n}' raw-timings.csv`

The results may show more decimals than the page does. Check that both Shell averages match what the page shows.

Now open the answer key on your own computer to compare both averages, possible causes and the follow-up questions from the viva, plus the reply to your explanation if it has already arrived. Open the thread through the **Threads** tab so that the page stays open. If the reply has not arrived yet, compare it later. Compare it after **Approve** if an approval card sat in front of it. Do not send the answer key in the project chat.

[answer key]

- `viva-practice.html` is one file under 1 MB and loads nothing from the internet.
- `viva-practice.html` lets you leave out any reading you choose, not only one it picked for you, and keeps both averages visible.
- The page states plainly that its follow-ups are written in advance from the report and that it cannot judge your answer.
- In its own thread, the examiner asked one question at a time, waited for your answer and did not state a cause for the timing difference as certain.
- `my-explanation.md` is in **Files** and holds exactly what you pasted. If it is not in **Files** yet, reload only after you have compared both averages with the Shell, because reloading empties the page.
- With our files, all ten readings averaged 18.137 s on the page, 18.137 in the **Shell** and 18.137 s in the answer key. Without reading 7, they averaged 17.961 s on the page, 17.9611 in the **Shell** and 17.961 s in the answer key.

At **Full size**, click **Back beside the conversation** to bring the project chat into view. Even if the **Threads** tab shows an orange dot, the approval usually sits right above the message box on a card with **Approve** and **Send back**. Read it first and check that it is about `viva-practice.html`. Choose **Approve** if every check is right, or **Send back** if one fails and say what differed.

If that card is not there, open the **Threads** tab, and if a thread is already open, click the **Back to Threads** arrow beside its name to return to the list. Look under **Needs you** for a thread whose card has those two buttons. An entry named **Coordinator** means the approval waits in the project chat, and clicking it only leads back there. A card with only **Reply in words** and **Done** is not the approval and needs no answer.

After **Approve**, the chat or thread where you approved shows “Approved” and no files change. After **Send back**, a box asks “What should it do instead? (optional)”, the agent makes the change, and once a new card comes, go back to the file list in **Files**, open `viva-practice.html` again, and repeat the checks before choosing.

This is typed practice, not a spoken exam. Nobody can know from the table alone why one reading is different, so any cause is only possible. The app is not the examiner, and its follow-ups are fixed in advance for this report.

If you use your own work, start a new project first, because using the same one would overwrite `viva-practice.html` and `my-explanation.md`. Each agent is saved for one project under **Kept for**, so save both agents again for the new project, with the changed instructions, before you send the first message. For both, repeat all the settings you used in the first step, with only **Kept for** changed to the new project. Make sure you set **May** to **Read, change files and run commands**, because a new agent starts at **Only read the project** and can’t build or save anything.

Attach your report as plain text, Markdown or PDF, and your data as CSV, not a Word or Excel file. Swap `pendulum-report.md` and `raw-timings.csv` for your own file names in both agents’ instructions and in the first two messages, and swap `raw-timings.csv` in both Shell commands too. In the builder’s instructions, also change `average period, average time for 10 swings, and calculated g using the pendulum length from the report`, `any raw timing` and `a timing difference` to match what you measured.

The practice page is built around one list of repeated readings where you leave one out and compare averages, so data of another shape needs more changes to the builder’s instructions. The examiner’s questions in its own thread do not depend on that. Our answer key fits only the sample report, so check your own numbers in Shell instead and adjust the command if your CSV has a different layout. We tested only the invented pendulum report and its ten timings, and no other report or subject.

Picture: Two pictures: the two averages printed in the **Shell**, and `viva-practice.html` with both averages side by side.

## Sources

- The report, the timings, the answer key and the two agents' instructions | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
- The role-played answers | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
