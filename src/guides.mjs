// Every guide on the site. `ready: true` gives a guide its own page, links and downloads;
// without it the guide is listed as "Coming soon" and nothing on it can be clicked.
import fs from "node:fs";

const bugFixer = fs.readFileSync(new URL("./downloads/Bug-fixer.txt", import.meta.url), "utf8");
const instructions = bugFixer.split(/^Instructions\n/m)[1].split(/^\nSettings\n/m)[0].trim();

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
    instructions,
    agentFile: "Bug-fixer.txt",
    // `at` is the first frame of the chapter in the approved film: scene lengths in frames, at 60 a second
    chapters: [
      { at: 616 / 60, title: "Bring in the app" },
      { at: 4836 / 60, title: "Build the agent" },
      { at: 7653 / 60, title: "Give it the bug" },
      { at: 9308 / 60, title: "Review the fix" },
    ],
    // Plain text with `code` and **bold**. {copy} is a message to copy; {instructions} copies the agent's instructions, or downloads them as `agentFile`.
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
          { instructions: true },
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
    home: "Create a booking app and review each change before it goes live.",
    library: "Turn a request into a booking app and review the code before it goes live.",
    keywords: "software app calendar sessions publish approve deploy website",
    art: "A booking calendar beside a Cowork card asking to approve publishing the booking page.",
    materials: [["video", "Video"], ["pdf", "PDF"], ["starter", "Starter files"]],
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
