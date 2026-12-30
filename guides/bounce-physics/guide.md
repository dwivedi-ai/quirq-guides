---
number: S06
topic: Data
title: Bounce physics from a video
card: Measure vertical energy lost in one bounce in two ways from still pictures, with ranges and no ruler.
row: Compare two bounce energy loss estimates from still pictures.
promise 1: Mark the ball’s top edge on still frames to estimate energy lost by height and by flight time.
promise 2: Add uncertainties for each mark, compare both ranges before rounding, and check your figures by hand.
search: bounce physics energy loss height flight time still frames contact sheet uncertainty sensitivity range builder checker
simulated: The chat in the film is an example we wrote, while the app and its results are real. Your own agents will word things differently.
made up: Nothing in the pictures is invented. They are stills from a Mixkit stock clip, and the scales and labels on them were made for this guide.
limit: We extracted still pictures from one stock clip outside project chat because it refuses video, so the page works only with prepared pictures and cannot show drop height, absolute energy, or another surface.
example: /examples/bounce-physics/
answer key: bounce-physics-answer-key.csv
agents: builder.txt, checker.txt
status: ready
published: 2026-12-30
card picture: A drawn tennis ball in a frame with a height scale, a dashed line on its top edge, beside two bounces with their height and time to measure.
---

## Save the two agents

You’ll make a reusable analyzer page, `bounce-analyzer.html`, that lets you mark the uppermost edge of a bouncing ball on still pictures and compares two estimates of the vertical energy lost in one bounce, with no ruler needed. First create a project in Cowork and name it, for example **Bounce physics**. The agent form can only list a project that already exists. Unzip `bounce-physics-starter.zip`.

In **Automations → Agents**, choose **Create agent** for each of the two agents: builder and checker. Their files are `agents/builder.txt` and `agents/checker.txt` in `bounce-physics-starter.zip`. Copy **Name**, **What it’s for** and **Instructions** from each file into the matching fields. If a field goes empty while you fill in the form, paste it again before you save.

[agents]

For each agent, set **Thinking** to **high**. If the form has no **Thinking**, reload the browser page and open the form again. Change **May** from **Only read the project** to **Read, change files and run commands**, and change **Kept for** from **Every project** to the project by its name. Leave **Runs on** and **Model** at **Default**, then save.

Leave `bounce-physics-answer-key.csv` outside your Cowork project and open it only in “Check the result yourself”, after you finish your measurements. Do not attach it, even without sending it, because Cowork stores an attached file in the project straight away.

Result: You should now see builder and checker saved under **Automations → Agents**, each with **Thinking** set to **high**, **May** set to **Read, change files and run commands**, **Kept for** set to your project’s name, and **Runs on** and **Model** left at **Default**.
Picture: The builder’s agent form filled in, with **Thinking** set to **high**, **May** set to **Read, change files and run commands**, and **Kept for** set to **bounce-physics only**.

## Make the analyzer

Attach `bounce-a.jpg`, `bounce-b.jpg`, `bounce-c.jpg`, `bounce-d.jpg` and `bounce-e.jpg` in the project chat and send this message with them.

> Save all attached files in the project under their own names, without changing them. Leave each agent's model and thinking as I set them.
>
> Have the builder make bounce-analyzer.html, a page where I mark the ball myself and which compares two estimates of the energy lost in one bounce. Do not start the checker until the builder has finished, then have the checker check it, and have the builder fix what the checker finds. Do not ask for approval yet. Once the checker is satisfied, let me try the page.
>
> Nobody, in the chat or in any thread, may mark the ball, pick a frame, or give me a figure, because I want to measure it myself. Pass this rule on to any thread that is started.

Each attached JPEG is a 3 by 3 sheet of still pictures taken beforehand from a stock clip, read left to right and then down. Each tile prints a frame index starting from zero and a vertical scale in original image pixels. A frame index is a frame coordinate, not elapsed seconds, and frames across different sheets are not consecutive (`bounce-a.jpg` holds frames 0 to 8, `bounce-b.jpg` holds 69 to 77, `bounce-c.jpg` holds 137 to 145, `bounce-d.jpg` holds 181 to 189, and `bounce-e.jpg` holds 222 to 230).

