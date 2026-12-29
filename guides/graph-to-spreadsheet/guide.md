---
number: S01
topic: Data
title: Graph to spreadsheet
card: Get the numbers out of a graph picture with a tool you can reuse, then check how close they are to NASA's data.
row: Pull numbers from a graph picture, reuse the tool and check its accuracy.
promise 1: Get the numbers out of a graph you only have as a picture, then check them against the real data.
promise 2: You keep a small offline tool that works on other numeric graphs with marks of one color.
search: chart graph spreadsheet CSV digitizer extract NASA temperature difference anomaly GISTEMP builder checker comparison error
simulated: The chat in the film is an example we wrote, while the app and its results are real. Your own agents will word things differently.
example: /examples/graph-to-spreadsheet/
answer key: graph-to-spreadsheet-answer-key.csv
agents: builder.txt, checker.txt
status: ready
published: 2026-12-29
card picture: NASA’s graph of global mean temperature beside a spreadsheet of its yearly values.
---

## Save the two agents

You’ll make a page that reads graphs, save the readings from NASA’s graph as `readings.csv`, and check them against NASA’s own numbers. First create a project in Cowork and name it, for example **Graph to spreadsheet**. The agent form can only list a project that already exists. Unzip `graph-to-spreadsheet-starter.zip`.

In **Automations → Agents**, choose **Create agent** for each of the two agents: builder and checker. Their files are `agents/builder.txt` and `agents/checker.txt` in `graph-to-spreadsheet-starter.zip`. Copy **Name**, **What it’s for** and **Instructions** from each file into the matching fields. If a field goes empty while you fill in the form, paste it again before you save.

[agents]

For each agent, set **Thinking** to **high**. If the form has no **Thinking**, reload the browser page and open the form again. Change **May** from **Only read the project** to **Read, change files and run commands**, and change **Kept for** from **Every project** to the project by its name. Leave **Runs on** and **Model** at **Default**, then save.

Leave `graph-to-spreadsheet-answer-key.csv` outside your Cowork project and unopened until `readings.csv` is saved. You can correct points by hand before saving, and seeing the numbers first could push you toward them. Do not attach it earlier, even without sending it, because Cowork stores an attached file in the project straight away.

Result: Both builder and checker should now appear under **Automations → Agents**. For each one, **Thinking** is **high**, **May** is **Read, change files and run commands**, **Runs on** and **Model** stay at **Default**, and **Kept for** shows your project’s folder name followed by “only”, such as `graph-to-spreadsheet only`.
Picture: The builder’s agent form filled in, showing **Thinking** at **high**, **May** at “Read, change files and run commands”, and **Kept for** at **graph-to-spreadsheet only**.

## Ask for the chart reader

Attach only `nasa-temperature-graph.png` in the project chat and send this message with it.

> Save nasa-temperature-graph.png in the project under that name, unchanged. Have the builder make an interactive chart digitizer with CSV export, chart-reader.html, then the checker check the page's readings and code, and the builder fix issues before I get the page. Leave each agent's model and thinking as I set them.
>
> Read only the 146 black squares, one per year from 1880 to 2025. Leave out the red smoothed line, gray band and legend square. Take every value from the picture, not from memory.
>
> I'll read the graph in the page and make readings.csv myself. Nobody else makes it. Until I send NASA's numbers, nobody looks them up or compares with them.

The builder builds `chart-reader.html` and runs the page’s reading calculation on the picture. Once the builder finishes, the checker works out some values from the picture in its own way, compares the page with those and never edits the page. Neither agent makes `readings.csv` or uses NASA’s published numbers at this point, because you make that file in the next step and send the numbers after that. The builder fixes what the checker reports, and then Cowork gives you the page in the project chat.

The checker may not look at the fixes again, but you compare every reading with NASA’s numbers later in this guide. Neither agent opens the page. You try it using the short list in the project chat’s message or at the end of the checker’s own thread. This first message can take hours on a slow or busy computer, because both agents test the page on the picture, and you don’t need to stay with it.

