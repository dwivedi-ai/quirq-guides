---
number: S07
topic: Data
title: CSV to interactive dashboard
card: Turn a ticket sales CSV into a filterable dashboard, list any unusable rows, and check one event from the CSV.
row: Build a filterable ticket dashboard from a CSV and check one event.
promise 1: You get one offline dashboard page where picking an event updates the chart, totals and rows together.
promise 2: You agree what changes the totals first, then check one event against the raw CSV and the answer key.
search: CSV dashboard ticket sales treasurer filter chart refunds event INR builder checker
simulated: The chat in the film is an example we wrote, while the app and its results are real. Your own agents will word things differently.
made up: The ticket sales file is invented sample data for five student club events from October to December 2026.
example: /examples/csv-dashboard/
answer key: csv-dashboard-answer-key.csv
agents: builder.txt, checker.txt
status: ready
published: 2026-12-29
card picture: Rows of ticket-sales.csv beside a bar chart of net sales by event, with Winter Concert highlighted.
---

## Save the two agents

You’ll turn a ticket sales spreadsheet into one page, `ticket-dashboard.html`, where picking an event updates the chart, totals and rows together. The file `ticket-sales.csv` is invented sample data in Indian rupees for Quiz Night, Film Screening, Battle of the Bands, Winter Concert and Drama Night.

First create a project in Cowork and name it, for example **Ticket sales dashboard**. The agent form can only list a project that already exists. Unzip `csv-dashboard-starter.zip`.

In **Automations → Agents**, choose **Create agent** for each of the two agents: builder and checker. Their files are `agents/builder.txt` and `agents/checker.txt` inside `csv-dashboard-starter.zip`. Copy **Name**, **What it’s for** and **Instructions** from each file into the matching fields. If a field goes empty while you fill in the form, paste it again before you save.

[agents]

For each agent, set **Thinking** to **high**. If the form has no **Thinking**, reload the browser page and open the form again. Change **May** from **Only read the project** to **Read, change files and run commands**, and change **Kept for** from **Every project** to the project by its name. Leave **Runs on** and **Model** at **Default**, then choose **Save**.

Keep `csv-dashboard-answer-key.csv` as a separate download outside your Cowork project, and open it outside the project only after you compare your page and the checker in “Check the result yourself”. Do not attach it in Cowork, even without sending it, because Cowork stores an attached file in the project straight away.

Result: You should now see both saved agents in **Automations → Agents**, with **Runs on** and **Model** at **Default**, **Thinking** at **high**, **May** at **Read, change files and run commands**, and **Kept for** set to your project.
Picture: The builder’s agent form, filled in with **Thinking** at **high**, **May** at **Read, change files and run commands**, and **Kept for** at **ticket-sales-dashboard only**.

## Agree the numbers

Attach only `ticket-sales.csv` in the project chat and send this message with it.

> Save the attached file in the project as ticket-sales.csv, unchanged. Have the builder make ticket-dashboard.html from ticket-sales.csv for a student club treasurer, so picking an event updates the chart, totals and rows together. List any row that cannot be used, with a reason, on the page only. Do not give a row, reason or count in this chat or in any thread until I have looked at that list on the page. Pass that request on to any thread you start. Before working out any totals, have the builder ask me how refunds count and give me choices to pick from. Leave each agent's model and thinking as I set them.

Before building the page, the builder reads `ticket-sales.csv` and asks one question about how refunds count, with choices to pick from. Cowork can show this question in two ways. When a saved agent asks, as the builder does, the project chat shows a small card marked **Needs you**, with the question, **Open** and **Decide**. Choosing **Decide** opens a panel on the right with the choices and **Reply in words**. When the project chat’s own agent asks, the question and its choices sit just above the message box, with no **Decide**.

Either way, one click on a choice sends it straight away. **Undo** shows only briefly, and the chat then says “Answered · ” followed by the choice. The card with the question on it is the builder’s question, so answer it right away because the builder waits for your answer. The approval that comes at the end may show as a full card without the **Needs you** mark, and you leave that one until the last checks. With our files, the builder asked “How should refunds count in the dashboard’s sales and ticket totals?” and offered three choices: take refunds off both sales and ticket counts, take refunds off sales only, or take refunds off neither. We chose the first option.

Pick the choice whose title says that refunds come off both sales and ticket counts. If no title says both, choose **Reply in words**. That opens a box, “Type your answer”, with **Send** and **Cancel**, where you can type “Yes, take refunds off both sales and ticket counts.”