The builder embeds all five sheets unchanged into `bounce-analyzer.html`, keeps the calculation and sheet geometry code separate from the page’s buttons and boxes, runs that separated code in Node on synthetic marks, and fixes any problems the checker finds. The checker inspects the code, image geometry and separated calculation logic with its own invented marks and never edits the page. Neither agent analyzes the ball in the sheets, chooses frames, gives figures or opens the page in a browser. You try the page yourself, using the short list the agents hand over.

The project chat shows only the first line of an agent’s report, while the full report sits in that agent’s own thread. Open the **Threads** tab first. **Threads** is the first tab in the panel on the right, and at **Full size** all the tabs show. Beside the chat it can be out of sight, and then the **Threads** button at the top of the project chat, with a speech bubble on it, opens the same list. If a thread is already open there, the **Back to Threads** arrow beside its name goes back to the list.

Cowork writes a job title for each thread instead of the agent’s name, so find a thread by the job its title names. A finished thread is usually under **Done**, a heading in the list that can be folded, so open **Done** if it is folded. If it is not there, look under **Needs you**. Wait until the project chat gives you the page, once the checker has finished and any fixes have been made and checked again. Seeing `bounce-analyzer.html` in **Files** before then is not a sign that it is ready, because an open page does not update when rebuilt and going back to the file list to reopen it clears what you did on it.

Click the thread for checking the page and read the short list at the end of the checker’s latest report (looking further down in the same thread or in a new thread if there is more than one report) before opening the page. Once the chat gives you the page, if `bounce-analyzer.html` is not in **Files**, reload the browser page before marking anything. A new file can stay hidden until you reload, reloading clears whatever is open in **Preview**, and after a reload Cowork can open on **Workspace** where you choose your project again. Open `bounce-analyzer.html` from **Files** in **Preview** and click **Full size**.

Result: With our files, `bounce-analyzer.html` is one offline file of 736,793 bytes with all five sheets inside it unchanged. The code was checked on 49 invented cases and the positions of all 45 pictures were right, without opening a browser. Start with the short list: choosing a sheet, the frame controls, **Height**, **Flight time** and the record.
Picture: `bounce-analyzer.html` as it opens at **Full size**, with the five sheets to choose from and nothing marked yet.

## Mark the two peaks

Go through the checker’s short list first. Your marks stay while you visit the **Threads** tab and return through **Files**, while going back to the file list, opening another file or reloading the browser clears the page.

Under **Height**, first choose **P First peak** or **Q Next peak**. Then use the **Sheet** letters, frame numbers and the two arrows beside them to inspect candidate frames on `bounce-b.jpg` and `bounce-d.jpg` in the magnified picture. Because `y` increases downwards, the ball’s highest position has the smallest `y`. Click the uppermost point of the full ball, ignoring seam, shadow and stray grass fibers, which sets **Frame** and **Top y** for the chosen mark.

You can nudge in single source pixels with **−1 px** and **+1 px**, or type numbers directly into **Frame**, **Top y** and **± px**. Your own page may use other button names, and the page’s own text tells you what each one does. For example, instead of choosing **P First peak** first, you might click the ball and then press **Use mark for P**, or see **−** and **+** beside **Fine adjustment** instead of **−1 px** and **+1 px**, among other names. Avoid squashed frames for peak height, or include their ambiguity in your uncertainty.

On `bounce-c.jpg`, mark the same uppermost edge at first visible contact before the ball flattens (**R First touch**). Because grass can hide first contact, bracket it using the last frame with a clear gap and the first frame with clear contact or deformation. Set an uncertainty for each `y` mark in **± px** based on plausible neighboring frames, edge blur and apparent ball size. Include at least one frame of local movement on either side at contact, and check `bounce-a.jpg` and `bounce-e.jpg` for level drift so your reference interval covers plausible levels across all contacts. If no defensible bracket exists, note that instead of forcing a match. Keep your frames and marks to yourself and never send them to the chat or an agent.