Result: With our files, `chart-reader.html` is one file of 66,043 bytes (about 66 KB) that loads nothing from outside. The builder’s calculation found 146 marks from 1880 to 2025, none unreadable, with 75 flagged as partly covered or unclear. Our own check found 146 marks, with one vertical pixel worth 0.0042 °C, and nothing to fix. The page’s readings agreed with a separate reading of the picture to within 0.0024 °C.
Picture: `chart-reader.html` as it opens, before a graph is chosen, showing **Open a graph picture**.

## Read NASA's graph

All of this step happens inside Cowork. The project chat shows only the first line of an agent’s report, so open the **Threads** tab. **Threads** is the first tab in the panel on the right, and at **Full size** all the tabs show. Beside the chat it can be out of sight, and then the **Threads** button at the top of the project chat, with a speech bubble on it, opens the same list. If a thread is already open there, the **Back to Threads** arrow beside its name goes back to the list.

Cowork writes a job title for each thread instead of the agent’s name, so find a thread by the job its title names. A finished thread is usually under **Done**, a heading in the list that can be folded, so open **Done** if it is folded. If it is not there, look under **Needs you**.

Open the thread that holds the checker’s latest report about `chart-reader.html`, including the short list at the end. You can tell it from the builder’s report because the checker’s lists the marks it found, what one pixel is worth on the vertical axis, and every problem it found, while the builder’s says what it made or changed and gives the file’s size. Make sure it is the latest report, because an earlier one may list problems that have been fixed since. It can be further down in the same thread or in a new one.

If it lists a problem for the builder to fix, wait until the project chat says that `chart-reader.html` is ready for you. Open the page only then, reloading the browser first if the file is not in **Files**, because an open page does not update when it is rebuilt and opening it again clears your marks. Items to look at in **Preview**, and limits the report says will stay, are not problems to fix.

Going to **Threads** does not empty the page, and the **Files** tab brings the page back. If `chart-reader.html` is not listed in **Files** yet, it is safe to reload the browser now, before you open a graph in the page. After a reload, Cowork can open on **Workspace**, and then you choose your project again.

Next, open `chart-reader.html` in **Preview** and click **Full size**. Open `nasa-temperature-graph.png` inside the page and go through the list. The page itself does not send any picture anywhere.

On our page, each click and typed value moves you on to the next part by itself, and the only button to press is **Find the marks** once the spacing and both names are typed. Your own page may differ and include its own buttons, so press them as they come. Mark two known values on the horizontal axis and two on the vertical axis. When you type the two known values for an axis, include the minus sign for any value below zero, because the page may not notice if it is missing.

Click one black square that the red line and neighboring squares do not cover or touch, to show the page which marks to read. The thin black line that joins the squares does not count, and the page says so. On NASA’s graph, 1904 works well: it is the lowest square in the first deep dip to the right of the 1900 label. A partly covered square can give wrong years or values.

Type `1` for the spacing between marks, and type `year` and `value` as the two axis names. If the page warns about the example square, the axis values or the spacing, fix that before going on. Check the points drawn over the graph and correct any that look off.

Press the page’s **Copy** button. If **Copy** fails inside **Preview**, the text stays selected and the page tells you to press Ctrl+C or Cmd+C. The page’s download button works only when you open `chart-reader.html` in a browser, not inside **Preview**.

Do not open another file, go back to the file list, close the panel, go to **Workspace** and back, reload the browser, or press **Open** or **Decide** on a card in the project chat until Cowork says `readings.csv` is saved, because any of those empties the page. Click **Back beside the conversation**, which keeps your work, and paste the text into the project chat. With 147 lines including the heading, Cowork turns the paste into an attached file called **Pasted text**. Send this message with it.

> Save the attached text as readings.csv without changing anything.

Wait until Cowork says `readings.csv` is saved, then open it in **Files**. If it is not listed yet, it is safe to reload the browser now. **Files** shows a CSV as plain text with commas rather than a table. Open the **More** menu there and choose **Download** to keep a local copy.

