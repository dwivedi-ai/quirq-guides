---
status: ready
published: 2026-12-28
topic: Code
title: How to build your own AI coding agent
card: Three friends split ₹100 and one paisa goes missing. Teach an agent to find the bug, fix it and run the tests.
row: Teach an agent to fix a bug that leaves a ₹100 bill one paisa short.
promise 1: Build a reusable agent that finds the cause of a bug, makes a small fix and runs the tests.
promise 2: You’ll set its rules and decide which changes to keep.
search: coding agent bug fixer debug code tests npm test git shell automations agents instructions review approve merge javascript split bill cowork
card picture: Cowork shows the change to index.html, two passing tests, and the card asking to merge the fix.
agents: Bug-fixer.txt
pdf: How-to-build-your-own-AI-coding-agent.pdf
starter: split-bill-starter.zip
---

## Bring in the app

Three friends split a ₹100 bill, but the app loses one paisa. Create a project called `split-bill` in Cowork.

You need Git and a first commit before you go on. Press **+** in the right-hand panel, choose **Shell**, then run `git log -1 --oneline main`. If it prints one line, a short code first and then a title the agent wrote, there’s already a commit, so skip the message below and go on to unzipping `split-bill-starter.zip`. An error means there’s no commit yet.

If there’s no commit, replace YOUR NAME and YOUR EMAIL with your own before sending this in the project chat. Both go into every commit, so anyone who gets the project can read them. Choose an email you don’t mind sharing. Nothing is pushed anywhere.

> Set up Git in this project with a branch called main, and make a first commit with the files here. Use the name YOUR NAME and the email YOUR EMAIL, and save both for this project only.

A **Needs you** card warns about changed files that let agents or Git run code. It looks alarming, but it’s expected during Git setup and there’s nothing to approve. Choose **Decide**, then **Seen**. Run the **Shell** check again. It prints one line, a short code first and then a title the agent wrote. An error means there’s no commit yet.

Unzip `split-bill-starter.zip`. Attach `index.html`, `package.json` and `test/split.test.js` in the project chat. Send this message with the files.

> Here's a small app that splits a bill, with its test. It has a bug, and we'll fix that next. For now, just add the files to main as they are, and put split.test.js in a folder called test.

Open `index.html` in **Files**. Run `npm test` in **Shell**.

Result: The three shares add up to **₹99.99**. The test passes for two friends and fails for three. You’ve found the missing paisa.
Picture: The bill splitter: Asha, Ravi and Meera each pay Rs 33.33. The total, Rs 99.99, is marked.

## Build the agent

In **Automations → Agents**, create **Bug fixer**. Describe its job as finding bugs and testing fixes. Copy the rules below and paste them into **Instructions**. If a field goes empty while you fill in the form, paste it again before you save.

Set **May** to **Read, change files and run commands**. Under **Kept for**, select `split-bill` only. Save the agent.

[agents]

Result: Bug fixer can change files and run tests only in your `split-bill` project.
Picture: Bug fixer’s settings. Thinking: medium. May: read, change files and run commands, which is marked. Kept for: split-bill only.

## Give it the bug

Send this message in the project chat. Open the **Bug fixer** thread to follow the investigation.

> Three friends split a Rs 100 bill. The app tells each of them to pay Rs 33.33, but that adds up to Rs 99.99. One paisa is missing. Ask the Bug fixer to find out why and fix it.

Result: The agent traces the lost paisa to rounding each share separately.
Picture: Bug fixer explains: Rs 100 is 10,000 paise, which doesn’t divide by three. Each share was rounded separately, so the last paisa was never given to anyone. Rs 200 between three came to Rs 200.01.

## Review the fix

In the thread’s **Changes** tab, open `index.html`. Check that `splitBill` divides the bill in whole paise and gives out the remainder one paisa at a time.

Make sure the tests haven’t changed. Choose **Approve** to merge into `main` or **Send back** to ask for changes.

Result: Cowork shows the proposed change and waits for your decision.
Picture: Cowork’s approval card, “Merge the missing-paisa fix into main”, with Approve marked beside Send back.

## Check the result yourself

Once the merge is complete, run `npm test` on `main`. Open `index.html` and split ₹100 between three friends again.

- Both tests pass.
- The bill totals exactly ₹100.00.

Picture: Asha pays Rs 33.34, Ravi and Meera Rs 33.33 each. The total, Rs 100.00, is marked as correct.