Result: Choose your own frames and place your marks first. In our reading, where each mark is a `y` position in pixels counted down from the top of the original picture, P at frame 73 is 44 ± 8, Q at frame 185 is 658 ± 9, and R at frame 140 is 1044 ± 100, where first touch is hard to see through the grass so its range is wide. By height, our reading is 61.4% (54.7–69.5%).
Picture: `bounce-analyzer.html` at **Full size** in **Preview**, showing sheet C at frame 140 with the first touch marked and the **Height** line under **Energy lost**.

## Time the flights

On `bounce-a.jpg`, `bounce-c.jpg` and `bounce-e.jpg`, choose the frame where the same top edge is lowest, meaning the largest `y`, using **a First low**, **b Middle low** and **c Last low** under **Flight time**, with **Use frame** or **Frame or ties**, and **Add tie** for a tied frame. This clock mark can be later than first touch. If frames tie for lowest, select the tied frames or take the middle frame, rounding down, and set frame uncertainty in **± frames** to allow for adjacent frames.

The page calculates both energy loss estimates, their minimum and maximum sensitivity bounds, and whether the two ranges overlap before rounding (the two lines under **Energy lost** and the sentence below them that says whether the ranges overlap). If you want to check how sensitive the height estimate is to a peak choice, record both estimates and intervals first before re-marking a peak.

Press **Copy** to copy your original marks, uncertainties and results from the text box under **Measurement record & copy**, and paste them into personal notes outside Cowork. If **Copy** fails inside **Preview**, the text stays selected and the page tells you to press Ctrl+C or Cmd+C. Do not paste your marks or results into the project chat or send them to any agent. Your marks stay when you switch between **Full size** and **Back beside the conversation**, while opening another file, going back to the file list, reloading, or choosing **Open** or **Decide** on a card clears the page, so copy your notes before leaving it.

Result: Choose your own landing frames first and copy your notes outside Cowork. In our reading, the landing frames are 5 ± 3, 142 ± 5 and 228 ± 6, giving 60.6% (43.5–73.2%) by flight time, and the two ranges overlap. Overlapping ranges do not prove either estimate is right, because both come from the same clip and the same marks.
Picture: `bounce-analyzer.html` at **Full size** in **Preview**, showing the three landing frames filled in, both estimates and “The sensitivity ranges overlap.”

## Check the result yourself

From your copied notes outside Cowork, check both formulas by hand before comparing with the answer key.

- **Height method:** Because `y` increases downwards, subtract the first peak top `P` from the middle contact top `R` to get the first height (`R − P`), and subtract the second peak top `Q` from `R` to get the second height (`R − Q`). Divide the second height by the first height, subtract that ratio from `1`, and multiply by `100` (`100 × (1 − (R − Q)/(R − P))`). Using a single vertical scale assumes a similar apparent ball diameter, and any shared top-edge offset cancels in the differences.
- **Flight-time method:** With lowest-position frame indices `a`, `b` and `c`, subtract `a` from `b` for the first flight (`b − a`) and subtract `b` from `c` for the second flight (`c − b`). Count frame differences, never both endpoints. Divide the second duration by the first duration, square that ratio, subtract from `1`, and multiply by `100` (`100 × (1 − ((c − b)/(b − a))²)`). Under equal departure and landing levels, constant gravity, negligible contact duration and steady playback, vertical height is proportional to flight time squared, and the time scale cancels so frame counts need no conversion to seconds. Air resistance, camera angle or nonuniform speed could cause differences, though none is established here.
- **Sensitivity ranges and overlap:** Each method has three uncertain inputs (`R`, `P`, `Q` for height; `a`, `b`, `c` for flight time). Work through all eight combinations of low and high endpoints while sharing `R` across both heights (or sharing `b` across both flights) to find the minimum and maximum of each range. Test overlap between the two ranges before rounding, including bounds that touch. Do not clamp a negative loss or move marks to force agreement.

Compare your hand-calculated height ratio, squared flight ratio, sensitivity bounds and overlap decision with what `bounce-analyzer.html` displayed.

[answer key]