If an approval card appears during this step, do not answer it yet, because the comparison has not been done. Do not press **Approve** or **Send back** on the full card, and do not press **Open** or **Decide** on the small one, because either of those two empties the page while your marks are only there. Your next messages can remove an early card, and that does no harm because the last message asks for the approval.

Result: With our files, `readings.csv` is saved unchanged with the heading and 146 rows. Confidence counts are 71 high, 63 medium and 12 low, with notes such as “partly covered by another line or shape” and “overlaps the mark next to it”. All 146 points were inspected against their squares and none needed moving.
Picture: `chart-reader.html` with `nasa-temperature-graph.png` loaded and all 146 points drawn over the black squares.

## Compare with NASA's CSV

[answer key]

Attach only `graph-to-spreadsheet-answer-key.csv` in the project chat and send this message with it.

> Save graph-to-spreadsheet-answer-key.csv in the project under that name, unchanged, first. Then ask the checker to compare readings.csv with it year by year without changing any reading. NASA's file has a title line above the column names. Use No_Smoothing, never Lowess(5).
>
> Report rows matched, average absolute error, the largest miss and its year, and matches at 2 decimals. Save every row in comparison.csv and a close-up of the largest miss on nasa-temperature-graph.png as largest-miss.png. Give a reason only if you can see it there. Then ask for my approval of chart-reader.html.

An approval for `chart-reader.html` will come, so leave it alone wherever it shows, in an agent’s thread or in the project chat, until every check in “Check the result yourself” is done. Reading the thread is fine. If a small approval card shows in the project chat, do not press its **Open** or **Decide**. Do not send another message in the project chat or in the thread that is asking while the approval is waiting, because that can remove it. If something looks wrong, wait and use **Send back** on the approval card when you answer it.

Go back to the list in the **Threads** tab and open the checker’s report on the comparison with NASA’s numbers (if the checker went on in its old thread, it is further down in it) to read the matched rows, average error, largest miss and 2-decimal count, because the project chat shows only the first line. If `comparison.csv` or `largest-miss.png` is missing from **Files**, it is safe to reload now: `readings.csv` is saved and nothing unsaved is left in the page.

Result: With our files, no rows are missing, extra or doubled. All 146 of 146 rows matched, with an average absolute error of 0.0011 °C (0.001 at 3 decimals) and 146 of 146 matching at 2 decimals. The largest miss is 0.003 °C, tied across 1887 and eight other years, with no visible cause in the 1887 square. Both `comparison.csv` and `largest-miss.png` are saved.
Picture: `largest-miss.png`, the enlarged 1887 square, the first of nine years that miss by 0.003 °C.

## Check the result yourself

Check the rows for 1880, 2025 and 1887 in `comparison.csv` against `nasa-temperature-graph.png` and `largest-miss.png`. Do not reopen `chart-reader.html` to look for your marks, because opening another file clears what was loaded in **Preview**.

- `chart-reader.html` is one file under 1 MB and works with no internet connection.
- `readings.csv` has the columns `year`, `value`, `confidence` and `note`, with one row per year from 1880 to 2025.
- `comparison.csv` has the columns `year`, `reading`, `real`, `difference` and `absolute_error`, calculated against `No_Smoothing`.
- With our files, no `absolute_error` is above 0.003 °C, and all 146 readings round to NASA’s 2-decimal number.

The page is made for flat, straight pictures with number axes. Photos, tilted scans, logarithmic axes and bar charts have not been tested.

Now finish with the approval.

At **Full size**, click **Back beside the conversation** to bring the project chat into view. Even if the **Threads** tab shows an orange dot, the approval usually sits right above the message box on a card with **Approve** and **Send back**. Read it first and check that it is about `chart-reader.html`. Choose **Approve** if every check is right, or **Send back** if one fails and say what differed.

