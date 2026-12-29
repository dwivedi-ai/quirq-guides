---
number: S14
topic: Research
title: Build a citation map from PDFs
card: See which earlier work your papers have in common, what to read first and why, with page proof for every link.
row: See what your papers share, what to read first, and the proof for each.
promise 1: A map showing which sources your papers share, what to read first and why, and a picture of each printed entry.
promise 2: An updated map after adding a new paper, showing what changed and what to read first, checked against the PDFs.
search: citation map bibliography references shared sources research papers PDF verification reading order literature review
simulated: no
example: /examples/citation-map/
answer key: citation-map-answer-key.csv
agents: mapper.txt, checker.txt
status: ready
published: 2026-12-29
card picture: A printed reference list with its Oke, 1982 entry marked, beside a map that links the entry to the three papers citing it.
---

## Make the agents

You will build a visual citation map from research papers showing which earlier sources they share, the order to read them in with the reason for each, and a picture of each printed reference.

Create a project in Cowork and name it, for example **Citation map**, so it appears when you create an agent. Unzip `citation-map-starter.zip` on your computer and leave `xining.pdf` outside the project until the step that adds it, because Cowork stores an attached file in the project as soon as it is attached, even before you send the message.

In **Automations → Agents**, choose **Create agent** for each of the two agents: the mapper and the checker. Their files are `agents/mapper.txt` and `agents/checker.txt` in `citation-map-starter.zip`. Copy **Name**, **What it’s for** and **Instructions** into the matching fields. If a field goes empty while you fill in the form, paste it again before you save.

[agents]

For each agent, set **Thinking** to **high**. If the form has no **Thinking**, reload the browser page and open the form again. Change **May** from **Only read the project** to **Read, change files and run commands**, and change **Kept for** from **Every project** to your project. For the project we named “Citation map”, Cowork shows it as `citation-map`, so the setting reads **citation-map only**. Leave **Runs on** and **Model** at **Default**, then save each agent.

Result: Two saved agents showing **citation-map only** under **Kept for**. The mapper builds the page, and the checker checks it against the printed pages without changing the map.
Picture: The checker’s settings showing Runs on **Default**, Model **Default**, Thinking **high**, May **Read, change files and run commands**, and Kept for **citation-map only**.

## Build the citation map

Attach `beijing.pdf`, `seoul.pdf` and `us.pdf` in the project chat and send this message. Leave `xining.pdf` unattached for now.

> Save all attached files in the project under their own names, without changing them.
> Build a visual citation map with links to the reference evidence from these three papers, all in one page called citation-map.html.
> Include every source that at least two of the papers cite, in the order to read them, with the reason for each.
> Have the mapper build it, the checker check it against the printed pages, and the mapper fix any mistakes.
> Leave each agent's model and thinking as I set them.
> Once the checker is satisfied, give me the page to try.

The mapper writes `citation-map.html` in **Files** and saves the full reference pages it relies on in `pages/`. The checker verifies every match against those printed pages, reports any mistakes for the mapper to fix, and checks again after the fixes. Neither agent opens the page. They read its code and check its data, so you are the first to try it.

Beside the message box in each agent’s thread, Cowork shows **Default · high**, which is the Model setting and the Thinking setting rather than the model’s name.

This guide is made for papers with numbered references and text you can select. Author-year references and scanned papers haven’t been tested.

Result: In our run, both agents used Opus 5.6 with thinking high, which comes from the run’s own record because the thread doesn’t show it. The checker read 43 references in `beijing.pdf`, 70 in `seoul.pdf` and 100 in `us.pdf`, 213 in all. It took about 14 minutes from sending the message to getting the page to try, and Cowork shows `citation-map.html` as 150.5 KB, well under 1 MB.
Picture: The checker’s first report in its thread, showing the references read, the connections checked, and the problems found.

## Open and check the map

The project chat shows only the first line of an agent’s report. Open the **Threads** tab to read the full reports. You do not need to attach any files here.

