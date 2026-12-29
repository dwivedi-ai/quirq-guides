---
number: S08
topic: Code
title: Notebook to web app
card: Run a sales notebook, turn its formula into an offline demand calculator, and check the numbers yourself.
row: Turn a sales notebook into a demand calculator and check the math.
promise 1: Run a Python notebook on iced coffee sales and turn its formula into a working page with sliders.
promise 2: You keep an offline calculator and a script to check its answers against a fresh run of the notebook.
search: notebook jupyter python pandas numpy matplotlib demand calculator sales price temperature sliders least squares builder checker
simulated: The chat in the film is an example we wrote, while the app and its results are real. Your own agents will word things differently.
made up: The iced coffee café and its 63 days of sales are invented.
example: /examples/notebook-to-web-app/
answer key: notebook-to-web-app-answer-key.csv
agents: builder.txt, checker.txt
status: ready
published: 2026-12-29
card picture: A notebook beside the calculator made from it. At 130 rupees and 22 °C it expects 86.0 cups of iced coffee.
---

## Save the two agents

You’ll run a sales notebook, turn its formula into an offline demand calculator page, and keep a short script to check the notebook’s answers yourself. First create a project in Cowork and name it, for example **Notebook to web app**. The agent form can only list a project that already exists. Unzip `notebook-to-web-app-starter.zip`.

In **Automations → Agents**, choose **Create agent** for each of the two agents: builder and checker. Their files are `agents/builder.txt` and `agents/checker.txt` in `notebook-to-web-app-starter.zip`. Copy **Name**, **What it’s for** and **Instructions** from each file into the matching fields. If a field goes empty while you fill in the form, paste it again before you save.

[agents]

For each agent, set **Thinking** to **high**. If the form has no **Thinking**, reload the browser page and open the form again. Change **May** from **Only read the project** to **Read, change files and run commands**, and change **Kept for** from **Every project** to the project by its name. Leave **Runs on** and **Model** at **Default**, then save.

Leave `notebook-to-web-app-answer-key.csv` outside your Cowork project. It never has to go into the project, because you open it outside Cowork in “Check the result yourself” after running `notebook-answer.py` for your own new pair. Do not attach it in the chat, even without sending it, because Cowork stores an attached file in the project straight away.

Result: You should now see both builder and checker saved under **Automations → Agents**, each with **Thinking** set to **high**, **May** set to **Read, change files and run commands**, **Kept for** set to your project’s name, and **Runs on** and **Model** left at **Default**.
Picture: The checker’s agent form filled in, showing Thinking **high**, May **Read, change files and run commands**, and Kept for **notebook-to-web-app only**.

## Run the notebook

Drag `cafe_demand.ipynb` and `cafe_sales.csv` into the project chat, because the attach button’s file window may not offer .ipynb files, and send this message with them.

> Save both attached files in the project under their own names, without changing them. Have the builder run cafe_demand.ipynb from top to bottom on cafe_sales.csv in a fresh session, install what it needs in .venv, save its answers for the notebook's three cases in notebook-answers.md, and show those three answers in its report. Leave each agent's model and thinking as I set them.

The builder sets up `.venv` with the Python libraries the notebook needs, runs all six code cells from top to bottom, and saves `notebook-answers.md`. Expect a wait while it installs the libraries in `.venv`. The project chat shows only the first line of an agent’s report, while the full report with any figures, count, list, or answer is in that agent’s own thread, so open the **Threads** tab. **Threads** is the first tab in the panel on the right, and at **Full size** all the tabs show. Beside the chat it can be out of sight, and then the **Threads** button at the top of the project chat, with a speech bubble on it, opens the same list.

If a thread is already open there, the **Back to Threads** arrow beside its name goes back to the list. Cowork writes a job title for each thread instead of the agent’s name, so find a thread by the job its title names. A finished thread is usually under **Done**, a heading in the list that can be folded, so open **Done** if it is folded. If it is not there, look under **Needs you**. Click the thread with the builder’s report to read the three answers, or find them in `notebook-answers.md` in **Files**.

Messages you send stay in the project chat, while question cards and approval cards can also show in the agent’s own thread. A new file can be missing from **Files** until you reload the browser page, which clears what is open in **Preview** and can open on **Workspace**, so reload only if `notebook-answers.md` is not there after the builder finishes and nothing unsaved is on the page, then choose your project again if needed. **Files** shows a notebook as raw text, so the builder can also save a readable copy as a page if you want to look through the cells.