The builder then creates `ticket-dashboard.html`, runs the page’s calculation code on `ticket-sales.csv` on its own and compares it with a second calculation. It never opens the page in a browser. When it replies, it hands over a short list of what you should look at in **Preview**.

Result: With our files, the question came before any total and we chose the first option, taking refunds off both sales and ticket counts. The builder wrote `ticket-dashboard.html` at 41,705 bytes, loading nothing from outside, and its two calculations matched.
Picture: The project chat with the builder’s question about refunds, its three choices and the answer underneath.

## Try the dashboard

The project chat shows only the first line of an agent’s report, so open the **Threads** tab. **Threads** is the first tab in the panel on the right, and at **Full size** all the tabs show. Beside the chat it can be out of sight, and then the **Threads** button at the top of the project chat, with a speech bubble on it, opens the same list. If a thread is already open there, the **Back to Threads** arrow beside its name goes back to the list.

Cowork writes a job title for each thread instead of the agent’s name, so find a thread by the job its title names. A finished thread is usually under **Done**, a heading in the list that can be folded, so open **Done** if it is folded. If it is not there, look under **Needs you**.

Open the thread with the builder’s report to read the full report and its short list of what to look at. Messages you send stay in the project chat, while a question card or an approval card can also show in the agent’s own thread.

A new file can be missing from **Files** until you reload the browser page, and reloading clears what is open in **Preview**. If `ticket-dashboard.html` is not in **Files** yet, reload only after the builder has finished saving it and while nothing unsaved is on the page. After a reload, Cowork can open on **Workspace**, where you choose your project again.

Then open `ticket-dashboard.html` in **Preview** and click **Full size**.

Pick an event and confirm that the chart, the totals and the table of rows all change together. Check that order numbers starting with zero keep their zeros and buyer names with commas stay whole: with our files, `00871` kept its leading zeros, and “Grewal, Harsh” and the other buyer names stayed whole.

If the page includes a control to open another CSV from your computer, wait until you have finished **Check the result yourself** and answered the approval before trying it inside **Preview**, because replacing the rows removes the sample data that the next two sections use. If a note beside that control offers a rebuild, do that in a new project. In our test in a browser, **Choose a CSV file** opened a three-row cut of the same sample. We did not try the page inside Cowork’s own **Preview**.

The page cannot read `ticket-sales.csv` sitting next to it in the project. The rows are copied inside `ticket-dashboard.html`, so changing the CSV means either opening the new file inside the page or making a page in a new project, as described in the last section of this guide.

Stay on this page until the last section is done, because opening another file, going back to the file list or choosing **Open** or **Decide** on a card in the project chat starts it fresh. Going to the **Threads** tab and returning with the **Files** tab keeps what you chose.

Result: With our files, picking each of the five events updated the chart, totals and rows together. Nothing ran off the side at computer width or at narrow phone width in a browser, not on a real phone.
Picture: `ticket-dashboard.html` with **All events** chosen.

## See what was left out

Stay in `ticket-dashboard.html` in **Preview** and open the page’s list of rows that could not be used. That list is there to show any row the page could not read, printed as it appeared in the CSV, with its line number and a plain reason. Any row on that list must stay out of every total and chart.

Keep that limit in mind whenever you read the totals: they cover only the rows the page could read, so if any row is on that list, its event may have sold a little more.

Result: With our files, **Rows that could not be used** held 2 rows. Line 72, a Battle of the Bands sale, had “#VALUE!” for the number of tickets and the amount, not a whole number above zero or a plain amount in rupees. Line 130, a Winter Concert order, stopped early with 5 of the 10 columns, missing the number of tickets, price, amount, kind and refunded order. Because of line 72 and line 130, Battle of the Bands and Winter Concert may have sold a little more than the totals show.
Picture: **Rows that could not be used** open on the page, showing lines 72 and 130 with their reasons.

## Check the result yourself

Stay in `ticket-dashboard.html` in **Preview** and choose **Winter Concert**. This event includes refunds, including one refund for part of an order, so it tests the rule that refunds come off. Write down or copy the page’s six labeled figures before leaving **Preview**: tickets sold, tickets refunded, net tickets, sales, refunds and net sales.

Click **Back beside the conversation**, which keeps your selection on the page, and send this message in the project chat.

> Have the checker add up Winter Concert from ticket-sales.csv without looking at ticket-dashboard.html. Refunds come off sales and ticket counts. Report tickets sold, tickets refunded, net tickets, sales, refunds and net sales, and list any row it could not use with a reason. Then ask for my approval of ticket-dashboard.html.