**Threads** is the first tab in the panel on the right, and at **Full size** all the tabs show. Beside the chat it can be out of sight, and then the **Threads** button at the top of the project chat, with a speech bubble on it, opens the same list. If a thread is already open there, the **Back to Threads** arrow beside its name goes back to the list. Cowork writes a job title for each thread instead of the agent’s name, so find a thread by the job its title names. A finished thread is usually under **Done**, a heading in the list that can be folded, so open **Done** if it is folded. If it is not there, look under **Needs you**.

Open the thread with the checker’s latest report. Because the mapper fixes mistakes and the checker checks again, the checker may have two reports by now, and an earlier one can list a problem that has since been fixed. Look for the latest report further down in the earlier thread or in a new thread, and if it is in neither yet, check again later. Both agents’ reports end with a short list of what to look at in **Preview**, so tell them apart by the rest of the report: the checker’s gives the number of connections checked and problems found, while the mapper’s says what it built or fixed and gives the file’s size. A card with only **Reply in words** and **Done** can also appear in the checker’s thread, titled “I’m satisfied with the map.” in our run, so leave it alone because that card isn’t the approval, which comes later.

Wait to open the map until the checker’s latest report has no problems left to fix and the project chat gives you the page to try. Things listed to look at in **Preview** are not problems, and seeing `citation-map.html` in **Files** does not mean it is ready, because a first version can appear there while the checker is still working and the mapper may still change it. Do not open the map early, because an open page will not change when the file is rebuilt. Only reload the browser page if `citation-map.html` is missing from **Files** after both agents are done. After a reload, Cowork can open on **Workspace**, so choose your project again.

Open `citation-map.html` in Cowork’s **Preview**, click **Full size**, and go through that list on the map. Going to the **Threads** tab and coming back by the **Files** tab keeps the map as it was. Opening another file, going back to the file list, or choosing **Open** or **Decide** on a small card in the project chat starts the map again with the first source open, though nothing of yours is lost because the map holds none of your work.

Choose a shared source, or any line on the map, to view the evidence inside the page. Each entry shows a cropped picture of the printed reference, its reference number, its PDF page, and the sentences where each paper cites it. If a printed reference is too small to read, check it in your own copy of the PDF.

Keep in mind that sharing a source does not mean that papers cite each other or agree, and the reading order is not a measure of quality. When you are done looking, click **Back beside the conversation**. If something in this first map looks wrong, say so in the project chat, wait for the fix, go back to the file list in **Files**, and open `citation-map.html` again to look at it before attaching `xining.pdf`.

Result: In our run, the map had two shared sources and opened on the first, Oke, 1982, “The Energetic Basis of the Urban Heat Island”, cited by `beijing.pdf` as reference 5 on PDF page 10 and by `us.pdf` as reference 19 on PDF page 23, each with its picture and citing sentences. The second was Spronken-Smith and Oke, 1998, “The thermal regime of urban parks in two cities with different summer climates”, cited by `beijing.pdf` and `seoul.pdf`, and none of the three papers cited another.
Picture: The first map at **Full size**, with the map on the left, the reading order in the middle, and the printed references for Oke, 1982 on the right.

## Add a fourth paper

Attach `xining.pdf` in the project chat and send this follow-up message.

> Save the attached file in the project as xining.pdf, without changing it.
> Add xining.pdf to citation-map.html, and tell me in words which shared sources are new and which one to read first now.
> Have the mapper update the page, the checker check it against the printed pages, and the mapper fix any mistakes.
> Once the checker is satisfied, give me the updated page to try and ask for my approval before calling it finished.

An approval for `citation-map.html` will come, so leave it alone wherever it shows, in an agent’s thread or in the project chat, until every check in “Check the result yourself” is done. Reading the thread is fine. If a small card with **Open** and **Decide** shows in the project chat, do not press either button, because it may not be the approval and both buttons empty the page in **Preview**. Do not send another message in the project chat or in the thread that is asking while the approval is waiting, because that can remove it. If something looks wrong, wait and use **Send back** on the approval card when you answer it.