Result: With our files, the builder created `.venv` with `pandas` 3.1.2, `numpy` 2.6.0, `matplotlib` 3.11.2, `nbconvert` 7.18.0, and `ipykernel` 7.4.0, and ran all six code cells from top to bottom in a fresh session without errors. It saved `notebook-answers.md` with rounded answers of 86.0 cups at 130 rupees and 22 °C, 100.8 cups at 150 rupees and 30 °C, and 105.6 cups at 175 rupees and 36 °C.
Picture: Builder’s report in its thread showing the notebook’s three answers: 86.0, 100.8 and 105.6 cups.

## Build the calculator

Send this second message in the project chat.

> Have the builder make demand-calculator.html with two sliders for price and temperature, the limits of the data marked on each slider, and one answer in cups, along with notebook-answer.py for checking single pairs.
>
> Before anything is compared, agree on 0.000001 cups on the unrounded answers as the allowed gap. Start the checker only after the builder has finished, because both use the same .venv. Have the checker compare the page's own sum with a fresh run of the notebook across many pairs of price and temperature, check notebook-answer.py, and report how many pairs it compared and the largest gap. Then ask for my approval.

An approval for `demand-calculator.html` will come, so leave it alone wherever it shows, in an agent’s thread or in the project chat, until every check in “Check the result yourself” is done. Reading the thread is fine. If a small approval card shows in the project chat, do not press its **Open** or **Decide**, because both empty the page in **Preview**. Do not send another message in the project chat or in the thread that is asking while the approval is waiting, because that can remove it. If something looks wrong, wait and use **Send back** on the approval card when you answer it.

The builder builds `demand-calculator.html` and `notebook-answer.py` and fixes any problem the checker reports. **Preview** cannot run Python, so the formula is written again in the page’s own language, and the copy has to be compared with the notebook. Neither agent opens the page in a browser. Instead, the checker compares the page’s calculation against a fresh run of the notebook, checks that `notebook-answer.py` holds no fitted numbers of its own, and reads the HTML code. The agents end by handing over a short list of what you should look at in **Preview**. Each agent’s thread shows the model it is using.

Result: With our files, `demand-calculator.html` is 7,164 bytes and sets slider limits of 120 to 180 rupees and 18 to 38 °C. Across all 1,281 pairs the sliders can reach, `expectedCups` matched a fresh run of the notebook with a largest gap of 0 cups. `notebook-answer.py` holds no fitted numbers of its own and matched the fresh run.
Picture: Checker’s report in its thread showing 1,281 pairs compared and a largest gap of 0 cups.

## Try the calculator

Wait until the checker has finished and any fixes are made before opening `demand-calculator.html` or reloading for a missing file. Seeing the file in **Files** is not enough, and an open page does not update when it is rebuilt. Open the **Threads** tab, go back to the list, and find the checker’s latest report, which may be further down in the same thread or in a new one. An earlier report can list problems that have since been fixed, so make sure the latest one confirms that all checks passed and read its short try list first. If `demand-calculator.html` is not in **Files** yet after that, reload the browser page before opening it or touching any slider. Then open `demand-calculator.html` in **Preview** and click **Full size**.

Follow that list in order. First set the notebook’s three cases on the sliders: 130 rupees at 22 °C, 150 rupees at 30 °C, and 175 rupees at 36 °C. Because the page shows one answer at a time and **Full size** hides the chat, write down each answer before moving a slider to the next case. Leave the one new pair on the list for the last step. Then move both sliders to both ends of their range to check that the limits of the data are marked and nothing overlaps or cuts off. With our files, the sliders run from 120 to 180 rupees and from 18 to 38 °C. The page displays 86.0, 100.8, and 105.6 cups for those three cases.

Open the **Threads** tab, go back to the list, and open the builder’s report with the notebook’s three answers from its first job to compare them with the three answers you wrote down, instead of opening `notebook-answers.md` in **Files**. If the builder stayed in the same thread for the second job, that first report is further up. You do not need **Back beside the conversation** because the **Threads** tab shows at **Full size** too, and clicking the **Files** tab brings the page back with your slider choices still in it. Choosing **Open** or **Decide** on a card in the project chat puts the sliders back where they started, like opening another file or going back to the file list. There is nothing to save from `demand-calculator.html`.