If that card is not there, open the **Threads** tab, and if a thread is already open, click the **Back to Threads** arrow beside its name to return to the list. Look under **Needs you** for a thread whose card has those two buttons. An entry named **Coordinator** means the approval waits in the project chat, and clicking it only leads back there. A card with only **Reply in words** and **Done** is not the approval and needs no answer.

After **Approve**, the chat shows “Approved” and no files change. After **Send back**, a box asks “What should it do instead? (optional)”, the agent makes the change, and a new card comes.

If the page was changed after **Send back**, wait for the new card. The agent’s reply in its thread says what it changed. In **Files**, open `comparison.csv` first and note `absolute_error` for 1880, 2025 and the year of the largest miss, plus the year you sent the page back for if that is another one. Then go back to the file list and open `chart-reader.html`, which shows the new version without reloading the browser. Open NASA’s graph in it, set the marks and read it as before, but paste nothing into the chat and send no message, because a message can remove the new approval.

In the table on the page, find the same years and compare them with the `No_Smoothing` column of `graph-to-spreadsheet-answer-key.csv`, opened on your computer outside Cowork. Each year should be about as close as it was in `comparison.csv`, and any year you sent the page back for should be closer.

Small differences are normal because the axis marks are clicked by hand, and in our test none of the three moved when the axis clicks were shifted up to 4 pixels off (6 tries), because the page moves each mark onto the nearest tick. With clicks up to 7 pixels off, readings moved by up to 0.025 °C in two tries out of three, tested through the page’s own calculation rather than by hand.

Only compare here. Do not move points by hand to match NASA’s numbers. If a year is still clearly wrong, choose **Send back** again. If the fix was about something else, check that change and use the years to make sure nothing else got worse.

Answer the new card when you are done. If you want a new `readings.csv` from the changed page, make it only after answering the new card, and note that `comparison.csv` still describes the old readings until you run the comparison again. If only the comparison was corrected and not the page, you do not need to read the graph again. Go back to the file list, open the new `comparison.csv` and `largest-miss.png` (an open file does not update by itself), repeat the checks in this section and then answer the new card.

Another graph like this one needs no agent and is safe in the same project until you save the readings: open `chart-reader.html` again in **Preview**, open a flat, straight PNG or JPEG with numbers on both axes and evenly spaced marks of one color, mark two values on each axis, click a mark that stands alone, and type the spacing and axis names. When you ask Cowork to save the pasted text, use another file name instead of `readings.csv`, because keeping that name would replace NASA’s `readings.csv`.

To have the agents start from your own graph, create a new project first, because using the same one would replace the first `chart-reader.html` and `readings.csv`. Save both agents again for the new project. For both, repeat all the settings you used in the first step, with only **Kept for** changed to the new project. Make sure you set **May** to **Read, change files and run commands**, because a new agent starts at **Only read the project** and can’t build or save anything.

In the checker’s instructions, swap `year` and “its year”. Then attach your graph and send the first message, swapping `nasa-temperature-graph.png`, “146 black squares, one per year from 1880 to 2025”, “red smoothed line, gray band and legend square”, and swap “NASA’s numbers” for “the real numbers” everywhere it stands.

The answer key fits only NASA’s graph, so without original numbers check a few points against your graph by eye; note that we tested NASA’s graph and one graph we drew ourselves, never a reader’s graph.

Picture: `comparison.csv` at the row for 1887, showing `1887,-0.357,-0.36,0.003,0.003`.

## Sources

- NASA's global temperature graph | NASA's Goddard Institute for Space Studies (GISTEMP v4) | https://data.giss.nasa.gov/gistemp/graphs_v4/ | Not subject to copyright in the US; reuse allowed with credit under NASA's Images and Media guidelines
- The numbers behind the graph | NASA's Goddard Institute for Space Studies (GISTEMP v4) | https://data.giss.nasa.gov/gistemp/graphs_v4/ | Published by a US government agency; no separate license stated; cite GISTEMP
- The two agents' instructions | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
