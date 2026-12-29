---
status: ready
published: 2026-12-29
topic: Research
title: Build an AI research lab
card: Set up six agents to test tree-based models against neural networks on small tables and write a report.
row: Six agents test tree-based models against neural networks and report.
promise 1: One fixed plan sets the win rule, and you approve it before anything is built, trained or tested.
promise 2: A separate Checker repeats the run and scores saved predictions, and the Writer builds a report with a chart.
search: experiment benchmark research lab tabular data tree models neural networks papers replication science
simulated: The film replays one real run with the waiting sped up, and we answered the approval cards ourselves.
limit: The agents used their own simple models on six small tables, and most of the narrow 0.0104 AUC lead came from one table, Ionosphere. Without it the lead is 0.0031, too close to call.
agents: reader.txt, planner.txt, builder.txt, runner.txt, checker.txt, writer.txt
messages: research-lab-messages.txt
starter: research-lab-starter.zip
card picture: A research report beside a chart of AUC on six tables for tree-based models and neural networks. The two lines almost touch, except on one table.
---

## Build the team

You will make a small lab that takes one question to a checked report. It uses six saved agents: the Reader finds papers, the Planner plans the test, the Builder writes code, the Runner runs it, the Checker repeats and checks it, and the Writer writes the report.

Create a project called `Small tables lab` with this description: Find out whether tree-based models still beat neural networks on small tables of data.

Each new thread works on its own branch, and each agent starts from the branch before it, so set up the project first. The film doesn't show this step, and we tested it separately. There is no button for Git setup. Before sending the message below, replace YOUR NAME and YOUR EMAIL with your own. Both go into every commit, so anyone who gets the project can read them; choose an email you don't mind sharing.

> Set up Git in this project with a branch called main, and make a first commit with the files here. Use the name YOUR NAME and the email YOUR EMAIL, and save both for this project only.

In our test, Cowork made a first commit on `main` and pushed nothing anywhere. A **Needs you** card warns about changed files that can run commands; it sounds alarming, but it is expected and there is nothing to approve, so click **Decide**, then **Seen**. To check, press **+** in the right-hand panel, choose **Shell** and run `git log -1 --oneline main`. It prints one line: a short code first, then a title the agent wrote. If it shows an error, paste the error into the project chat, ask for the first commit to be made, and run the check again before going on. We haven't had this error ourselves.

In **Automations**, open **Agents** and click **Create agent** for each file in the `agents` folder of `research-lab-starter.zip`. Copy **Name**, **What it's for** and **Instructions** into the matching fields. For **Instructions**, copy only the text between the "Instructions" and "Settings" headings, without the headings.

[agents]

Leave **Runs on** and **Model** on **Default**. Set **Thinking** to medium for the Reader and the Writer, high for the Planner, the Builder and the Checker, and low for the Runner. If the form has no **Thinking**, reload the browser page and open the form again. Set **May** to **Read, change files and run commands**. **Kept for** starts on **Every project**; change it to the option with your project's name followed by "only" (ours read **small-tables-lab only**). Click **Save**. Finish and save one agent before starting the next, because fields that haven't been saved can be cleared. If a field goes empty while you fill in the form, paste it again before you save.

Result: All six agents are saved in `Small tables lab`.
Picture: The six saved agents.

## Give it the question

In **Automations**, choose the **Automations** tab beside **Agents**, then **Create automation**. Change how often to **Once**, check the day, set a time a few minutes ahead, change **Claude Code** (or your default agent program, such as **Codex**) to **Reader**, check that it names your project, paste this into the large text box and click **Create**.

> On small tables of data, do tree-based models still beat neural networks? Find 3 to 5 papers that test this, and note what each one really claims.

Then paste this into the project chat and send it before that time arrives. Both texts are in `research-lab-messages.txt`. To ask another question, change both texts. We've only run this one.

> We're going to answer one question: on small tables of data, do tree-based models still beat neural networks?
>
> An automation starts the reader. When it hands over, start my other agents one at a time, one thread each, in this order: planner, builder, runner, checker, writer. Give each one the branch of the one before it.
>
> The planner will ask me to approve its plan. It asks me itself, so don't ask me again for the same thing. Nothing gets built or run before I approve. If the checker sends the work back, return it to the agent it names, then check again.
>
> Finish with a report I can open. Every number must come from a saved run. If the result is unclear, or the prediction was wrong, say so. You can read papers and download the data tables, but don't install or publish anything.

In our run, the Reader opened five papers in `papers.md`. The project chat's own agent wrote a handoff as if it came from the Planner, saying we had approved, and later admitted it. Cowork stopped that turn. We corrected it ourselves in the project chat: nothing was approved yet, and the lab had to wait for the Planner's real plan and our real approval. Nothing had been built.

Result: Your automation is scheduled and your chat rules are sent.
Picture: The one-time automation.

## Approve the plan

Before any model trains, the Planner fixes `plan.md` with its prediction, tables, models and verdict rule. Your Planner writes its own plan, so it may choose other tables, other models and another rule. Ours tested boosted trees and random forests against one- and two-hidden-layer neural networks, eight settings per side.

The score is AUC: the chance a "yes" row ranks above a "no" row, where 0.5 is guessing and 1 is perfect. Our rule said trees win with an average lead of at least 0.01 across six tables, leading on at least 4 of 6.

