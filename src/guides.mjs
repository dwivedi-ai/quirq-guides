// Every guide on the site. `ready: true` gives a guide its own page, links and downloads;
// without it the guide is listed as "Coming soon" and nothing on it can be clicked.
import fs from "node:fs";

const text = (file) => fs.readFileSync(new URL(`./downloads/${file}`, import.meta.url), "utf8").trim();
const agent = (name) => ({ name, file: `${name.replace(" ", "-")}.txt`, instructions: text(`${name.replace(" ", "-")}.txt`).split(/^Instructions\n/m)[1].split(/^\nSettings\n/m)[0].trim() });
const factory = ["Planner", "Builder", "Breaker"].map(agent);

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
    agents: [agent("Bug fixer")],
    // `at` is the first frame of the chapter in the approved film: scene lengths in frames, at 60 a second
    chapters: [
      { at: 616 / 60, title: "Bring in the app" },
      { at: 4836 / 60, title: "Build the agent" },
      { at: 7653 / 60, title: "Give it the bug" },
      { at: 9308 / 60, title: "Review the fix" },
    ],
    // Plain text with `code` and **bold**. {copy} is a message to copy; {long} a longer one behind a button; {agents} copies or downloads each agent's instructions.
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
    art: "A booking calendar beside a Cowork card asking to approve publishing the booking page.",
    materials: [["video", "Video"], ["pdf", "PDF"], ["starter", "Starter files"]],
    // Not ready until its film, PDF and starter files are here.
    captions: true,
    promise: ["Send one sentence. One agent plans the app, one builds it and one tries to break it.", "You’ll try it yourself and decide what’s finished."],
    duration: 314.25,
    pdf: { file: "How-to-build-a-software-factory.pdf", note: "PDF" },
    zip: { file: "software-factory-starter.zip", note: "ZIP" },
    agents: factory,
    chapters: [
      { at: 927 / 60, title: "Write the rules" },
      { at: 2172 / 60, title: "Make the agents" },
      { at: 4077 / 60, title: "Send one sentence" },
      { at: 9352 / 60, title: "Try it, then decide" },
      { at: 13048 / 60, title: "Send the next sentence" },
    ],
    steps: [
      {
        body: [
          "You’ll make an app that lets students book time on the college 3D printer. Create a project called `print-lab` in Cowork.",
          "A factory runs on its rules: who plans, who builds, who tries to break it, and that nothing is finished until you approve it. Copy the message with the rules and send it in the project chat.",
          { long: `Check that Git is set up. Then add these rules to the end of this project's AGENTS.md, word for word, and commit them on main.\n\n${text("Factory-rules.txt")}`, label: "Copy the rules", said: "Rules copied", file: "Factory-rules.txt" },
          "Open `AGENTS.md` in **Files** and read them through.",
        ],
        result: "The rules are in `AGENTS.md`, in plain English. You can change them whenever you like.",
        picture: { size: [648, 324], zoom: [1800, 1776], alt: "AGENTS.md in Cowork. How this project works: the planner turns the sentence into PLAN.md, the builder builds the app in its own copy, and the breaker tries to break it and fixes nothing." },
      },
      {
        body: [
          "In **Automations → Agents**, create three agents: **Planner**, **Builder** and **Breaker**. Each file below has a name, a description and instructions to paste.",
          { agents: true },
          "For each one, set **Thinking** to **high** and **May** to **Read, change files and run commands**. Under **Kept for**, select `print-lab` only. Save the agent.",
        ],
        result: "Three agents, kept for `print-lab`. The breaker didn’t write the app, and it never fixes anything.",
        picture: { size: [648, 297], zoom: [1700, 1632], alt: "The breaker’s settings. Thinking: high. May: read, change files and run commands. Kept for: print-lab only." },
      },
      {
        body: [
          "Send this message in the project chat. It’s all you write.",
          { copy: "Let students book a time slot on the college 3D printer." },
          "The planner writes a short plan, then asks you. Read what it assumed. Choose **Approve**, or **Send back** with a note. We sent ours back because it had added cancelling:",
          { copy: "Leave cancelling out of this version. I'll ask for it next, as its own sentence. The rest is good." },
          "The builder starts once you approve. Then the breaker tries to break the app, and anything it finds goes back to the builder. This takes a while; the video skips the waiting.",
        ],
        result: "Our breaker found a badly formed request that could still book a slot. Yours may find something else, or nothing.",
        picture: { size: [648, 261], zoom: [2000, 1516], alt: "The breaker’s report: a request that isn’t valid JSON can still book a slot. It gives the steps to repeat it, what should happen, what happened, and the name of its test." },
      },
      {
        body: [
          "Cowork puts a link to the running app in the chat. Click it on the computer Cowork runs on, and the app opens in a browser tab.",
          "Open the link in a second tab too, and try to book the same slot as two students. In the video, both press the button at the same time and the app decides who gets the slot.",
          "Next, read the approval card. It says what was built, what broke, how it was fixed and how the tests went. Choose **Approve** to merge the app into `main`, or **Send back** to ask for changes. If Cowork asks a second time, as it did in our run, check it’s the same merge and approve again.",
        ],
        result: "In our run, all 59 tests passed: 47 from the breaker and 12 from the builder.",
        picture: { size: [648, 324], zoom: [2200, 1288], alt: "The approval card says what broke and how it was fixed. A line is marked: all 59 pass, 47 from the breaker and 12 from the builder." },
      },
      {
        body: [
          "The factory is still there, so the next change is one more sentence.",
          { copy: "Let students cancel a booking." },
          "It goes through the same steps with the same agents. Approve the plan, then wait for the new card.",
          "Read past the test results this time. The card also says what nobody has tested.",
        ],
        result: "Our card warned that another website might be able to book for a student. Nobody had tried it, so we knew that before approving.",
        picture: { size: [648, 281], zoom: [2000, 1550], alt: "The second approval card. All 91 tests pass, and a paragraph is marked as what nobody has tested: the app doesn’t check which website a request comes from." },
      },
    ],
    check: {
      at: 15859 / 60,
      title: "Check the result yourself",
      body: "Ask Cowork for a link to the new version. Book a slot as Ana, then click **Cancel**. The app runs only on your computer: to put it online, you’d start in **Launchpad**.",
      results: ["The slot is free again for anyone.", "Every test on the approval card passes."],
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