Wait until the checker has finished and any fixes are made and checked again. You can tell in the same way as before: the checker’s latest report has no problems left to fix, and the project chat gives you the updated page. Open the **Threads** tab and go back to the thread list to check both reports. Each agent’s report for this second job may be further down in its earlier thread or in a new thread, and if one is in neither yet, look again later. The mapper can have two reports too, one on adding the paper and one on a fix, so read the one that says what adding `xining.pdf` changed: it names the new shared sources, any earlier shared source that `xining.pdf` also cites, any direct citation, and what to read first now. From the checker, read only the latest report, which ends with a new list of what to look at. Go back to the file list in **Files**, open `citation-map.html` again in **Preview**, click **Full size**, and look through what changed. When one paper in the set cites another paper in the set directly, that is not a shared source, so the map draws and labels it differently from shared sources and leaves it out of the reading order.

Result: In our run, adding `xining.pdf` with 68 references brought three new shared sources, making five in reading order. First is Oke, 1982, now cited by three papers because `xining.pdf` cites it too. Second is Ziter et al., 2019, new from `seoul.pdf` and `xining.pdf`. Third is Spronken-Smith and Oke, 1998, which was second before. Fourth is Buyantuyev and Wu, new from `beijing.pdf` and `xining.pdf`, where the papers print 2009 and 2010 and the map shows both. Fifth is Peng et al., new from `beijing.pdf` and `xining.pdf`, where the papers print 2011 and 2012 and the map shows both. There is also one direct citation, with `xining.pdf` citing `us.pdf` as its reference 19. In its second round, the checker found one problem where some printed references were too small to read in narrow windows, the mapper fixed it, and the next round found none. That problem was about size on screen, and not about a fact on the map. The job took about 15 minutes, and Cowork shows the final page as 413.9 KB.
Picture: The updated map with four papers, five numbered sources, a dashed line from `xining.pdf` to `us.pdf`, and the button **Dashed: xining.pdf cites us.pdf [19]** under the map.

## Check the result yourself

Cowork shows no pages for a PDF, so open the PDFs from `citation-map-starter.zip` on your own computer to check the original pages. Opening another file in Cowork’s **Files** starts `citation-map.html` fresh again, while the PDFs on your own computer do not touch the map, so read the entry you want to check on the map first. After you read it there, you can also open the full page picture from `pages/` in **Files**, though your own copy of the PDF stays the real check because an agent made the pictures. If you opened a picture, open `citation-map.html` again before comparing it with the key. Once you have checked entries in your own map against the PDFs, compare your map with `citation-map-answer-key.csv`, a separate download that isn’t in the ZIP. Open it on your own computer and never put it in the project, because the agents could read the answers there.

[answer key]

- Every shared source matches the printed reference entry, reference number, and PDF page in the original PDFs; in our run all five did when we compared the final map with the answer key.
- Any direct citation between papers in the set is drawn apart from shared sources and left out of the reading order; in our run that was `xining.pdf` reference 19 on PDF page 19, shown as a dashed line with its own button.
- `citation-map.html` is one file under 1 MB that loads nothing from the internet. After the run, we opened it in a browser ourselves from 1440 pixels wide down to 390, the width of a phone: no text overlapped, nothing was cut off, and nothing scrolled sideways, which was our own check rather than the agents’.
- Open your own copy of `xining.pdf` from the ZIP at PDF page 19 and find reference 5, “The energetic basic of the urban heat island”. Both `beijing.pdf` and `us.pdf` cite the same work and print “Basis”, while `seoul.pdf` does not cite it. Under the `xining.pdf` reference, our map says: “The title is printed with ‘basic’ here; beijing.pdf and us.pdf print ‘Basis’.” A second note says that `xining.pdf` prints a DOI and the other two print none, with a dark bar at the left of each note.