Result: With our files, all three displayed answers match `notebook-answers.md` when rounded. At both ends of each slider, the number shown matches the limit marked there, and nothing overlaps or is cut off.
Picture: `demand-calculator.html` open in **Preview** at **Full size** showing 130 rupees, 22 °C, and 86.0 cups.

## Check the result yourself

Pick one new pair of whole rupees and whole degrees inside the slider limits, because the answer key covers only whole numbers inside the data’s limits, and set it on the sliders in **Preview**. Click **Back beside the conversation** if you are still in **Full size**, then open a **Shell** with **+**, which keeps your slider choices in **Preview**. Run `.venv/bin/python notebook-answer.py 140 25` in the **Shell**, replacing `140` and `25` with your chosen pair. It can take up to a minute, because it runs the notebook afresh. The page shows its answer rounded to one decimal place, while the script and the answer key give it unrounded, so round before comparing. For example, with our files, 165 rupees and 21 °C gives 60.5 on the page and 60.5018908959795 from `notebook-answer.py`, which rounds to 60.5.

Next, open the answer key outside Cowork and look up the same price and temperature pair. Round its number to one decimal place before comparing with the page. The last digits can differ between programs, so do not expect every digit to match.

[answer key]

- `demand-calculator.html` is one file under 1 MB and works with no internet connection.
- Both sliders mark and stay within the price and temperature limits from `cafe_sales.csv`.
- `notebook-answer.py` runs `cafe_demand.ipynb` afresh and holds no fitted numbers of its own.
- With our files, the page and the notebook give the same answer across all 1,281 pairs, and 165 rupees at 21 °C gives 60.5 on the page, in `notebook-answer.py`, and in the answer key once rounded.

A match shows that the page copies the notebook. It does not show that the formula is right, or that the café will sell that many cups. The estimate only covers prices and temperatures inside the sales data, and uses a straight line formula with two inputs that leaves out weekends, holidays and everything else.

At **Full size**, click **Back beside the conversation** to bring the project chat into view. Even if the **Threads** tab shows an orange dot, the approval usually sits right above the message box on a card with **Approve** and **Send back**. Read it first and check that it is about `demand-calculator.html`. Choose **Approve** if every check is right, or **Send back** if one fails and say what differed.

If that card is not there, open the **Threads** tab, and if a thread is already open, click the **Back to Threads** arrow beside its name to return to the list. Look under **Needs you** for a thread whose card has those two buttons. An entry named **Coordinator** means the approval waits in the project chat, and clicking it only leads back there. A card with only **Reply in words** and **Done** is not the approval and needs no answer.

After **Approve**, the chat shows “Approved” and no files change. After **Send back**, a box asks “What should it do instead? (optional)”, the agent makes the change, and once a new card comes, go back to the file list in **Files**, open `demand-calculator.html` again, and repeat the checks before choosing.

After **Send back**, also run the `notebook-answer.py` check again, because that file may have changed too.

To try this with your own sales, start a new project first, because `cafe_sales.csv` and `demand-calculator.html` keep their names and would overwrite your first result. Each agent is saved for one project, so save both agents again and choose the new project under **Kept for**, updating their instructions at the same time before the first message. For both, repeat all the settings you used in the first step, with only **Kept for** changed to the new project.

Make sure you set **May** to **Read, change files and run commands**, because a new agent starts at **Only read the project** and can’t build or save anything. Replace 130 and 22, 150 and 30, and 175 and 36 with three pairs inside your data’s price and temperature limits, since the sliders stop there. Make that change in the builder’s instructions, the checker’s instructions, and the last code cell of `cafe_demand.ipynb`.

In both agents’ instructions, also change `.venv/bin/python notebook-answer.py 140 25` to a pair inside your own limits. Edit `cafe_demand.ipynb` before you attach it, because the first message saves it unchanged, and attach it alongside a `cafe_sales.csv` with `price_rupees`, `temperature_c`, and `cups_sold` where both price and temperature vary. Both messages stay the same, and a different notebook will not fit without rewriting the instructions. Our answer key covers only the sample café, so check your page against `notebook-answer.py` instead. Only our own sample files were tested.

Picture: `demand-calculator.html` open in **Preview** at **Full size** showing 165 rupees, 21 °C, and 60.5 cups.

## Sources

- The notebook, the sales file, the answer key and the two agents' instructions | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
