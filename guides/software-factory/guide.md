---
status: ready
published: 2026-12-28
topic: Code
title: Build a software factory
card: Create a booking app and review each change before you approve it.
row: Turn a request into a booking app, then try it before you approve it.
promise 1: Send one sentence. One agent plans the app, one builds it and one tries to break it.
promise 2: You’ll try it yourself and decide what’s finished.
search: software app calendar sessions slots 3D printer students planner builder breaker tests approve merge
card picture: A booking calendar beside a Cowork card asking to approve merging the booking app.
agents: planner.txt, builder.txt, breaker.txt
pdf: How-to-build-a-software-factory.pdf
starter: print-lab-starter.zip
messages: Software-factory-prompts.txt
---

## Write the rules

You’ll make an app that lets students book time on the college 3D printer. Create a project called `print-lab` in Cowork.

You need Git and a first commit before you start. Press **+** in the right-hand panel, choose **Shell**, then run `git log -1 --oneline main`. It prints one line, a short code first and then a title the agent wrote. An error means there’s no commit yet.

If there’s no commit, replace YOUR NAME and YOUR EMAIL with your own before sending this in the project chat. Both go into every commit, so anyone who gets the project can read them. Choose an email you don’t mind sharing. Nothing is pushed anywhere.

> Set up Git in this project with a branch called main, and make a first commit with the files here. Use the name YOUR NAME and the email YOUR EMAIL, and save both for this project only.

A **Needs you** card warns about changed files that let agents or Git run code. It looks alarming, but it’s expected during Git setup and there’s nothing to approve. Choose **Decide**, then **Seen**. Run the **Shell** check again. It prints one line, a short code first and then a title the agent wrote. An error means there’s no commit yet.

Unzip `print-lab-starter.zip`. Attach `print-lab-rules.md` in the project chat and send this message with it.

> Add the attached rules to AGENTS.md at the project root. Keep the existing instructions. Show me the changes and wait for my approval before committing them to main.

Approve only the rules. Then open `AGENTS.md` in **Files** and read **How this project works**.

Result: The rules are in `AGENTS.md`, in plain English. You can change them whenever you like.
Picture: AGENTS.md in Cowork. How this project works: the planner turns the sentence into PLAN.md, the builder builds the app in its own copy, and the breaker tries to break it and fixes nothing.

## Make the agents

In **Automations → Agents**, choose **Create agent** for each of the three: planner, builder and breaker. Their files are in the starter kit. Copy **Name**, **What it’s for** and **Instructions** into the matching fields. If a field goes empty while you fill in the form, paste it again before you save.

[agents]

For each one, set **Thinking** to **high** and **May** to **Read, change files and run commands**. Change **Kept for** to `print-lab` only. If the form has no **Thinking**, reload the browser page and open the form again. Save the agent.

These instructions leave out two reporting tasks our agents had in the video. The app doesn’t need them.

Result: Three agents, kept for `print-lab`. The breaker didn’t write the app, and it never fixes anything.
Picture: The breaker’s settings. Thinking: high. May: read, change files and run commands. Kept for: print-lab only.

## Send one sentence

Send this message in the project chat.

> Let students book a time slot on the college 3D printer.

The planner writes a short plan, then asks you. Choose **Decide** on the card marked **Needs you**, then open **Details** and read what it assumed. If the plan fits, choose **Approve**. If it includes cancelling, as ours did, choose **Send back** with this note:

> Leave cancelling out of this version. I'll ask for it next, as its own sentence. The rest is good.

In our run, the builder started after that without a second plan card, so check that `PLAN.md` covers booking alone.

Once the app is built, the breaker tries to break it. Anything it finds goes back to the builder. This takes a while; the video skips the waiting.

Result: Our breaker found a badly formed request that could still book a slot. Yours may find something else, or nothing.
Picture: The breaker’s report: a request that isn’t valid JSON can still book a slot. It gives the steps to repeat it, what should happen, what happened, and the name of its test.

## Try it, then decide

Cowork puts a link to the running app in the chat. It opens in a browser tab, and works only on the computer running XO. If you can’t use that computer, ask Cowork for screenshots of a booking and a refusal.

Open the link in two tabs and pick a different student in each. Ours were **Ana** and **Ben**. Book a free slot as Ana, then try the same slot as Ben. Refresh both tabs: only Ana should have it.

The video puts both students side by side, a view made for filming, and they click at the same instant. To check that case, read the breaker’s report. Ours had six students try at once, 15 times, and only one got the slot each time.

Next, read the approval card. Choose **Approve** to merge the app into `main`, or **Send back** if a check is missing. Cowork asked twice on our first merge. If it asks you again, check that both cards are for the same version.

After Cowork confirms the merge, you can ask for a fresh check and link. This isn’t in the video.

> Rerun both test suites on main. Report passes, failures and skips. Start the app from main on a free port with a separate database and send me the local link.

To start the app yourself, run `python3 app.py --port 8000 --db bookings.sqlite` in **Shell** on `main`. Then open `http://127.0.0.1:8000/` on that computer.

Result: In our run, all 59 tests passed: 47 from the breaker and 12 from the builder.
Picture: The approval card says what broke and how it was fixed. A line is marked: all 59 pass, 47 from the breaker and 12 from the builder.

## Send the next sentence

The factory is still there, so the next change is one more sentence.

> Let students cancel a booking.

It goes through the same steps with the same agents. Before you approve the plan, check that only the student who booked can cancel, and only before the slot starts.

Read past the test results on the new card. It also says what nobody has tested.

Result: Our card warned that another website might be able to book for a student. Nobody had tried it, so we knew that before approving.
Picture: The second approval card. All 91 tests pass, and a paragraph is marked as what nobody has tested: the app doesn’t check which website a request comes from.

## Check the result yourself

Open the new link from Cowork. Pick two students again, such as Ana and Ben. Book a future slot as Ana and check that Ben can’t cancel it. Switch back to Ana, click **Cancel**, then book the slot as Ben. Keep this demo on your computer, because anyone can pick Ana’s name. The video opens **Launchpad**, Cowork’s tool for putting apps online, and stops before deploying.

- The freed slot can be booked by someone else.
- Every test on the approval card passes.

Picture: The booking calendar after Ana cancels. Tuesday’s 11:00 slot is marked “Free again”.
