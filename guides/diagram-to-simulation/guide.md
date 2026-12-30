---
number: S11
topic: Study
title: Textbook diagram to simulation
card: Turn a textbook lever diagram into a page you can move, test your guess and check the rule yourself.
row: Turn a lever diagram into a working page and check the rule by hand.
promise 1: Turn a textbook drawing of a lever into a page you can move, with your guess asked before the answer shows.
promise 2: Check the rule yourself by comparing the page against worked examples and your own sums on paper.
search: textbook diagram simulation lever fulcrum effort load balance newton force distance class 1 physics builder checker
simulated: The lever is simulated with numbers we chose, because the textbook drawing has no weights, distances or units. The chat in the film is an example we wrote, while the app and its results are real. Your own agents will word things differently.
example: /examples/diagram-to-simulation/
answer key: diagram-to-simulation-answer-key.csv
agents: builder.txt, checker.txt
status: ready
published: 2026-12-30
card picture: A drawing of a class 1 lever beside a lever you can move, with 20 N on one side and 50 N on the other.
---

## Save the two agents

You'll turn a textbook drawing of a lever into an interactive page called `lever-simulator.html`, guess which way it tips, move the effort until it balances, and check the rule yourself.

First create a project in Cowork and name it, for example **Diagram to simulation**. The agent form can only list a project that already exists. Unzip `diagram-to-simulation-starter.zip`.

In **Automations → Agents**, choose **Create agent** for each of the two agents, the builder and the checker. Their files are `agents/builder.txt` and `agents/checker.txt` in `diagram-to-simulation-starter.zip`. Copy **Name**, **What it's for** and **Instructions** from each file into the matching fields. If a field goes empty while you fill in the form, paste it again before you save.

[agents]

For each agent, set **Thinking** to **high**. If the form has no **Thinking**, reload the browser page and open the form again. Change **May** from **Only read the project** to **Read, change files and run commands**, and change **Kept for** from **Every project** to the project's name. Leave **Runs on** and **Model** at **Default**, then choose **Save**.

Keep `diagram-to-simulation-answer-key.csv` outside your project and do not open it yet. You will open it outside the project in “Check the result yourself,” after comparing the page with the checker’s three cases and your sums on paper. Do not attach it early, even without sending the message, because Cowork stores an attached file in the project straight away.

Result: You should now see both agents, the builder and the checker, in **Automations → Agents**, with **Thinking** set to **high**, **May** set to **Read, change files and run commands**, and **Kept for** set to your own project.
Picture: The builder’s agent form, filled in with **Thinking** set to **high**, **May** set to **Read, change files and run commands**, and **Kept for** showing **diagram-to-simulation only**.

## Read the diagram

The picture `lever-diagram.png` shows three levers: class 1 at the top, class 2 in the middle and class 3 at the bottom. This guide uses only the top one, class 1. Its fulcrum is the point the beam turns on.

Attach only `lever-diagram.png` in the project chat and send this message with it.

> Save the attached file in the project as lever-diagram.png, unchanged. Look at the top lever in lever-diagram.png. What does it show, what is missing from the drawing, and what would you have to assume to simulate it?

The drawing shows **EFFORT** pressing down on the left, the **FULCRUM** under the beam, and **LOAD** on the right with a **RESISTANCE** arrow pressing down. **RESISTANCE** and **LOAD** are the same force. The **MOTION** arrow points up to show how the load moves, not a third force. The drawing gives no forces, no distances, no units and no scale.

Result: The reply can be in the project chat itself or in a thread. If it is in a thread, the chat shows a card, and **Open its result** on that card opens the reply. The reply should explain that the top lever shows effort pressing down on the left, the fulcrum, and the load on the right pressing down, with **MOTION** showing how the load moves. It should list forces, weights, lengths and scale as missing, and note that simulating it assumes a stiff beam with no weight, no friction and forces straight down.
Picture: The reply in the project chat, with `lever-diagram.png` attached above it.

## Build the simulator

Because the drawing has no numbers, use the numbers we chose below. Force is measured in newtons (N). About 100 grams weighs 1 N, so 20 N is about 2 kg and 50 N is about 5 kg.

Send this message in the project chat to start the build.

> Use these numbers for the top lever: effort 20 N on the left starting 0.9 m from the fulcrum, and load 50 N on the right at 0.4 m from the fulcrum. Make the beam at least 1.5 m on the effort side and 0.6 m on the load side.
>
> Have the builder make lever-simulator.html and the checker work out its own answers and check the page's code. Have the builder fix problems in the page and the checker check again. Leave each agent's model and thinking as I set them. Once the checker is satisfied, give me the page to try. Do not say in this chat or in any thread which way the lever goes or where it balances until I try my guess on the page. Pass that request on to any thread you start.