An approval for `ticket-dashboard.html` will come, so leave it alone wherever it shows, in an agent’s thread or in the project chat, until every check in “Check the result yourself” is done. Reading the thread is fine. If a small approval card shows in the project chat, do not press its **Open** or **Decide**, because both empty the page in **Preview**. Do not send another message in the project chat or in the thread that is asking while the approval is waiting, because that can remove it. If something looks wrong, wait and use **Send back** on the approval card when you answer it.

The checker reads only `ticket-sales.csv` and never opens `ticket-dashboard.html`. It may hold back its list of rows it could not use, because your first message asked for that until you had looked at the page. That is fine, because you compare only the six figures here.

Open the **Threads** tab, go back to the list, and open the thread with the checker’s report on Winter Concert to read its six figures. The thread and the page are not on screen together, so compare the six figures you wrote down or copied (tickets sold, tickets refunded, net tickets, sales, refunds and net sales) with the checker’s. Only then open the answer key outside your project and compare Winter Concert against both sets of figures.

[answer key]

- `ticket-dashboard.html` is one file under 1 MB, loads nothing from outside and works offline.
- Picking an event updates the chart, totals and rows together.
- Tickets sold, tickets refunded, net tickets, sales, refunds and net sales are labeled separately.
- Order numbers keep their leading zeros and buyer names with commas stay whole.
- The checker worked from `ticket-sales.csv` without reading `ticket-dashboard.html`.
- `csv-dashboard-answer-key.csv` stayed out of the project until after the page and the checker were compared.
- With our files, all six Winter Concert figures match on the page, from the checker and in the answer key: 93 tickets sold, 8 tickets refunded, 85 net tickets, ₹27,650 sales, ₹2,100 refunds and ₹25,550 net sales (the checker prints INR 27,650, INR 2,100 and INR 25,550), with line 130 left out. The checker never saw the page or the answer key.

Both agents could still make the same wrong assumption about refunds, which is why you agreed the rule first. The totals cover only rows that could be read, and the page cannot read a changed CSV sitting beside it in the project.

At **Full size**, click **Back beside the conversation** to bring the project chat into view. Even if the **Threads** tab shows an orange dot, the approval usually sits right above the message box on a card with **Approve** and **Send back**. Read it first and check that it is about `ticket-dashboard.html`. Choose **Approve** if every check is right, or **Send back** if one fails and say what differed.

If that card is not there, open the **Threads** tab, and if a thread is already open, click the **Back to Threads** arrow beside its name to return to the list. Look under **Needs you** for a thread whose card has those two buttons. An entry named **Coordinator** means the approval waits in the project chat, and clicking it only leads back there. A card with only **Reply in words** and **Done** is not the approval and needs no answer.

After **Approve**, the chat shows “Approved” and no files change. After **Send back**, a box asks “What should it do instead? (optional)”, the agent makes the change, and once a new card comes, go back to the file list in **Files**, open `ticket-dashboard.html` again, and repeat the checks before choosing.

To use your own data in a new project, save any spreadsheet as CSV and attach one file with one row per sale or refund. Change “Winter Concert” in the second message to a group from your file.

If your rows are not grouped by event, change “event” in the first message and in both agents’ instructions too. If your currency or items differ, change `Indian rupees`, `INR` and `tickets sold, tickets refunded, net tickets, sales (INR), refunds (INR) and net sales (INR)` in both agents’ instructions. Change “Report tickets sold, tickets refunded, net tickets, sales, refunds and net sales” in the second message as well.

If your file has no refunds, or if you gave the builder a different answer, change “Refunds come off sales and ticket counts.” in the second message too.

Each agent is saved for one project (**Kept for**), so save both agents again for the new project, with the changed instructions, before sending the first message. For both, repeat all the settings you used in the first step, with only **Kept for** changed to the new project. Make sure you set **May** to **Read, change files and run commands**, because a new agent starts at **Only read the project** and can’t build or save anything.

The rows are copied into the page, so it contains any names in the file, and sharing the page shares them too. Our answer key fits only our sample file, so check the page against the checker and add up a few rows by hand.

The page must stay under 1 MB, so a very large file will not fit. Only `ticket-sales.csv` and a three-row cut of it were tried, with no other columns or currency.

Picture: The checker’s report in its thread, showing the six Winter Concert figures.

## Sources

- Ticket sales, the answer key and the two agents' instructions | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