Open `bounce-physics-answer-key.csv` outside Cowork, alongside your project. Individual marks can vary, so compare your raw marks, uncertainties and sensitivity intervals before rounding against the key.

Click **Back beside the conversation** so you can message the chat, and send this message.

> Have the checker look at the code of the saved bounce-analyzer.html one last time. If anything is left, have the builder fix it and have the checker look again, and then ask for my approval of bounce-analyzer.html. Again, nobody in the chat or in any thread may give frames, marks, or figures.

Wait until the checker finishes its final code check in **Threads** (and if the builder makes any change, reopen `bounce-analyzer.html` from **Files** once the checker checks it again and enter your saved marks again, because opening it again empties the page). With our files, a small fix lets the page also accept very small decimals as an uncertainty, leaving `bounce-analyzer.html` at 736,805 bytes with 50 invented cases checked and nothing left to fix. The final short list covers choosing a sheet, the marking view, the fine adjustment, opening the record and **Copy**.

- `bounce-analyzer.html` is one file under 1 MB that loads nothing from outside, with the five sheets inside it.
- Clicking the magnified picture sets the frame and height, the picture shows no printed margin, the fine adjustment buttons (**−1 px** and **+1 px** on our page) move the mark by one source pixel, and nothing is filled in before you mark it.
- Your own hand sums for height and flight time match what the page shows for your own marks. In our reading, our own marks give 1 − 386/1000 and 1 − (86/137)², or 61.4% (54.7–69.5%) by height and 60.6% (43.5–73.2%) by flight time.
- Your marks may differ from `bounce-physics-answer-key.csv`, so compare your sensitivity ranges and the overlap with it.
- The checker’s last report has nothing left to fix in the code.

Do not send another message in the project chat or in any thread while the approval is waiting, because that can remove it.

At **Full size**, click **Back beside the conversation** to bring the project chat into view. Even if the **Threads** tab shows an orange dot, the approval usually sits right above the message box on a card with **Approve** and **Send back**. Read it first and check that it is about `bounce-analyzer.html`. Choose **Approve** if every check is right, or **Send back** if one fails and say what differed.

If that card is not there, open the **Threads** tab, and if a thread is already open, click the **Back to Threads** arrow beside its name to return to the list. Look under **Needs you** for a thread whose card has those two buttons. An entry named **Coordinator** means the approval waits in the project chat, and clicking it only leads back there. A card with only **Reply in words** and **Done** is not the approval and needs no answer.

After **Approve**, the chat shows “Approved” and no files change. After **Send back**, a box asks “What should it do instead? (optional)”, the agent makes the change, and once a new card comes, go back to the file list in **Files**, open `bounce-analyzer.html` again, and repeat the checks before choosing.

You can use this same setup with your own files. Start a new project so you do not overwrite the first result or the five sample sheets. Prepare matching labeled stills of one ball from a stationary, level view from the side showing two full arcs, with known frame numbering, constant playback and a common vertical scale. Because each agent is saved for one project under **Kept for**, save both `builder` and `checker` again for the new project before sending the first message, and update the file names, frame spans and sheet geometry in both agents’ instructions while saving them.

For both, repeat all the settings you used in the first step, with only **Kept for** changed to the new project. Make sure you set **May** to **Read, change files and run commands**, because a new agent starts at **Only read the project** and can’t build or save anything. Update the first message if your sheet names or count differ, attach your own stills to that first message, and verify the arithmetic directly against your stills because `bounce-physics-answer-key.csv` fits only our sample files. Only our five sample sheets from one clip were tested.

Picture: `bounce-analyzer.html` in **Preview**, showing **Measurement record & copy** open with “Copied.” showing.

## Sources

- Tennis Ball Bouncing in Slow Motion, 101289 | Mixkit | https://mixkit.co/free-stock-video/tennis-ball-bouncing-in-slow-motion-101289/ | Mixkit Stock Video Free License. Selected and scaled frames in Quirq’s measurement sheets. The license terms are at https://mixkit.co/license/modal/videoFree/, and the stock material keeps its own terms.
- The scales, annotations, answer key and agents’ instructions | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