The builder builds `lever-simulator.html` and fixes any problem the checker finds in the page. The checker works out the rule on its own before reading the page's code, runs the page's calculation code against those results, checks again after any fix, and never edits the page. Once the checker is satisfied, the project chat gives you the page. Neither agent opens the page in a browser. You try it yourself, using the short list they hand over.


Result: With our files, `lever-simulator.html` is one offline file of 285,352 bytes with the drawing inside it. Both the builder’s and the checker’s own answers agreed with the page’s calculation. Neither agent opened the page in a browser. The page asks for one of three guesses, which may be worded differently on your own page.
Picture: `lever-simulator.html` as it opens, showing a level beam and the three guesses **Effort side**, **Neither, it balances** and **Load side**.

## Guess, then move

The guess in the film is ours, typed as a demo step. Once the project chat gives you the page, and before you open `lever-simulator.html`, type your own guess in the project chat saying which way you think the lever will tip at 0.9 m, or whether you think it will stay balanced.

The project chat shows only the first line of an agent’s report, while the messages you send stay there. Open the **Threads** tab. **Threads** is the first tab in the panel on the right, and at **Full size** all the tabs show. Beside the chat it can be out of sight, and then the **Threads** button at the top of the project chat, with a speech bubble on it, opens the same list. If a thread is already open there, the **Back to Threads** arrow beside its name goes back to the list.

Cowork writes a job title for each thread instead of the agent’s name, so find a thread by the job its title names. A finished thread is usually under **Done**, a heading in the list that can be folded, so open **Done** if it is folded. If it is not there, look under **Needs you**. Open the thread with the builder’s report on the simulator to read its full latest report and short list of what to look at first.

The builder can have more than one report, and an earlier one can list problems that have since been fixed, so check further down in the same thread or look for a newer one. Leave `checked-cases.md` closed until after you have made your guess. A file showing up in **Files** does not mean it is ready. Wait until the project chat gives you the page. An open page does not update when it is rebuilt, so opening it early means going back to the file list and opening it again, which clears what you did on it.

A new file can be missing from **Files** until the browser page is reloaded, and reloading clears what is open in **Preview**, so once the project chat gives you the page, reload only if `lever-simulator.html` is not there yet and nothing unsaved is on the page. After a reload Cowork can open on **Workspace**, so choose your project again there. Then open `lever-simulator.html` in **Preview** and click **Full size**.

Enter your guess inside the page before looking at the answer, then check which way the lever goes. Drag the effort along the beam to see it move, then type the distance to land exactly on balance, because dragging may never land exactly on it when any real difference tips the lever. Look at both sums shown on the page. Write down the balance distance now, because the next step replaces these numbers and you will need it for your paper sums.

Stay on the page until you finish “Check the result yourself,” because opening another file, going back to the file list or choosing **Open** or **Decide** on a card in the project chat starts it fresh. Going to the **Threads** tab and back by the **Files** tab does not.

Result: With our numbers, our guess was “I think the effort side goes down, because it is much farther from the fulcrum.” After submitting, the page showed that the load side goes down, 18 N·m against 20 N·m. Dragging worked by mouse and by touch in our own browser check, and the lever balanced with the effort at 1 m, 20 N·m on each side.
Picture: The balanced lever in **Preview**, showing 20.00 N·m on each side.

## Test the model

Click **Back beside the conversation**. Your current work stays on the page while you switch views. After you send the message below, open the **Threads** tab, go back to the list and open the checker’s report with the three cases. If it continued in its earlier thread, that report is further down in it. If it is in neither place yet, look again later. The thread and the page cannot be on screen together, so write down the forces, the distances and both sums for the three cases to use on the page and on paper. Switching to the **Threads** tab and back by the **Files** tab keeps your page as it was. Send this message in the project chat to get the checker’s three worked cases from `checked-cases.md`.

> I have tried my guess on the page. Have the checker give its three cases in its report: one balanced, one nearly balanced, and one with a force on the fulcrum, with the exact values and both sums. Then ask for my approval of lever-simulator.html.

An approval for `lever-simulator.html` will come, so leave it alone wherever it shows, in an agent’s thread or in the project chat, until every check in “Check the result yourself” is done. Reading the thread is fine. If a small approval card shows in the project chat, do not press its **Open** or **Decide**, because both empty the page in **Preview**. Do not send another message in the project chat or in the thread that is asking while the approval is waiting, because that can remove it. If something looks wrong, wait and use **Send back** on the approval card when you answer it.

Click the **Files** tab to go back to the page, then click **Full size** again and set up each of the three cases in `lever-simulator.html` from what you wrote down, by dragging or typing the exact force and distance. Check that both sums and the words saying which side goes down match what the checker worked out on its own.