Open the **Threads** tab. It shows an orange dot when something is waiting. If a thread is already open there, click the **Back to Threads** arrow beside its name to go back to the list, because **Threads** reopens the one you read last and it may be the wrong agent’s. Look under **Needs you**. If several entries are there, the line under each name says what it is asking. In our run there were two: the checker’s thread and the approval, which was the entry named **Coordinator**, with “Approve the updated citation map with xining.pdf as finished” underneath. That **Coordinator** entry shows that the approval is waiting in the project chat, since clicking it only takes you back there. Leave any card with only **Reply in words** and **Done** alone, because it is not the approval; in our run it closed by itself after we approved. If you are at **Full size**, click **Back beside the conversation** first, then read the approval card and check that it’s about the updated citation map with `xining.pdf` and has **Approve** and **Send back**. Choose **Approve** if every check is right, or choose **Send back** if one fails and say what differed.

In our run, the approval card was in the project chat right above the message box with the same two buttons, even with the checker’s thread waiting at the same time. At **Full size**, click **Back beside the conversation** to bring it into view.

After **Approve**, the chat shows “Approved” and no files change. After **Send back**, a box asks “What should it do instead? (optional)”, the agent makes the change, and once a new card comes, go back to the file list in **Files**, open `citation-map.html` again, and repeat the checks before choosing. In our run we chose **Approve**, and the chat then showed “Approved · Approve the updated citation map with xining.pdf as finished”; we didn’t use **Send back** in this run.

To map your own papers, create a new project first, because using the same one would replace the first `citation-map.html` while our four papers are still there. Each agent is saved for one project, so before sending the first message, save both agents again. For both, repeat all the settings you used in the first step, with only **Kept for** changed to the new project, so the setting reads your new project’s name followed by “only”, just as it read **citation-map only** for ours. Make sure you set **May** to **Read, change files and run commands**, because a new agent starts at **Only read the project** and can’t build or save anything. While saving the mapper’s **Instructions** from `agents/mapper.txt`, change the line that says “with all four papers in it” to your total number of papers, including any paper you plan to add in the second message, since nothing else in either agent’s instructions is about our papers. Start with at least two PDFs that have numbered reference lists and selectable text, and keep one more paper for the second message, because only the second message adds a paper and asks for approval. A message takes at most ten files, each up to 25 MB. In the first message, change only “these three papers” and keep `citation-map.html`. In the second message, change `xining.pdf` in both places. Because `citation-map-answer-key.csv` fits only our four papers, check your map’s entries against your own PDFs, and keep in mind that only these four starter papers were tested.

Picture: `xining.pdf` reference 5 from PDF page 19 on the map, showing the printed entry, the two notes under it, and the sentence that cites it.

## Sources

- Quantifying the Impact of Land Cover Composition on Intra-Urban Air Temperature Variations at a Mid-Latitude City | Yan H, Fan S, Guo C, Hu J, Dong L (2014), PLOS ONE | https://doi.org/10.1371/journal.pone.0102124 | CC BY 4.0. PDF unchanged; pictures of its pages are cropped and marked
- Cooling effect of urban forests on the urban heat island in Seoul, South Korea | Hwang B, Sou H-D, Oh J-H, Park C-R (2023), PLOS ONE | https://doi.org/10.1371/journal.pone.0288774 | CC BY 4.0. PDF unchanged; pictures of its pages are cropped and marked
- The tree cover and temperature disparity in US urbanized areas: Quantifying the association with income across 5,723 communities | McDonald RI, Biswas T, Sachar C, Housman I, Boucher TM, Balk D, Nowak D, Spotswood E, Stanley CK, Leyk S (2021), PLOS ONE | https://doi.org/10.1371/journal.pone.0249715 | CC0
- Integrated effects of land cover, topography, urban morphology, and PM2.5 on land surface temperature | Ma S, Xu H, Xin R, Huang L, Hou Y, Wang J, Yang X (2026), PLOS One | https://doi.org/10.1371/journal.pone.0344297 | CC BY 4.0. PDF unchanged; pictures of its pages are cropped and marked
- The two agents’ instructions and the answer key | Quirq | Made for this guide | Made by Quirq. Free to use, change and share.
- Geist font | The Geist Project Authors | https://github.com/vercel/geist-font | SIL Open Font License 1.1