Open the Planner's thread. **Details** on the approval card shows only a short summary, so open `plan.md` from **Files** in the Planner's thread and read it before choosing **Approve** (it can't change after that) or **Send back**. After **Send back**, write what should change and click **Send back** again. In the project chat, you can instead choose **Decide** on the **Needs you** card, and the same choice opens on the right. In our run, the first plan used software from another project and allowed too long a run, so we sent it back with a note and approved the revised plan. After that last approval, we had nothing more to do; the project chat started each agent by itself.

Result: Your plan is approved, and only now does building start.
Picture: The revised approval card with the prediction marked.

## Run and check it

In our run, the Builder downloaded six tables from the UCI Machine Learning Repository (about 0.4 MB; they are not in the ZIP), installed nothing, wrote its own simple models in plain Node and passed 40 checks on made-up data.

The Runner saves every run, including crashes, in `results/` with `results-log.txt`. In our run, all 180 runs finished in 227.3 seconds.

The Checker didn't write the code. It scores saved predictions with its own script and repeats the test in `recheck/` (465.5 seconds in our run). Getting the same numbers back shows the test repeats. It isn't new evidence. `check.md` starts with `PASS` or `SEND BACK`; ours said `PASS`, and the lab took about an hour.

Result: The full run and the repeat both finish.
Picture: The project chat with the full run's total while the Checker is still repeating it.

## Read the report

Open the Writer's thread and press **Open** on the attached `report.html`. **Files** then appears beside the report. The report needs no internet, and shows the chart, failures, limits and repeat command. Links in the report do not open in Preview: clicking a file link shows a white "Error code: 404" page, and paper links don't open either. The saved files are in **Files** beside the report, and the papers' addresses are in `SOURCES.txt` inside `research-lab-starter.zip`. If you have already clicked a link, choose **Source**, then **Preview**, above the page to get the report back.

The result is narrow. Trees led on all six tables by 0.0104 on average, and our rule needed 0.01. Most of that lead comes from Ionosphere. Without it the lead is 0.0031, too close to call.

With the Checker's own network score on Ionosphere, the lead is about 0.0086, also too close to call. That's a check on one table made after seeing the results, and it doesn't replace the verdict.

An earlier, smaller and different test pointed the other way.

These were the agents' own simple versions of the models, on six small tables. The networks were trained from scratch: pretrained networks such as TabPFN weren't tested, and all four newer papers the Reader opened put a pretrained network at or near the top on small tables. The numbers and timing are from our run, and yours may differ.

Result: You have read the report and its cautions.
Picture: The top of the report with its cautions.

## Check the result yourself

One average can hide one table. Here are the six leads from our run, so you can do the sum right from them: Heart Cleveland 0.0014, Ionosphere 0.0471, Indian Liver Patient 0.0023, Australian Credit 0.0047, German Credit 0.0039 and QSAR Biodegradation 0.0034.

Add the other five without Ionosphere and divide by 5: 0.0157 divided by 5 is 0.00314, or 0.0031 from the unrounded values.

For your own lab, open `check.md` from **Files** beside the report. Your run may use other tables, so your leads can have other names and values.

- Every planned run is saved, even one that crashed.
- `check.md` starts with `PASS`.
- Open the saved file from **Files** beside the report and compare its number with the report. In our run, `results/full/summary.json` holds the average lead (0.0104) and the lead without Ionosphere (0.0031); yours may use other names.

Picture: The chart with Ionosphere marked.

## Sources

- Research lab starter files and messages | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
- Heart Disease (Cleveland) | Janosi, A., Steinbrunn, W., Pfisterer, M., & Detrano, R. (1989), UCI Machine Learning Repository | https://archive.ics.uci.edu/dataset/45/heart+disease | CC BY 4.0
- Ionosphere | Sigillito, V., Wing, S., Hutton, L., & Baker, K. (1989), UCI Machine Learning Repository | https://archive.ics.uci.edu/dataset/52/ionosphere | CC BY 4.0
- ILPD (Indian Liver Patient Dataset) | Ramana, B. & Venkateswarlu, N. (2022), UCI Machine Learning Repository | https://archive.ics.uci.edu/dataset/225/ilpd+indian+liver+patient+dataset | CC BY 4.0
- Statlog (Australian Credit Approval) | Quinlan, R. (1987), UCI Machine Learning Repository | https://archive.ics.uci.edu/dataset/143/statlog+australian+credit+approval | CC BY 4.0
- Statlog (German Credit Data) | Hofmann, H. (1994), UCI Machine Learning Repository | https://archive.ics.uci.edu/dataset/144/statlog+german+credit+data | CC BY 4.0
- QSAR biodegradation | Mansouri, K., Ringsted, T., Ballabio, D., Todeschini, R., & Consonni, V. (2013), UCI Machine Learning Repository | https://archive.ics.uci.edu/dataset/254/qsar+biodegradation | CC BY 4.0
- Why do tree-based models still outperform deep learning on tabular data? | Grinsztajn, Oyallon & Varoquaux (2022) | https://arxiv.org/abs/2207.08815 | arXiv non-exclusive distribution licence
- When Do Neural Nets Outperform Boosted Trees on Tabular Data? | McElfresh et al. (2023, revised 2024) | https://arxiv.org/abs/2305.02997 | arXiv non-exclusive distribution licence
- Tabular Data: Is Deep Learning all you need? | Zabërgja, Kadra, Frey & Grabocka (2024, revised 2025) | https://arxiv.org/abs/2402.03970 | arXiv non-exclusive distribution licence
- TabArena: A Living Benchmark for Machine Learning on Tabular Data | Erickson et al. (2025) | https://arxiv.org/abs/2506.16791 | CC BY 4.0
- OmniTabBench: Mapping the Empirical Frontiers of GBDTs, Neural Networks, and Foundation Models for Tabular Data at Scale | Jiang et al. (2026) | https://arxiv.org/abs/2604.06814 | arXiv non-exclusive distribution licence
