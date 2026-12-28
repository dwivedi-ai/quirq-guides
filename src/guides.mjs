// Every guide on the site. `ready: true` gives a guide its own page, links and downloads;
// without it the guide is listed as "Coming soon" and nothing on it can be clicked.
import fs from "node:fs";

const text = (file) => fs.readFileSync(new URL(file, import.meta.url), "utf8").trim();
// An agent's file has its fields first or last; its instructions end at "Settings" or at the end of the file.
const agent = (t) => ({ name: t.split("\n")[1], instructions: t.split(/^Instructions\n/m)[1].split(/^\nSettings\n/m)[0].trim() });
const fileAgent = (file) => ({ ...agent(text(`./downloads/${file}`)), file });
// These come in the starter ZIP, so they have no download of their own.
const kitAgent = (file) => agent(text(`./kit/${file}`));

export default [
  {
    id: "coding-agent",
    ready: true, captions: true,
    title: "How to build your own AI coding agent",
    titleLines: ["How to build your", "own AI coding agent"],
    home: "Three friends split ₹100 and one paisa goes missing. Teach an agent to find the bug, fix it and run the tests.",
    library: "Teach an agent to fix a bug that leaves a ₹100 bill one paisa short.",
    promise: ["Build a reusable agent that finds the cause of a bug, makes a small fix and runs the tests.", "You’ll set its rules and decide which changes to keep."],
    keywords: "coding agent bug fixer debug code tests npm test git shell automations agents instructions review approve merge javascript split bill cowork",
    art: "Cowork shows the change to index.html, two passing tests, and the card asking to merge the fix.",
    materials: [["video", "4:06 video"], ["pdf", "6-page PDF"], ["starter", "Starter files"]],
    duration: 245.95,
    pdf: { file: "How-to-build-your-own-AI-coding-agent.pdf", note: "6 pages" },
    zip: { file: "split-bill-starter.zip", note: "ZIP" },
    agents: [fileAgent("Bug-fixer.txt")],
    // `at` is the first frame of the chapter in the approved film: scene lengths in frames, at 60 a second
    chapters: [
      { at: 616 / 60, title: "Bring in the app" },
      { at: 4836 / 60, title: "Build the agent" },
      { at: 7653 / 60, title: "Give it the bug" },
      { at: 9308 / 60, title: "Review the fix" },
    ],
    // Plain text with `code` and **bold**. {copy} is a message to copy; {agents} copies or downloads each agent's instructions.
    steps: [
      {
        body: [
          "Three friends split a ₹100 bill, but the app loses one paisa. Create a project called `split-bill` in Cowork.",
          "Unzip `split-bill-starter.zip`. Attach `index.html`, `package.json` and `test/split.test.js` in the project chat. Send this message with the files.",
          { copy: "Check that Git is set up. Make a first commit on main if needed. Add the files unchanged and put split.test.js in the test folder." },
          "Open `index.html` in **Files**. Run `npm test` in **Shell**.",
        ],
        result: "The three shares add up to **₹99.99**. The test passes for two friends and fails for three. You’ve found the missing paisa.",
        picture: { size: [648, 326], zoom: [1497, 1221], alt: "The bill splitter: Asha, Ravi and Meera each pay Rs 33.33. The total, Rs 99.99, is marked." },
      },
      {
        body: [
          "In **Automations → Agents**, create **Bug fixer**. Describe its job as finding bugs and testing fixes. Copy the rules below and paste them into **Instructions**.",
          "Set **May** to **Read, change files and run commands**. Under **Kept for**, select `split-bill` only. Save the agent.",
          { agents: true },
        ],
        result: "Bug fixer can change files and run tests only in your `split-bill` project.",
        picture: { size: [648, 256], zoom: [1149, 366], alt: "Bug fixer’s settings. Thinking: medium. May: read, change files and run commands, which is marked. Kept for: split-bill only." },
      },
      {
        body: [
          "Send this message in the project chat. Open the **Bug fixer** thread to follow the investigation.",
          { copy: "Three friends split a ₹100 bill. Each pays ₹33.33, but the total is ₹99.99. Ask Bug fixer to find the missing paisa and fix the bug." },
        ],
        result: "The agent traces the lost paisa to rounding each share separately.",
        picture: { size: [648, 222], zoom: [2064, 336], alt: "Bug fixer explains: Rs 100 is 10,000 paise, which doesn’t divide by three. Each share was rounded separately, so the last paisa was never given to anyone. Rs 200 between three came to Rs 200.01." },
      },
      {
        body: [
          "In the thread’s **Changes** tab, open `index.html`. Check that `splitBill` divides the bill in whole paise and gives out the remainder one paisa at a time.",
          "Make sure the tests haven’t changed. Choose **Approve** to merge into `main` or **Send back** to ask for changes.",
        ],
        result: "Cowork shows the proposed change and waits for your decision.",
        picture: { size: [648, 260], zoom: [2298, 681], alt: "Cowork’s approval card, “Merge the missing-paisa fix into main”, with Approve marked beside Send back." },
      },
    ],
    check: {
      at: 12377 / 60,
      title: "Check the result yourself",
      body: "Once the merge is complete, run `npm test` on `main`. Open `index.html` and split ₹100 between three friends again.",
      results: ["Both tests pass.", "The bill totals exactly ₹100.00."],
      alt: "Asha pays Rs 33.34, Ravi and Meera Rs 33.33 each. The total, Rs 100.00, is marked as correct.",
    },
  },
  {
    id: "research-lab",
    title: "Build an AI research lab",
    home: "Compare two AI models and turn the results into a chart and a report.",
    library: "Compare two AI models and turn your test results into a chart and report.",
    keywords: "research model comparison accuracy evaluation data analysis graph experiment",
    art: "A research report beside a chart comparing the accuracy of Model A and Model B.",
    materials: [["video", "Video"], ["pdf", "PDF"], ["data", "Sample data"]],
  },
  {
    id: "software-factory",
    title: "Build a software factory",
    home: "Create a booking app and review each change before you approve it.",
    library: "Turn a request into a booking app, then try it before you approve it.",
    keywords: "software app calendar sessions slots 3D printer students planner builder breaker tests approve merge",
    art: "A booking calendar beside a Cowork card asking to approve merging the booking app.",
    materials: [["video", "5:14 video"], ["pdf", "7-page PDF"], ["starter", "Starter files"]],
    ready: true,
    captions: true,
    promise: ["Send one sentence. One agent plans the app, one builds it and one tries to break it.", "You’ll try it yourself and decide what’s finished."],
    duration: 314.25,
    pdf: { file: "How-to-build-a-software-factory.pdf", note: "7 pages" },
    zip: { file: "print-lab-starter.zip", note: "ZIP" },
    prompts: { file: "Software-factory-prompts.txt", note: "TXT" },
    agents: ["planner.txt", "builder.txt", "breaker.txt"].map(kitAgent),
    // `at` is where the step's title card has filled the screen, checked in the film's frames
    chapters: [
      { at: 16.35, title: "Write the rules" },
      { at: 37.1, title: "Make the agents" },
      { at: 69, title: "Send one sentence" },
      { at: 157, title: "Try it, then decide" },
      { at: 218.4, title: "Send the next sentence" },
    ],
    steps: [
      {
        body: [
          "You’ll make an app that lets students book time on the college 3D printer. Create a project called `print-lab` in Cowork.",
          "You need Git and a first commit before you start. To check, run `git log -1 --oneline main` in **Shell**. If there’s no commit, you can try this message. Nobody has tested it yet, so run the check again afterwards.",
          { copy: "Set up Git in this project and make the first commit on main. Show me the commit ID and message." },
          "Unzip `print-lab-starter.zip`. Attach `print-lab-rules.md` in the project chat and send this message with it.",
          { copy: "Add the attached rules to AGENTS.md at the project root. Keep the existing instructions. Show me the changes and wait for my approval before committing them to main." },
          "Approve only the rules. Then open `AGENTS.md` in **Files** and read **How this project works**.",
        ],
        result: "The rules are in `AGENTS.md`, in plain English. You can change them whenever you like.",
        picture: { size: [648, 324], zoom: [1800, 1776], alt: "AGENTS.md in Cowork. How this project works: the planner turns the sentence into PLAN.md, the builder builds the app in its own copy, and the breaker tries to break it and fixes nothing." },
      },
      {
        body: [
          "In **Automations → Agents**, choose **Create agent** for each of the three: planner, builder and breaker. Their files are in the starter kit. Copy **Name**, **What it’s for** and **Instructions** into the matching fields.",
          { agents: true },
          "For each one, set **Thinking** to **high** and **May** to **Read, change files and run commands**. Change **Kept for** to `print-lab` only. Save the agent.",
          "These instructions leave out two reporting tasks our agents had in the video. The app doesn’t need them.",
        ],
        result: "Three agents, kept for `print-lab`. The breaker didn’t write the app, and it never fixes anything.",
        picture: { size: [648, 297], zoom: [1700, 1632], alt: "The breaker’s settings. Thinking: high. May: read, change files and run commands. Kept for: print-lab only." },
      },
      {
        body: [
          "Send this message in the project chat.",
          { copy: "Let students book a time slot on the college 3D printer." },
          "The planner writes a short plan, then asks you. Open **Details** and read what it assumed. If the plan fits, choose **Approve**. If it includes cancelling, as ours did, choose **Send back** with this note:",
          { copy: "Leave cancelling out of this version. I'll ask for it next, as its own sentence. The rest is good." },
          "In our run, the builder started after that without a second plan card, so check that `PLAN.md` covers booking alone.",
          "Once the app is built, the breaker tries to break it. Anything it finds goes back to the builder. This takes a while; the video skips the waiting.",
        ],
        result: "Our breaker found a badly formed request that could still book a slot. Yours may find something else, or nothing.",
        picture: { size: [648, 261], zoom: [2000, 1516], alt: "The breaker’s report: a request that isn’t valid JSON can still book a slot. It gives the steps to repeat it, what should happen, what happened, and the name of its test." },
      },
      {
        body: [
          "Cowork puts a link to the running app in the chat. It opens in a browser tab, and works only on the computer running XO. If you can’t use that computer, ask Cowork for screenshots of a booking and a refusal.",
          "Open the link in two tabs and pick a different student in each. Ours were **Ana** and **Ben**. Book a free slot as Ana, then try the same slot as Ben. Refresh both tabs: only Ana should have it.",
          "The video puts both students side by side, a view made for filming, and they click at the same instant. To check that case, read the breaker’s report. Ours had six students try at once, 15 times, and only one got the slot each time.",
          "Next, read the approval card. Choose **Approve** to merge the app into `main`, or **Send back** if a check is missing. Cowork asked twice on our first merge. If it asks you again, check that both cards are for the same version.",
          "After Cowork confirms the merge, you can ask for a fresh check and link. This isn’t in the video.",
          { copy: "Rerun both test suites on main. Report passes, failures and skips. Start the app from main on a free port with a separate database and send me the local link." },
          "To start the app yourself, run `python3 app.py --port 8000 --db bookings.sqlite` in **Shell** on `main`. Then open `http://127.0.0.1:8000/` on that computer.",
        ],
        result: "In our run, all 59 tests passed: 47 from the breaker and 12 from the builder.",
        picture: { size: [648, 324], zoom: [2200, 1288], alt: "The approval card says what broke and how it was fixed. A line is marked: all 59 pass, 47 from the breaker and 12 from the builder." },
      },
      {
        body: [
          "The factory is still there, so the next change is one more sentence.",
          { copy: "Let students cancel a booking." },
          "It goes through the same steps with the same agents. Before you approve the plan, check that only the student who booked can cancel, and only before the slot starts.",
          "Read past the test results on the new card. It also says what nobody has tested.",
        ],
        result: "Our card warned that another website might be able to book for a student. Nobody had tried it, so we knew that before approving.",
        picture: { size: [648, 281], zoom: [2000, 1550], alt: "The second approval card. All 91 tests pass, and a paragraph is marked as what nobody has tested: the app doesn’t check which website a request comes from." },
      },
    ],
    check: {
      at: 15859 / 60,
      title: "Check the result yourself",
      body: "Open the new link from Cowork. Pick two students again, such as Ana and Ben. Book a future slot as Ana and check that Ben can’t cancel it. Switch back to Ana, click **Cancel**, then book the slot as Ben. Keep this demo on your computer, because anyone can pick Ana’s name. The video opens **Launchpad**, Cowork’s tool for putting apps online, and stops before deploying.",
      results: ["The freed slot can be booked by someone else.", "Every test on the approval card passes."],
      alt: "The booking calendar after Ana cancels. Tuesday’s 11:00 slot is marked “Free again”.",
    },
  },
  {
    id: "newsroom",
    title: "Build an AI newsroom",
    home: "Publish a daily edition that links every story to its original source.",
    library: "Publish a daily edition that links each story to its original source.",
    keywords: "news newspaper daily brief stories journalism sources citations writing",
    art: "A front page, The Daily Brief, with its lead story linked to the report it came from.",
    materials: [["video", "Video"], ["pdf", "PDF"], ["sources", "Source list"]],
  },
];