Result: The three checker cases gave these results, and the page showed the same for each: balanced (20 N at 1 m and 50 N at 0.4 m) gives 20 N·m each, so neither side goes down; nearly balanced (20 N at 0.999 m and 50 N at 0.4 m) gives 19.98 N·m against 20 N·m, so the load side goes down by 0.02 N·m; and the load on the fulcrum (20 N at 0.9 m and 50 N at 0 m) gives 18 N·m against 0 N·m, so the effort side goes down by 18 N·m. In our own browser check, nothing ran off the side at computer width or at phone width. That check used a browser set to phone width, not a real phone.
Picture: The nearly balanced case in `lever-simulator.html`, with 20 N at 0.999 m against 50 N at 0.4 m.

## Check the result yourself

The rule is simple: how hard each side turns the beam is its force times its distance from the fulcrum. The bigger side goes down. The balance point is where both sides are equal.

Multiply force by distance on each side on paper for the starting position, for the balance point you found, for one case just to either side of it, and for the checker's three cases. Compare your sums with `lever-simulator.html`.

Now you can open the answer key to check your own work against it.

[answer key]

- `lever-simulator.html` is one file under 1 MB, works with no internet connection, and keeps the textbook drawing inside it if shown.
- The page uses effort on the left and load on the right, asks for your guess before showing the answer, and states the assumptions plainly.
- Both sums show force times distance with at least two decimal places, and more when the two sums are close, so that rounding on the page never looks like a tie when there is a real difference. Balance is tested on the unrounded sums, distances can be set to 0.001 m, and a small real difference still tips the lever, with enough decimals shown for you to see it.
- Your own paper sums match the page and the checker's three cases: balanced, nearly balanced, and a force on the fulcrum.
- With our files, the sums are 18 N·m against 20 N·m at 0.9 m and 20 N·m against 20 N·m at 1 m, and the page, the checker and the answer key agree.

The numbers in this guide are ours, and the drawing is not to scale. A real beam has weight and friction, so a real lever would balance somewhere slightly different. This page covers only the class 1 lever. Results for other diagrams have not been tested.

At **Full size**, click **Back beside the conversation** to bring the project chat into view. Even if the **Threads** tab shows an orange dot, the approval usually sits right above the message box on a card with **Approve** and **Send back**. Read it first and check that it is about `lever-simulator.html`. Choose **Approve** if every check is right, or **Send back** if one fails and say what differed.

If that card is not there, open the **Threads** tab, and if a thread is already open, click the **Back to Threads** arrow beside its name to return to the list. Look under **Needs you** for a thread whose card has those two buttons. An entry named **Coordinator** means the approval waits in the project chat, and clicking it only leads back there. A card with only **Reply in words** and **Done** is not the approval and needs no answer.

After **Approve**, the chat shows “Approved” and no files change. After **Send back**, a box asks “What should it do instead? (optional)”, the agent makes the change, and once a new card comes, go back to the file list in **Files**, open `lever-simulator.html` again, and repeat the checks before choosing. Choose **Approve** once every check matches.

To try your own drawing, start a new project. Only a class 1 lever fits, with the fulcrum between an effort pressing down on the left and a load pressing down on the right. Each agent is saved for one project, so save both agents again and choose the new project under **Kept for**. For both, repeat all the settings you used in the first step, with only **Kept for** changed to the new project. Make sure you set **May** to **Read, change files and run commands**, because a new agent starts at **Only read the project** and can’t build or save anything.

Make any changes to the agents’ instructions while saving them, all before the first message. Attach your PNG with the first message to save it as `lever-diagram.png`. In the second message, replace “effort 20 N on the left starting 0.9 m from the fulcrum, and load 50 N on the right at 0.4 m from the fulcrum” and “at least 1.5 m on the effort side and 0.6 m on the load side” with the numbers for your own drawing.

If your drawing shows one lever, change `It shows three levers (class 1, class 2 and class 3). Build only the top one, class 1:` in the builder’s **Instructions**, “Look at the top lever in” in the first message, and “Use these numbers for the top lever” in the second. Our answer key fits only our numbers, so check yours against the page, the checker’s three cases and your sums on paper. The page may have the drawing inside it. A textbook drawing usually belongs to its publisher, so sharing the page can share the drawing too. Only our drawing and our numbers were tried, and no other diagram has been tested.

Picture: The starting setup worked out on paper beside `diagram-to-simulation-answer-key.csv`, showing 20 × 0.9 = 18 and 50 × 0.4 = 20.

## Sources

- Lever diagram | Pearson Scott Foresman, via Wikimedia Commons (class headings added by a Commons contributor) | https://commons.wikimedia.org/wiki/File:Lever_(PSF).png | Public domain
- The numbers, the answer key and the two agents' instructions | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
