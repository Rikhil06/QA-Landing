export type ContentBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "quote"; text: string }
  | { type: "callout"; text: string }
  | { type: "table"; headers: string[]; rows: string[][] };

// Text in p, li, quote, callout and table cells may contain inline links
// written as [link text](/path).

export type FAQItem = { question: string; answer: string };

// Call to action shown mid-article, written to follow on from the post's topic.
export type PostCTA = { heading: string; body: string; button: string };

export type Post = {
  slug: string;
  title: string;
  // Optional <title>/meta title when it should differ from the on-page H1.
  seoTitle?: string;
  // Optional meta description when the search snippet should differ from the
  // excerpt shown on blog cards. Aim for 140-155 characters.
  seoDescription?: string;
  excerpt: string;
  category: string;
  date: string;
  // Set when a post is substantially revised; drives dateModified and the sitemap.
  updated?: string;
  readTime: string;
  author: string;
  content: ContentBlock[];
  faqs?: FAQItem[];
  cta?: PostCTA;
  // Show the free pre-launch checklist download box after the intro.
  checklistDownload?: boolean;
};

export const posts: Post[] = [
  {
    slug: "why-bug-reports-slow-down-development",
    cta: {
      heading: "Stop the \"which browser were you on?\" back-and-forth",
      body: "Annoture attaches the URL, browser, OS, viewport and a screenshot to every bug report automatically.",
      button: "Try it free",
    },
    title: "Why Your Bug Reports Are Slowing Down Your Development Team (And How to Fix It)",
    excerpt:
      "Most QA teams are unknowingly wasting hours every week to incomplete reports and back-and-forth clarification. Here's what's missing and how to fix it.",
    category: "QA Best Practices",
    date: "9 July 2026",
    readTime: "6 min read",
    author: "Annoture Team",
    content: [
      {
        type: "p",
        text: "Every QA team has felt it - you file a detailed report, the developer looks at it, and they come back with questions. \"Which browser were you on?\" \"Can you send me the URL?\" \"What exactly did you click?\" Twenty minutes later, you're no clearer on a fix than when you started.",
      },
      {
        type: "p",
        text: "The problem isn't that developers are difficult. It's that most bug reports are missing the exact information they need to act without asking.",
      },
      {
        type: "h2",
        text: "The real cost of a bad bug report",
      },
      {
        type: "p",
        text: "When a developer receives an incomplete bug report, here's what actually happens:",
      },
      {
        type: "ol",
        items: [
          "They read the report and realise they don't have enough to reproduce it",
          "They message the QA tester for more information",
          "The tester has to context-switch back to what they were testing earlier",
          "There's back-and-forth - sometimes across days, if time zones are involved",
          "The developer finally has enough information to reproduce the issue",
          "By then, they've broken their focus at least twice",
        ],
      },
      {
        type: "p",
        text: "Multiply this across a team of five developers handling ten bugs a week each, and you have a significant chunk of your sprint capacity consumed by information gaps - not engineering work.",
      },
      {
        type: "h2",
        text: "The 7 things every bug report needs",
      },
      {
        type: "p",
        text: "A developer-ready bug report should answer seven questions before anyone asks them:",
      },
      {
        type: "ul",
        items: [
          "What did you expect to happen? - The intended behaviour, so there is no ambiguity",
          "What actually happened? - The exact, observed behaviour",
          "Steps to reproduce - Numbered steps that lead reliably to the bug",
          "URL - The exact page where the issue occurred",
          "Browser and version - Chrome 124? Safari 17.4? It matters more than you think",
          "Operating system - macOS, Windows, iOS all render differently",
          "Screenshot or recording - Annotated if possible, pointing to the exact element",
        ],
      },
      {
        type: "p",
        text: "Most bug reports include three or four of these. The rest get chased down in Slack.",
      },
      {
        type: "h2",
        text: "Why annotation matters more than you think",
      },
      {
        type: "p",
        text: "A screenshot of a broken UI is helpful. A screenshot with a marker on the exact broken element is dramatically more helpful - it eliminates the \"wait, which part is wrong?\" step entirely.",
      },
      {
        type: "p",
        text: "But annotation is friction. Most testers skip it because taking a screenshot, opening an editor, drawing an arrow, saving, and attaching takes 2–3 minutes. They're in a testing flow and don't want to break it. It feels disproportionate for a \"small\" bug.",
      },
      {
        type: "quote",
        text: "The result? Developers spend time hunting for the exact issue that the tester had right in front of them - and then had to leave behind.",
      },
      {
        type: "h2",
        text: "The environment problem",
      },
      {
        type: "p",
        text: "Browser differences cause more bugs than most teams realise. A layout that's perfect in Chrome can collapse in Safari. An input that works on desktop can be completely unusable at 360px width on mobile. Without environment metadata automatically captured, your bug report is missing critical context.",
      },
      {
        type: "p",
        text: "\"It's broken\" means something completely different when you know it only breaks in Safari 17 on iOS at 390px viewport width. That single piece of information can save a developer hours of cross-browser debugging.",
      },
      {
        type: "h2",
        text: "DOM element capture: the underrated detail",
      },
      {
        type: "p",
        text: "One of the most overlooked pieces of context is the exact DOM element involved in the bug. If a button doesn't respond to clicks, the developer needs to know which button - in which component, at what depth in the DOM tree.",
      },
      {
        type: "p",
        text: "Most bug reports don't include this. Not because testers don't know it's useful, but because capturing it requires opening DevTools, finding the element, copying the selector - a 3-minute interruption in the middle of a testing session.",
      },
      {
        type: "h2",
        text: "The mental cost of context-switching",
      },
      {
        type: "p",
        text: "Here's the real problem with incomplete bug reports: they don't just cost time, they cost focus. Research on developer productivity consistently shows that deep work takes roughly 23 minutes to re-enter after an interruption. When a developer receives an incomplete report and has to chase information, they're not \"just checking Slack\" - they're triggering a full context switch.",
      },
      {
        type: "callout",
        text: "If your team is spending more than 30 seconds per bug chasing information that the tester had at the time of discovery, that's a process problem worth solving.",
      },
      {
        type: "h2",
        text: "A better workflow",
      },
      {
        type: "p",
        text: "The fix isn't asking testers to write longer, more detailed reports. That's just more friction. The fix is making the complete information automatic.",
      },
      {
        type: "p",
        text: "The best QA workflows capture all seven required fields with zero extra effort from the tester. That means the screenshot is taken at the moment of capture, the URL and browser and OS and viewport are recorded automatically, the DOM element is detected, and the report lands directly on the team's task board - already categorised and ready to [triage](/blog/how-to-prioritize-bugs-a-practical-framework-for-qa-teams).",
      },
      {
        type: "p",
        text: "When that happens, the developer opens the report and has everything. No Slack messages. No context switch. No \"can you send me a screenshot?\" Just the information they need to go fix the bug.",
      },
      {
        type: "h2",
        text: "Wrapping up",
      },
      {
        type: "p",
        text: "The gap between \"bug spotted\" and \"bug fixed\" is mostly information. Not technical complexity, not developer capacity - missing context that should have been in the original report but wasn't because capturing it was too much effort.",
      },
      {
        type: "p",
        text: "When you remove the friction from capturing that context - when the right information is automatic - bug reports stop being back-and-forth threads and start being actionable work items. That's the difference between a QA workflow that slows a team down and one that makes it faster.",
      },
    ],
  },
  {
    slug: "how-to-connect-annoture-with-github-and-jira",
    cta: {
      heading: "Send your first bug to GitHub or Jira",
      body: "Sign up free, capture a bug in one click, and push it to your tracker with all the technical context attached.",
      button: "Get started free",
    },
    title: "How to Connect Annoture with GitHub and Jira (And Why Your Team Will Thank You)",
    excerpt:
      "Stop copying bug reports into GitHub Issues or Jira tickets by hand. Here's how Annoture's integrations eliminate that step entirely - and what that actually means for your team's speed.",
    category: "Product",
    date: "19 July 2026",
    readTime: "5 min read",
    author: "Annoture Team",
    content: [
      {
        type: "p",
        text: "There's a step that happens after almost every bug is captured that nobody talks about: someone has to copy it somewhere else.",
      },
      {
        type: "p",
        text: "The tester captures the bug in Annoture. Then they open GitHub or Jira, create a new issue, paste in the URL, write a description from memory, attach the screenshot manually, pick a priority, assign it - and only then does the developer see it. The bug has been captured twice.",
      },
      {
        type: "p",
        text: "Annoture's GitHub and Jira integrations remove that second step entirely. Here's how they work and what changes when you turn them on.",
      },
      {
        type: "h2",
        text: "The GitHub integration",
      },
      {
        type: "p",
        text: "Once you connect your GitHub account in Site Settings and select a repository, every bug captured through the Annoture Chrome extension automatically creates a GitHub Issue. Not a stub - a fully formed issue with:",
      },
      {
        type: "ul",
        items: [
          "The bug title and description from the capture",
          "The full-page screenshot embedded directly in the issue body",
          "Page URL, browser, OS, screen size, and viewport",
          "The exact CSS selector of the DOM element that was clicked",
          "Priority set automatically from the capture",
        ],
      },
      {
        type: "p",
        text: "The developer opens GitHub and everything is already there. No message from the tester saying \"I filed a bug, can you take a look?\" - the issue is in the repository the moment capture happens.",
      },
      {
        type: "h3",
        text: "Screenshots that actually persist",
      },
      {
        type: "p",
        text: "One subtle problem with embedding screenshots in GitHub issues is URL expiry. Annoture uses Cloudflare R2 for storage, and signed URLs have a limited lifetime. We handle this by refreshing the signed URL at the moment of issue creation and embedding it directly in the issue body. GitHub's image proxy (Camo) caches the image on first load, so it persists even after the original URL expires. The screenshot in the issue stays visible indefinitely.",
      },
      {
        type: "h2",
        text: "The Jira integration",
      },
      {
        type: "p",
        text: "Jira works the same way - connect your Atlassian account, pick a cloud site and project, and Annoture creates a Bug issue in that project for every capture. The difference is the format.",
      },
      {
        type: "p",
        text: "Jira uses Atlassian Document Format (ADF) for issue descriptions, not Markdown. We build the description natively in ADF so it renders properly inside Jira - the screenshot appears as an inline image, and the browser/OS/viewport metadata is formatted as a structured table rather than a wall of text.",
      },
      {
        type: "quote",
        text: "The result looks like a human wrote a thorough Jira ticket, not like a tool pasted plain text into a description field.",
      },
      {
        type: "h3",
        text: "Token refresh handled automatically",
      },
      {
        type: "p",
        text: "Atlassian access tokens expire after approximately one hour. Most integrations break quietly when this happens - the next capture just silently fails to create a Jira issue. Annoture stores the refresh token securely and refreshes the access token automatically before each issue creation. Your integration keeps working overnight, across weekends, and during long testing sessions without any manual re-authorisation.",
      },
      {
        type: "h2",
        text: "Why both, not just one",
      },
      {
        type: "p",
        text: "The two integrations aren't alternatives - teams often use them together. Developers might live in GitHub while PMs and project managers track work in Jira. With both integrations active, a single capture creates an issue in both places simultaneously. Neither team has to wait for the other to manually forward information.",
      },
      {
        type: "callout",
        text: "You can map different Annoture sites to different repositories and projects. A client-facing site might go to one GitHub repo and one Jira project, while an internal tool goes to a completely different set.",
      },
      {
        type: "h2",
        text: "What stays on the Annoture board",
      },
      {
        type: "p",
        text: "Enabling an integration doesn't remove reports from Annoture. Everything still appears on your Kanban board - the GitHub Issue number and Jira ticket key are shown as badges on each report card. Clicking either badge opens the corresponding issue directly. The Annoture board becomes the central view that links out to wherever the work is actually being done.",
      },
      {
        type: "h2",
        text: "Setting it up",
      },
      {
        type: "p",
        text: "Both integrations are in Site Settings - accessible from the Settings icon next to your site's Kanban board. The GitHub setup takes about 30 seconds: authorise, pick a repo, save. Jira takes slightly longer because you pick a cloud site first, then a project. After that, the integration runs silently in the background. There's nothing to configure per-report.",
      },
      {
        type: "p",
        text: "GitHub integration is available on all plans, including free. Jira integration requires an active plan.",
      },
      {
        type: "h2",
        text: "The integrations coming next",
      },
      {
        type: "p",
        text: "GitHub and Jira are live now. Slack, Linear, and Figma integrations are next - [Slack](/integrations/slack) for instant channel notifications when a bug is captured, Linear for teams that use it as their primary issue tracker, and Figma for linking bug reports directly to the design frames they affect. If there's an integration your team needs that isn't on the roadmap, the fastest way to get it prioritised is to request it.",
      },
      {
        type: "p",
        text: "The pattern across all of them is the same: capture once in Annoture, and the right people see it in the tool they already use - without anyone copying anything.",
      },
    ],
  },
  {
    slug: "how-to-prioritize-bugs-a-practical-framework-for-qa-teams",
    cta: {
      heading: "Put this framework on a board",
      body: "Annoture sets Critical, High, Medium or Low severity on every capture, so triage starts the moment a bug is logged.",
      button: "Start triaging free",
    },
    title: "Bug Prioritization Framework: How QA Teams Decide What to Fix First",
    seoTitle: "Bug Prioritization Framework + Free Triage Template",
    seoDescription:
      "Decide what to fix first: severity levels, a priority matrix, a scoring model and a copy-paste triage template your QA team and developers can agree on.",
    excerpt:
      "A practical bug prioritization framework: severity levels, a priority matrix, a simple scoring model, and a triage template your QA team and developers can agree on.",
    category: "QA Best Practices",
    date: "23 August 2026",
    updated: "17 September 2026",
    readTime: "10 min read",
    author: "Annoture Team",
    content: [
      {
        type: "p",
        text: "At some point in every sprint, you hit a moment where there are more bugs than time. Something has to wait. The question is: what?",
      },
      {
        type: "p",
        text: "Most teams answer this question badly - either by gut feel, by whoever shouts loudest, or by the order bugs happened to arrive. The result is a backlog where a cosmetic alignment issue blocks a release while a data loss bug sits unassigned for two weeks.",
      },
      {
        type: "p",
        text: "Good bug prioritization isn't complicated, but it does require a shared framework that everyone - QA, developers, and product - agrees on before the pressure hits. This guide gives you one: a severity scale, a bug prioritization matrix, a simple scoring model for the borderline cases, and a triage template you can copy.",
      },
      {
        type: "h2",
        text: "Severity vs. priority: the distinction that matters",
      },
      {
        type: "p",
        text: "The first thing to get straight is the difference between severity and priority. They're not the same thing, and confusing them is the root cause of most prioritization arguments.",
      },
      {
        type: "ul",
        items: [
          "Severity describes how bad the bug is technically - does it crash the app, corrupt data, or just misalign a label?",
          "Priority describes how urgently it needs to be fixed - relative to everything else on the board right now.",
        ],
      },
      {
        type: "p",
        text: "A bug can be high severity but low priority. A crash in a feature used by 0.1% of users on a deprecated browser matters technically but may not need to block your next release. Conversely, a low-severity bug - say, a misleading label on your checkout button - might be top priority because it's directly hurting conversion.",
      },
      {
        type: "quote",
        text: "Severity is a property of the bug itself. Priority is a property of the bug relative to your current context.",
      },
      {
        type: "h2",
        text: "A four-level severity scale that actually works",
      },
      {
        type: "p",
        text: "Most teams use four severity levels. The key is having specific, agreed definitions so that testers apply them consistently - not based on how they're feeling that day.",
      },
      {
        type: "ol",
        items: [
          "Critical - The application crashes, data is lost or corrupted, or a core user flow is completely broken. No workaround exists. This stops a release.",
          "High - Major functionality is broken, but the app still runs. A workaround may exist but is not acceptable for production. Needs fixing before release in most cases.",
          "Medium - A feature doesn't work as expected, but the impact is limited in scope or a reasonable workaround exists. Targeted for the current or next sprint.",
          "Low - Cosmetic issues, minor copy errors, small UI inconsistencies. Tracked but not release-blocking. Fixed when bandwidth allows.",
        ],
      },
      {
        type: "p",
        text: "Write these definitions down somewhere your whole team can see them. The moment they exist only in someone's head, they stop being a shared framework and become a source of disagreement.",
      },
      {
        type: "h2",
        text: "The bug prioritization matrix",
      },
      {
        type: "p",
        text: "Severity alone doesn't tell you what to fix first. Combine it with how many users are affected and you get a priority matrix that settles most decisions in seconds. Find the severity row, find the reach column, and read off the priority.",
      },
      {
        type: "table",
        headers: ["Severity", "Most users affected", "Some users affected", "Few users affected"],
        rows: [
          ["Critical", "P1", "P1", "P2"],
          ["High", "P1", "P2", "P3"],
          ["Medium", "P2", "P3", "P4"],
          ["Low", "P3", "P4", "P4"],
        ],
      },
      {
        type: "p",
        text: "Then agree what each priority level actually commits the team to. Without response targets, \"P1\" is just a label.",
      },
      {
        type: "table",
        headers: ["Priority", "What it means", "Target"],
        rows: [
          ["P1", "Drop current work and fix it. Blocks the release.", "Same day"],
          ["P2", "Fix in the current sprint.", "Before the next release"],
          ["P3", "Schedule it.", "Within one or two sprints"],
          ["P4", "Track it, fix when there's capacity.", "Review monthly"],
        ],
      },
      {
        type: "p",
        text: "These targets are a starting point - adjust them to your release cadence. A team shipping daily will want tighter windows than one releasing monthly.",
      },
      {
        type: "h2",
        text: "The four factors that determine priority",
      },
      {
        type: "p",
        text: "Once severity is established, priority is a judgment call - but a structured one. Four factors should inform it:",
      },
      {
        type: "h3",
        text: "1. User impact",
      },
      {
        type: "p",
        text: "How many users hit this bug, and how often? A bug on your login page affects every user on every visit. A bug in an advanced settings panel affects a small percentage of power users occasionally. The wider and more frequent the impact, the higher the priority.",
      },
      {
        type: "h3",
        text: "2. Business impact",
      },
      {
        type: "p",
        text: "Does the bug affect revenue, legal compliance, or reputation? A broken payment flow is a priority-one issue regardless of its technical severity. A broken admin export that only three people use internally is not. Map bugs to the business outcomes they affect.",
      },
      {
        type: "h3",
        text: "3. Reproducibility",
      },
      {
        type: "p",
        text: "A bug that happens 100% of the time is more urgent than one that appears intermittently. Intermittent bugs are also harder to fix, which affects scheduling decisions even when priority is high.",
      },
      {
        type: "h3",
        text: "4. Fix complexity",
      },
      {
        type: "p",
        text: "A medium-priority bug that takes 15 minutes to fix should often jump the queue ahead of a high-priority bug that requires a multi-day refactor. Getting easy wins resolved keeps the backlog moving and maintains momentum.",
      },
      {
        type: "h2",
        text: "A simple bug scoring model for borderline cases",
      },
      {
        type: "p",
        text: "The matrix handles most bugs. For the ones where people disagree, score the first three factors from 1 to 3 and add them up. Keep fix complexity out of the score and use it as a tie-breaker instead, so an easy fix never inflates how important a bug looks.",
      },
      {
        type: "table",
        headers: ["Factor", "1", "2", "3"],
        rows: [
          ["User impact", "Few users, rarely", "Some users or some flows", "Most users or a core flow"],
          ["Business impact", "None visible", "Indirect (support load, trust)", "Revenue, legal, or security"],
          ["Reproducibility", "Intermittent, hard to trigger", "Happens under specific conditions", "Happens every time"],
        ],
      },
      {
        type: "p",
        text: "A total of 8-9 is P1, 6-7 is P2, 4-5 is P3, and 3 is P4. Within the same priority, fix the quicker bugs first.",
      },
      {
        type: "p",
        text: "Here's how that plays out on four real-world style bugs:",
      },
      {
        type: "table",
        headers: ["Bug", "User", "Business", "Repro", "Score", "Priority"],
        rows: [
          ["Pay now button does nothing on Safari checkout", "2", "3", "3", "8", "P1"],
          ["Password reset email sometimes not sent", "2", "3", "2", "7", "P2"],
          ["Label misaligned on the settings page", "1", "1", "3", "5", "P3"],
          ["Admin CSV export occasionally times out", "1", "2", "1", "4", "P3"],
        ],
      },
      {
        type: "p",
        text: "Notice the misaligned label scores higher on reproducibility than the export bug, but both land at P3. That's the point of scoring several factors: no single dimension gets to decide on its own.",
      },
      {
        type: "callout",
        text: "Tip: when you capture a bug, set the priority immediately - while you're still looking at it. Context fades fast. A bug filed with 'not assigned' priority that sits for three days will cost more time to re-evaluate than it would have taken to set it right.",
      },
      {
        type: "h2",
        text: "When to escalate immediately",
      },
      {
        type: "p",
        text: "Not everything goes through the normal triage process. Certain bugs should trigger an immediate escalation regardless of where you are in the sprint:",
      },
      {
        type: "ul",
        items: [
          "Data loss or corruption of any kind - user data, financial records, or any persisted state",
          "Security vulnerabilities - exposed credentials, broken authentication, unprotected endpoints",
          "Crashes on the main user path - login, signup, checkout, core product flow",
          "Bugs that have already reached production and are affecting live users",
        ],
      },
      {
        type: "p",
        text: "Most of these are catchable before release. A short [pre-launch QA checklist](/blog/the-pre-launch-qa-checklist-every-team-needs) covering your critical paths stops the majority of P1s from ever reaching production.",
      },
      {
        type: "p",
        text: "Agree on an escalation path before you need it. Who gets notified? On which channel? Within what timeframe? Having that written down means a critical bug at 5pm on a Friday doesn't turn into a four-hour conference call to figure out who's responsible.",
      },
      {
        type: "h2",
        text: "Getting developers to agree with your prioritization",
      },
      {
        type: "p",
        text: "The biggest failure mode in bug prioritization isn't bad judgment - it's a QA team that sets priorities in isolation and then fights with developers about them. The fix is collaborative triage.",
      },
      {
        type: "p",
        text: "A short triage session - 15 minutes at the start of each sprint, or a standing async process using your task board - where QA and at least one developer review new bugs together almost always produces better outcomes than either side deciding alone. QA knows what's broken. Developers know what's expensive to fix. Neither side has the full picture on their own.",
      },
      {
        type: "p",
        text: "When both sides have agreed on a priority, it also stops the common pattern of developers quietly deprioritising bugs they find inconvenient to fix. The shared decision creates shared accountability.",
      },
      {
        type: "h2",
        text: "What a good bug report does for prioritization",
      },
      {
        type: "p",
        text: "One underappreciated factor in prioritization quality is report quality. It's very hard to assign the right priority to a bug that says \"button doesn't work\" with no URL, no environment info, and no screenshot. You can't assess user impact, reproducibility, or fix complexity without that context.",
      },
      {
        type: "p",
        text: "When bug reports arrive with the full context automatically captured - URL, browser, OS, viewport, screenshot, DOM element - prioritization becomes a five-second decision rather than a five-minute investigation. The information needed to assess severity and priority is already in the report. (We cover what a complete report needs in [why bug reports slow down development teams](/blog/why-bug-reports-slow-down-development).)",
      },
      {
        type: "h2",
        text: "A bug triage template you can copy",
      },
      {
        type: "p",
        text: "Paste this into your team wiki or the description of your triage meeting, and run every new bug through it:",
      },
      {
        type: "ol",
        items: [
          "Is the report complete? URL, browser, OS, viewport, screenshot, and steps to reproduce. If not, send it back before discussing priority.",
          "Does it trigger immediate escalation? Data loss, security, a broken core flow, or live production impact - if yes, it's P1 and skips the rest.",
          "Set severity using the four-level scale: Critical, High, Medium, or Low.",
          "Read priority off the matrix using severity and how many users are affected.",
          "If anyone disagrees, score user impact, business impact, and reproducibility from 1 to 3 and use the total.",
          "Use fix complexity to order bugs within the same priority.",
          "Assign an owner and a target date that matches the priority level.",
        ],
      },
      {
        type: "callout",
        text: "In Annoture, the severity is set in the capture popup at the moment the bug is found, and every report already includes the URL, browser, OS, viewport, screenshot, and DOM element - so steps 1 and 3 are done before triage starts. [See how capture works](/features).",
      },
      {
        type: "h2",
        text: "The test: would a new team member agree?",
      },
      {
        type: "p",
        text: "A useful sanity check for your prioritization framework: if a new QA engineer joined your team tomorrow and read your definitions and your current backlog, would they agree with how everything is labelled? If the answer is yes, your framework is working. If the answer is \"they'd need a lot of context to understand why things are prioritized this way,\" your framework is living in people's heads rather than in a shared system.",
      },
      {
        type: "p",
        text: "The goal isn't perfect prioritization - that doesn't exist. The goal is a process that's consistent, transparent, and fast enough that bugs get to the right developer at the right time without anyone spending half their day arguing about what matters.",
      },
    ],
    faqs: [
      {
        question: "What is a bug prioritization framework?",
        answer:
          "A bug prioritization framework is an agreed set of rules for deciding which bugs to fix first. It usually combines a severity scale (how bad the bug is), a way to judge impact (how many users and how much business risk), and response targets for each priority level, so QA, developers, and product make the same call on the same bug.",
      },
      {
        question: "What is the difference between bug severity and priority?",
        answer:
          "Severity describes how serious the bug is technically, such as a crash versus a cosmetic issue. Priority describes how urgently it should be fixed relative to everything else right now. A severe bug in a rarely used feature can be low priority, and a minor bug on a checkout page can be high priority.",
      },
      {
        question: "What do P1, P2, P3, and P4 mean for bugs?",
        answer:
          "They are priority levels. P1 means drop current work and fix it the same day because it blocks release. P2 means fix it in the current sprint. P3 means schedule it within the next one or two sprints. P4 means track it and fix it when there is capacity.",
      },
      {
        question: "Who should decide bug priority?",
        answer:
          "Priority works best when QA and at least one developer decide it together, with product involved for anything that affects revenue or roadmap. QA understands the user impact, and developers understand the fix cost, so shared triage produces better decisions than either side alone.",
      },
      {
        question: "How often should a team triage bugs?",
        answer:
          "Most teams triage new bugs at least once per sprint, often in a 15-minute session at the start of the sprint or as a short async review on the task board. Anything that meets the immediate escalation criteria, such as data loss or a security issue, should skip the queue and be handled straight away.",
      },
    ],
  },
  {
    slug: "how-to-run-qa-as-a-solo-developer-or-small-team",
    checklistDownload: true,
    cta: {
      heading: "QA without a QA team",
      body: "Click through your own site and capture bugs as you go. Annoture records the screenshot and technical details so you don't have to.",
      button: "Try it free",
    },
    title: "How to Run QA as a Solo Developer or Small Team",
    excerpt:
      "You don't need a dedicated QA department to ship software that works. Here's how small teams and solo developers can build a lightweight QA process that actually holds up.",
    category: "QA Best Practices",
    date: "30 August 2026",
    readTime: "6 min read",
    author: "Annoture Team",
    content: [
      {
        type: "p",
        text: "Most QA advice is written for enterprise teams. Dedicated testers, multiple environments, formal test plans, regression suites that take an afternoon to run. If you're a solo developer or a team of three, none of that applies - and following it will slow you down without making your software meaningfully better.",
      },
      {
        type: "p",
        text: "But \"we're too small for proper QA\" is also wrong. It's just an excuse to skip the things that would have caught the bug your biggest client hit on their first day. Small teams need QA. They just need a version of it that fits the way they actually work.",
      },
      {
        type: "h2",
        text: "Accept that you're testing differently, not less seriously",
      },
      {
        type: "p",
        text: "The goal of QA isn't to follow a process - it's to catch problems before users do. A ten-person team and a solo developer have the same goal. The difference is that the solo developer has to catch those problems in a fraction of the time, without a dedicated tester, often while also being the person who wrote the code.",
      },
      {
        type: "p",
        text: "That's a real constraint, and the answer isn't to pretend it doesn't exist. It's to be deliberate about where you spend your testing effort so that the time you do invest catches the things that matter most.",
      },
      {
        type: "h2",
        text: "Start with the critical path",
      },
      {
        type: "p",
        text: "You don't have time to test everything. So be explicit about what you will always test before shipping anything. For most products, the critical path is short:",
      },
      {
        type: "ul",
        items: [
          "Signup and login - if this is broken, nothing else matters",
          "The core action that makes your product valuable - the thing users came to do",
          "Payment and billing flows - if money is involved",
          "Any data that once written is hard to undo - deletions, submissions, sends",
        ],
      },
      {
        type: "p",
        text: "Write this list down. Before every release, walk through every step manually. It takes ten minutes and it's caught more production bugs than any automated test suite a small team ever wrote.",
      },
      {
        type: "h2",
        text: "Test in a browser you don't normally use",
      },
      {
        type: "p",
        text: "Solo developers and small teams almost always develop and test in the same browser. Which means they never see the bugs that only show up in Safari, or only in Firefox, or only on a mobile viewport.",
      },
      {
        type: "p",
        text: "Before every release, open your critical path in at least one browser that isn't your daily driver. Safari on macOS is the most common source of layout surprises. Chrome on Android is the most common mobile failure point. You don't need to test everything in both - just the critical path, once.",
      },
      {
        type: "quote",
        text: "The bugs that embarrass you in front of clients are almost never the complex ones. They're the obvious ones that nobody checked in the browser the client actually uses.",
      },
      {
        type: "h2",
        text: "Make it easy to report bugs when you find them",
      },
      {
        type: "p",
        text: "One of the hidden costs of small-team QA is what happens to bugs you find during testing. On a larger team, there's a system - a Jira board, a GitHub repo, a dedicated Slack channel. On a small team, bugs often get filed as a mental note, a sticky, or a message to yourself that gets buried.",
      },
      {
        type: "p",
        text: "The result is that bugs you found and meant to fix never get fixed because they were never properly tracked. Three weeks later, a user hits the same issue and it feels like it came out of nowhere.",
      },
      {
        type: "p",
        text: "Whatever your team size, every bug you find should go somewhere permanent the moment you find it - with enough context to fix it later without having to recreate the mental state you were in when you spotted it. URL, browser, what you did, what you expected, what happened. A screenshot of the exact broken state. That's the minimum.",
      },
      {
        type: "h2",
        text: "Involve users earlier than feels comfortable",
      },
      {
        type: "p",
        text: "Small teams often compensate for limited internal QA by shipping to real users early. This is genuinely a good strategy - with one important condition. You need a way for those users to report what they find that doesn't require them to write an email.",
      },
      {
        type: "p",
        text: "User bug reports are almost always vague. \"The button didn't work\" tells you almost nothing. Without the URL, the browser, and a screenshot, you're starting a conversation that could take four messages before you know what you're actually dealing with. At small-team scale, that cost is significant - four messages per bug report, across ten users, is forty messages just to understand what's broken.",
      },
      {
        type: "callout",
        text: "The best user feedback mechanisms capture the context automatically. When a user clicks to report something, the tool should already know what page they were on, what browser they were using, and what it looked like - so the report is useful the moment it arrives.",
      },
      {
        type: "h2",
        text: "Pick one place where all bugs live",
      },
      {
        type: "p",
        text: "This sounds obvious but it's the thing small teams get wrong most often. Bugs end up in GitHub Issues, Notion, a shared doc, a Slack message, someone's personal to-do list - sometimes all five, depending on who found the bug and when. Nobody has a complete picture of what's broken.",
      },
      {
        type: "p",
        text: "Decide where bugs live, and make it the only place. It doesn't matter much which tool you pick. What matters is that it's one tool, everyone uses it, and it has enough structure to let you [sort bugs by priority](/blog/how-to-prioritize-bugs-a-practical-framework-for-qa-teams) and see at a glance what's been fixed and what hasn't.",
      },
      {
        type: "h2",
        text: "Automate one thing, not everything",
      },
      {
        type: "p",
        text: "Small teams often bounce between two failure modes: no automated testing at all, or a grand ambition to write a comprehensive test suite that never gets finished because there isn't enough time.",
      },
      {
        type: "p",
        text: "The better approach: automate exactly one layer, and do it well. For most small teams, that's unit tests on your business logic - the functions that calculate, transform, and validate data. These are fast to write, fast to run, and catch the class of bugs that are hardest to spot manually. Leave UI testing and integration testing to manual checks until you have the capacity to do them properly.",
      },
      {
        type: "h2",
        text: "Set a 'good enough to ship' standard and write it down",
      },
      {
        type: "p",
        text: "Without a QA team, the decision about whether something is ready to ship defaults to whoever is most confident or most tired that day. That's not a standard - it's a coin flip.",
      },
      {
        type: "p",
        text: "Write down what 'ready to ship' means for your team. It could be as simple as: the critical path works in Chrome and Safari, no regressions in the last three features shipped, no open bugs marked critical or high. That list shouldn't take more than ten minutes to check. But having it written means the decision is consistent and doesn't depend on how you're feeling on a given Thursday.",
      },
      {
        type: "h2",
        text: "The goal: ship software that works, not software that was tested perfectly",
      },
      {
        type: "p",
        text: "Small teams that build good software don't do it by running the same QA process as a hundred-person engineering organisation. They do it by being deliberate about where they look, consistent about what they track, and honest about what they're skipping and why.",
      },
      {
        type: "p",
        text: "The process described here fits in an afternoon. Critical path testing, one extra browser, a single place where bugs live, a written definition of ready to ship. That's enough to meaningfully reduce the number of things that break in production - which is the actual goal, regardless of team size.",
      },
    ],
  },
  {
    slug: "how-to-get-clients-to-report-bugs-properly",
    checklistDownload: true,
    cta: {
      heading: "Make the right report the easy report",
      body: "Clients click the broken element and add a note. Annoture captures the URL, screenshot, browser and OS for them.",
      button: "Set up client feedback",
    },
    title: "How to Get Clients to Report Bugs Properly (Without Losing Your Mind)",
    seoTitle: "How to Get Clients to Report Bugs Properly (Agency Guide)",
    seoDescription:
      "\"The website is broken\" isn't a bug report. How agencies get clients to send screenshots, URLs and clear steps, via onboarding, tooling and contracts.",
    excerpt:
      "\"The website is broken\" is not a bug report. Here's how agencies can train clients to send reports that are actually useful - and how to make the whole process almost effortless.",
    category: "Agencies",
    date: "7 September 2026",
    readTime: "7 min read",
    author: "Annoture Team",
    content: [
      {
        type: "p",
        text: "Every agency developer knows the message. It arrives at 4pm on a Friday, sometimes with a screenshot of the wrong screen, usually without one at all: \"Hey, something's not working on the site. Can you take a look?\"",
      },
      {
        type: "p",
        text: "You ask which page. They say \"the main one.\" You ask what they were trying to do. They say \"just browsing.\" You ask what browser they're on. They say \"the normal one.\" Twenty minutes later you've established that they were using Internet Explorer 11 on a work laptop running Windows 7, and the \"broken\" element is a CSS feature that hasn't been supported since 2019.",
      },
      {
        type: "p",
        text: "The problem isn't the client. The problem is that nobody told them what a useful bug report looks like - and even if someone did, filing one properly is too much friction for someone who just wants the site to work.",
      },
      {
        type: "h2",
        text: "Why clients are bad at bug reports (it's not their fault)",
      },
      {
        type: "p",
        text: "When a developer sees a bug, they instinctively think in terms of reproduction steps. What URL? What browser? What was clicked? What should have happened? What actually happened? That mental model is trained over years of debugging - it's completely invisible to someone who doesn't write software.",
      },
      {
        type: "p",
        text: "Your client isn't being lazy when they send a vague message. They genuinely don't know that \"the browser they're on\" is a relevant variable. They don't know that a screenshot of the correct state is almost useless, and that you need a screenshot of the broken state. They don't know that \"the main page\" could mean three different URLs depending on how you're navigating.",
      },
      {
        type: "p",
        text: "This means that lecturing clients about what makes a good bug report - however gently - mostly doesn't work. They'll nod, send better reports for two weeks, and then revert to \"something looks off\" by the third month of a project. Education alone doesn't solve a friction problem.",
      },
      {
        type: "h2",
        text: "What you actually need from a client report",
      },
      {
        type: "p",
        text: "Before you can fix the process, it's worth being specific about the information gap. When a client reports a bug, here's what you need to action it without any follow-up:",
      },
      {
        type: "ul",
        items: [
          "The exact URL where the problem occurred - not \"the contact page\", the full address",
          "The browser and version - Chrome? Safari? Edge? The version often matters as much as the name",
          "The device and screen size - desktop, mobile, tablet; the viewport width for layout bugs",
          "A screenshot showing the broken state - not the page in general, the specific broken element",
          "What they expected to happen and what actually happened - the gap between those two things is the bug",
          "Steps to reproduce - ideally numbered, so you can follow them exactly",
        ],
      },
      {
        type: "p",
        text: "Most client reports contain one or two of these. The rest get collected through follow-up messages - one question per email, one email per day, across a week. By the time you have enough to open DevTools, you've sent six messages and the client has started wondering if you're actually working on it.",
      },
      {
        type: "h2",
        text: "The real cost of back-and-forth bug reporting",
      },
      {
        type: "p",
        text: "The friction isn't just annoying - it's expensive. Consider a mid-sized agency with ten active client projects. Each project generates an average of five client bug reports a month. If each report requires an average of three follow-up exchanges before it's actionable, that's 150 client messages per month just to gather information that should have been in the original report.",
      },
      {
        type: "quote",
        text: "You're not billing for that time. You're not supposed to be. But someone is doing it - which means it's either eating into project margins or eating into someone's evening.",
      },
      {
        type: "p",
        text: "There's also a subtler cost: the delay. A bug reported on Monday that requires three rounds of clarification might not be actionable until Thursday. By then the client has chased twice and started to wonder whether you're responsive. The bug itself was probably fixable in twenty minutes - the process around it cost four days.",
      },
      {
        type: "h2",
        text: "The onboarding approach: set expectations before they report anything",
      },
      {
        type: "p",
        text: "The best time to establish how clients report bugs is during project onboarding - before any bugs have been found, before any frustration has built up, while the relationship is fresh and the client is receptive.",
      },
      {
        type: "p",
        text: "A short \"how to report an issue\" section in your onboarding document does more than any amount of after-the-fact coaching. Keep it simple: a bulleted list of the five things to include in a report, a link to whatever tool you use for bug tracking, and a note on what happens after they report something (so they know it's been received).",
      },
      {
        type: "p",
        text: "This doesn't solve the problem completely - clients still forget, still send vague messages, still report bugs via WhatsApp at 9pm - but it establishes a shared reference point. \"As we covered in the onboarding, it would really help if you could include the URL and a screenshot\" lands very differently than saying it for the first time after a frustrating exchange.",
      },
      {
        type: "h2",
        text: "The tool approach: make the right thing the easy thing",
      },
      {
        type: "p",
        text: "Education sets expectations. Tools actually change behaviour. And the behaviour change you want is this: when a client sees something wrong on a site, the fastest path from \"noticing the bug\" to \"you knowing about it\" should automatically include all the context you need.",
      },
      {
        type: "p",
        text: "This is where a browser extension changes the dynamic entirely. Instead of asking a client to open a new tab, find your project management tool, create a new issue, remember to include the URL, take a screenshot separately, attach it, write a description - all while already frustrated by something that's broken - you give them a single button to click.",
      },
      {
        type: "p",
        text: "They click the extension, type a short description of what's wrong, and submit. The URL they're on, the browser they're using, the operating system, the viewport size, and a screenshot of the current state are captured automatically. The report lands on your board, already organised, with everything you need. No follow-up required.",
      },
      {
        type: "callout",
        text: "When capturing context is automatic, the bar for a client to file a complete report drops to almost nothing. They describe what's wrong. The tool handles the rest.",
      },
      {
        type: "h2",
        text: "What to do about the annotation problem",
      },
      {
        type: "p",
        text: "Screenshots are more useful when the problem is marked. A screenshot of a checkout page tells you something is wrong on the checkout page. A screenshot with a red circle on the broken button tells you exactly what to look at.",
      },
      {
        type: "p",
        text: "Asking clients to annotate screenshots is, in practice, asking them to take a screenshot, open an image editor, draw on it, save it, and attach it. Almost none of them will. The ones who try will send you an image annotated with the wrong tool, saved at the wrong size, with the arrow pointing at the wrong thing.",
      },
      {
        type: "p",
        text: "The better solution is to give clients an annotation interface that's built into the reporting flow. Click to place a marker, drag to highlight - two seconds of effort that makes the screenshot dramatically more useful. When annotation is that easy, clients actually do it.",
      },
      {
        type: "h2",
        text: "The status update problem",
      },
      {
        type: "p",
        text: "One of the underappreciated causes of vague client bug reports is that clients don't trust the reports they've already sent. They've filed three things in your project management tool and never heard what happened to them. So the next time they see something wrong, they send you a Slack message instead - because that at least gets a response.",
      },
      {
        type: "p",
        text: "A visible bug board - one the client can actually see, showing the status of their reported issues - changes this dynamic. When clients can see that their reports have been received, triaged, and moved to \"in progress\" or \"fixed,\" they trust the process. They stop chasing via Slack. They stop duplicating reports. They file through the proper channel because they can see it works.",
      },
      {
        type: "quote",
        text: "The best client bug report process isn't one where clients report less - it's one where they report more, through the right channel, in a way that's useful.",
      },
      {
        type: "h2",
        text: "Handling the reports that arrive anyway",
      },
      {
        type: "p",
        text: "Even with a perfect process in place, some clients will always report via email or WhatsApp. That's fine - the goal is not to eliminate informal reports, it's to reduce the information gap when they arrive.",
      },
      {
        type: "p",
        text: "For these cases, a simple reply template saves time: \"Thanks for flagging this. To help me look into it, could you share: (1) the URL where you saw this, (2) which browser you were using, and (3) a screenshot of the issue if you can?\" Copy-paste, sent in ten seconds, gets you the three things that resolve 80% of the ambiguity.",
      },
      {
        type: "p",
        text: "Better still: once you have the URL and browser, you can often reproduce the issue yourself and file a proper report internally. The client message becomes a trigger, and the actual report is filed properly. This means your records are complete even when the client's process isn't.",
      },
      {
        type: "h2",
        text: "Making it part of the contract",
      },
      {
        type: "p",
        text: "For agencies that want to be more formal about it: add a brief \"bug reporting procedure\" clause to your maintenance and support contracts. Not a legal treatise - two sentences describing the tool clients should use and the information required for a bug to enter the queue. This sets the expectation in the place where clients actually pay attention to process: the contract they've signed.",
      },
      {
        type: "p",
        text: "It also gives you a professional basis for saying, when a vague report arrives, \"as per our agreed process, we'd need a bit more information to look into this.\" Not rude, not dismissive - just professional. The contract said this.",
      },
      {
        type: "h2",
        text: "The outcome worth aiming for",
      },
      {
        type: "p",
        text: "A well-run client bug reporting process isn't one where clients send perfect reports from memory. It's one where the tool does the work, the client barely has to think, and the report that lands on your board already has everything you need.",
      },
      {
        type: "p",
        text: "When that's working, the back-and-forth disappears. The Friday afternoon panic messages disappear. The \"did you get my email?\" follow-ups disappear. What's left is a clean signal - a board of real, actionable issues, each with the context to fix it - and a client relationship that isn't strained by a process that was always too hard for them.",
      },
    ],
  },
  {
    slug: "the-pre-launch-qa-checklist-every-team-needs",
    checklistDownload: true,
    cta: {
      heading: "Log every issue from this checklist in one place",
      body: "Capture bugs in one click as you work through each section, then track them to fixed on a shared Kanban board.",
      button: "Start your launch board",
    },
    title: "The Pre-Launch QA Checklist Every Team Needs (And Most Don't Have)",
    seoTitle: "Pre-Launch QA Checklist: 10 Areas to Test Before Go-Live",
    seoDescription:
      "A website launch QA checklist covering critical paths, cross-browser, responsive, forms, emails, edge cases, performance, security and post-release checks.",
    excerpt:
      "Most launch bugs aren't surprising - they're predictable. Here's the checklist that catches them before your users do, whether you have a QA team or not.",
    category: "QA Best Practices",
    date: "8 September 2026",
    readTime: "8 min read",
    author: "Annoture Team",
    content: [
      {
        type: "p",
        text: "Every team that has shipped a broken release can tell you the same story. The bug that made it to production wasn't mysterious - it was something that would have been caught in ten minutes if anyone had looked. The checkout button that didn't work on mobile. The form that cleared itself when the page scrolled. The email that went out with a broken link.",
      },
      {
        type: "p",
        text: "The problem isn't that teams don't care about quality. It's that there's no agreed, written list of what to check before every release. Checks happen in people's heads, inconsistently, and the things that get missed are always the same categories of things.",
      },
      {
        type: "p",
        text: "This checklist is designed to be used before every significant release - not just major versions. Print it, paste it into your wiki, or run through it in your task management tool. The goal is that every check on this list gets done by someone before code reaches your users.",
      },
      {
        type: "h2",
        text: "Section 1 - The critical path",
      },
      {
        type: "p",
        text: "Before anything else, walk through the core flows a user would take on their first day. These are the paths that, if broken, make everything else irrelevant.",
      },
      {
        type: "ul",
        items: [
          "Sign up - create a new account from scratch and complete the full onboarding flow",
          "Log in - sign in with an existing account, including password reset",
          "The core action - whatever your product does, do it end-to-end as a new user would",
          "Upgrade or purchase - if there is a payment flow, run it in test mode with a test card",
          "Log out - confirm the session clears and the user is properly redirected",
          "Delete or cancel - if users can delete their account or cancel a subscription, test that it works cleanly",
        ],
      },
      {
        type: "p",
        text: "Each of these should work without any prior knowledge of the app. If you need to know something about the system to make a flow work, a new user will hit that wall.",
      },
      {
        type: "h2",
        text: "Section 2 - Cross-browser and cross-device",
      },
      {
        type: "p",
        text: "Browser differences account for a disproportionate share of launch bugs. A layout that looks perfect in Chrome can collapse in Safari. A JavaScript interaction that works in Firefox can silently fail in Edge. You don't need to test everything in every browser - but you do need to test the critical path in each of the main ones.",
      },
      {
        type: "ul",
        items: [
          "Chrome - latest stable release",
          "Safari - latest stable release on macOS (and iOS if you have mobile users)",
          "Firefox - latest stable release",
          "Edge - if any of your users are likely to be on Windows corporate environments",
          "Mobile Chrome on Android - the most common mobile browser globally",
          "Mobile Safari on iOS - the most common mobile browser among iPhone users",
        ],
      },
      {
        type: "quote",
        text: "Safari is responsible for the majority of cross-browser bugs in web applications. If you only have time for one additional browser beyond your development browser, make it Safari.",
      },
      {
        type: "p",
        text: "For each browser, at minimum: can the user complete the critical path? Does the layout break at any point? Are there any console errors on the main pages?",
      },
      {
        type: "h2",
        text: "Section 3 - Responsive and viewport",
      },
      {
        type: "p",
        text: "Test at three viewport widths before every release. Not full device testing - just the widths that expose the most common layout failures.",
      },
      {
        type: "ul",
        items: [
          "360px - the smallest common Android viewport, where things most often break",
          "768px - the tablet breakpoint, where many layouts transition awkwardly",
          "1440px - a common desktop monitor width, where wide layouts sometimes over-extend",
        ],
      },
      {
        type: "p",
        text: "At each width, check: does the navigation collapse correctly? Does text overflow its container? Are buttons and inputs large enough to tap on mobile? Does any content disappear off screen?",
      },
      {
        type: "callout",
        text: "DevTools device emulation is not a substitute for testing on a real device - but it catches 80% of layout issues in a fraction of the time. Use it for every release; use a real device for major ones.",
      },
      {
        type: "h2",
        text: "Section 4 - Forms and data entry",
      },
      {
        type: "p",
        text: "Forms fail in predictable ways, and almost all of them are caught by a structured check rather than exploratory testing.",
      },
      {
        type: "ul",
        items: [
          "Required field validation - submit each form with required fields empty and confirm the error messages appear and are readable",
          "Invalid format validation - submit an invalid email, a too-short password, a phone number with letters",
          "Character limits - paste a very long string into every text input and confirm it doesn't break the layout or the database write",
          "Special characters - try names with apostrophes, addresses with commas, inputs with angle brackets or quotes",
          "Double submission - click the submit button twice quickly and confirm the form doesn't submit twice",
          "Back button after submission - go back in the browser after submitting a form and confirm it doesn't resubmit",
          "Autofill - check that browser autofill populates the correct fields and doesn't cause validation to fail",
        ],
      },
      {
        type: "h2",
        text: "Section 5 - Emails and notifications",
      },
      {
        type: "p",
        text: "Email bugs are particularly painful because by the time you discover them, they've already gone to real users. Check every triggered email before launch.",
      },
      {
        type: "ul",
        items: [
          "Welcome email - does it send on signup? Does it render correctly in Gmail and Outlook?",
          "Password reset - does the link work and expire after use?",
          "Verification emails - does the verification link actually verify the account?",
          "Notification emails - do they send at the right time and contain the right information?",
          "Email links - click every link in every email and confirm they go to the right page",
          "Unsubscribe - does clicking unsubscribe actually stop emails?",
          "From name and address - are these set correctly and not defaulting to a test value?",
        ],
      },
      {
        type: "h2",
        text: "Section 6 - Error states and edge cases",
      },
      {
        type: "p",
        text: "The happy path works. It's the error paths that tend to be untested - and that users hit regularly.",
      },
      {
        type: "ul",
        items: [
          "404 pages - navigate to a URL that doesn't exist and confirm there is a useful 404 page",
          "Empty states - what does the dashboard look like for a brand new user with no data?",
          "Network failure - disconnect briefly while submitting a form and confirm the error is handled gracefully",
          "Session expiry - what happens when a logged-in user's session expires? Are they redirected cleanly to login?",
          "Duplicate actions - try creating the same resource twice and confirm there is a useful error, not a crash",
          "Long content - add a very long team name, a very long post title, and check nothing overflows",
        ],
      },
      {
        type: "h2",
        text: "Section 7 - Performance and load",
      },
      {
        type: "p",
        text: "You don't need a load testing suite for this. A few quick checks before launch catch the most common performance regressions.",
      },
      {
        type: "ul",
        items: [
          "Page load time - run your main marketing page through PageSpeed Insights and confirm the score hasn't dropped significantly since the last release",
          "Images - are all images optimised? Are any new images accidentally served at full resolution?",
          "Console errors - open the browser console on each main page and confirm there are no red errors",
          "Network tab - look for any requests returning 4xx or 5xx status codes on page load",
          "Large files - check that no new JavaScript bundles have been accidentally included that significantly increase bundle size",
        ],
      },
      {
        type: "h2",
        text: "Section 8 - Security basics",
      },
      {
        type: "p",
        text: "These aren't a substitute for a security audit, but they catch the most common oversights.",
      },
      {
        type: "ul",
        items: [
          "Auth-gated routes - visit a page that requires login while logged out and confirm you are redirected",
          "Other users' data - if users have private data, confirm that navigating directly to another user's resource URL returns an error rather than showing their data",
          "HTTPS - confirm the production URL redirects from http to https and does not serve content over plain http",
          "Sensitive data in URLs - confirm that passwords, tokens, and API keys are not appearing in URL query parameters",
          "Cookie flags - if your auth uses cookies, confirm they are HttpOnly and Secure in production",
        ],
      },
      {
        type: "h2",
        text: "Section 9 - Content and copy",
      },
      {
        type: "p",
        text: "Content bugs are the ones users screenshot and post on social media. They're also among the easiest to catch.",
      },
      {
        type: "ul",
        items: [
          "Placeholder text - search for 'Lorem ipsum', 'TODO', 'TBD', 'PLACEHOLDER', '[insert', and 'your company name' across the live build",
          "Broken images - look for any missing images, alt text on a white background, or incorrectly sized images",
          "Old pricing - if you've changed pricing, confirm the old prices don't appear anywhere",
          "Spelling and grammar on new content - run new copy through a spellchecker before it goes live",
          "Legal pages - confirm privacy policy, terms, and cookie policy are present and up to date",
          "Page titles and meta descriptions - check that new pages have appropriate titles and descriptions set",
        ],
      },
      {
        type: "h2",
        text: "Section 10 - Post-release checks",
      },
      {
        type: "p",
        text: "The checklist doesn't end at deployment. A brief check immediately after release catches deployment-specific issues that don't show up in staging. When something does turn up, a shared [bug prioritization framework](/blog/how-to-prioritize-bugs-a-practical-framework-for-qa-teams) decides whether it's a same-day hotfix or can wait for the next release.",
      },
      {
        type: "ul",
        items: [
          "Smoke test the critical path on production - not staging, the actual live URL",
          "Check error monitoring - look at Sentry or your equivalent for any new errors in the first 15 minutes",
          "Check analytics - confirm your page view events are firing and session counts look normal",
          "Test any third-party integrations on production - they sometimes behave differently with production API keys",
        ],
      },
      {
        type: "h2",
        text: "Making the checklist stick",
      },
      {
        type: "p",
        text: "The hardest part of a pre-launch checklist is not writing it - it's running it consistently under time pressure. When a release is delayed and the team is anxious to ship, the checklist is the first thing that gets skipped.",
      },
      {
        type: "p",
        text: "Two things help with this. First, make the checklist shorter than you think it should be. The right pre-launch checklist for most teams is not this entire document - it's eight to twelve items that cover your specific critical paths and your historically common failure modes. Start with the full list, identify the checks that have caught bugs in your past releases, and keep those. Remove the rest.",
      },
      {
        type: "p",
        text: "Second, make running the checklist fast. Most of the time spent on a checklist is not the checking itself - it's the reporting. If a tester finds a bug and has to copy the URL, note the browser, take a screenshot, open your task tool, create an issue, paste everything in and write a description, that's five minutes per bug. Multiply by ten bugs across a release check and you've added an hour to the process. When reporting is fast - a single click that captures everything automatically - the checklist gets run because it doesn't feel like a burden.",
      },
      {
        type: "p",
        text: "A pre-launch checklist that takes 20 minutes to run and captures everything it finds is a better investment than any number of post-launch hotfixes. The bugs on this list are not the exotic ones. They are the predictable ones - the ones that have been shipping to production for years because nobody had a written agreement about what to check before the deploy button was pressed.",
      },
    ],
  },
  {
    slug: "how-qa-teams-organize-a-bug-backlog-and-retesting",
    checklistDownload: true,
    cta: {
      heading: "A backlog that organizes itself",
      body: "Every Annoture capture lands in Backlog with a severity, a screenshot and full technical context, ready to triage and retest.",
      button: "Try it free",
    },
    title: "How QA Teams Organize a Bug Backlog (And Actually Get Retesting Done)",
    seoTitle: "How QA Teams Organize a Bug Backlog and Retesting",
    seoDescription: "A simple system for organizing a bug backlog: clear statuses, a weekly triage, a retest queue developers can't skip, and rules for closing old bugs.",
    excerpt: "Most bug backlogs aren't a list of work - they're a graveyard. Here's how QA teams keep the backlog small, triaged and moving, and make sure every fix actually gets retested.",
    category: "Team & Process",
    date: "29 November 2026",
    readTime: "7 min read",
    author: "Annoture Team",
    content: [
      {
        type: "p",
        text: "Ask a QA team how many open bugs they have and you'll usually get a pause, then a guess. Ask how many of those have been fixed but never retested and the pause gets longer. That's not a people problem. It's what happens to any backlog without a few simple rules about how bugs come in, move through and leave.",
      },
      {
        type: "p",
        text: "This guide covers the system most well-run QA teams converge on: a small number of clear statuses, a short regular triage, a retest step that can't be skipped, and an honest policy for closing bugs nobody is going to fix.",
      },
      {
        type: "h2",
        text: "Why bug backlogs turn into graveyards",
      },
      {
        type: "p",
        text: "Backlogs rarely get messy all at once. They decay in a predictable way:",
      },
      {
        type: "ul",
        items: [
          "Bugs arrive from five places - Slack, email, client calls, testers, developers - and only some of them get logged properly",
          "Reports are missing the URL, browser or steps, so they sit untouched because nobody can reproduce them",
          "Nothing is ever closed without being fixed, so the list only grows",
          "\"Fixed\" means \"a developer merged something\", not \"someone checked it works\"",
          "Priority was set once, on the day the bug was filed, and never revisited",
        ],
      },
      {
        type: "p",
        text: "Each of these is small on its own. Together they produce a backlog of 300 items where nobody trusts the list, so the team works from memory and Slack instead. The fix is to deal with each cause directly.",
      },
      {
        type: "h2",
        text: "Step 1: Get every bug into one place, with context",
      },
      {
        type: "p",
        text: "You can't organize a backlog that's spread across tools. Pick one board where every bug lives and make it the only official place. A bug mentioned in Slack doesn't exist until it's on the board.",
      },
      {
        type: "p",
        text: "Just as important is what each bug arrives with. A report that says \"checkout is broken\" will sit in the backlog forever because nobody can act on it. At minimum, every bug needs:",
      },
      {
        type: "ul",
        items: [
          "The exact page URL",
          "Browser, operating system and screen size",
          "A screenshot of the broken state",
          "What the person did, what they expected and what actually happened",
          "A severity level",
        ],
      },
      {
        type: "p",
        text: "If reporters have to type all of that by hand, they won't. This is the single biggest reason bugs stall: they're [missing the context a developer needs](/blog/why-bug-reports-slow-down-development) to start work. Tools that capture the technical details automatically remove the problem at the source.",
      },
      {
        type: "h2",
        text: "Step 2: Use a few statuses that mean one thing each",
      },
      {
        type: "p",
        text: "Many teams have too many statuses, and the result is that nobody agrees on what any of them mean. Four or five is enough for most teams, as long as each one has a clear rule for entering and leaving it.",
      },
      {
        type: "table",
        headers: [
          "Status",
          "What it means",
          "Who moves it out",
        ],
        rows: [
          [
            "Backlog",
            "Logged and triaged, not started",
            "Developer, when they pick it up",
          ],
          [
            "In Progress",
            "A developer is actively working on it",
            "Developer, when a fix is deployed to a test environment",
          ],
          [
            "In Review",
            "Fixed, waiting for QA to retest",
            "QA, after retesting",
          ],
          [
            "Done",
            "Retested and confirmed fixed",
            "Nobody - it's finished",
          ],
        ],
      },
      {
        type: "p",
        text: "The important rule is in the third row. A developer can move a bug to In Review, but only QA (or whoever reported it) can move it to Done. That one rule is what makes retesting happen, and we'll come back to it below.",
      },
      {
        type: "p",
        text: "Some teams add a \"Needs info\" status for bugs that can't be reproduced yet. That's fine, but give it a time limit. A bug that has needed info for two weeks should be closed, not left to rot.",
      },
      {
        type: "h2",
        text: "Step 3: Triage regularly, not when it gets bad",
      },
      {
        type: "p",
        text: "Triage is the short, regular review where new bugs get checked, given a priority and assigned. Teams that skip it end up doing one painful \"backlog cleanup\" a quarter instead of ten minutes a week.",
      },
      {
        type: "p",
        text: "A good triage session is short and has a fixed agenda:",
      },
      {
        type: "ol",
        items: [
          "Review every bug logged since the last session",
          "Check each one is reproducible and has the context it needs - send it back if not",
          "Set severity and priority",
          "Assign an owner, or explicitly leave it unassigned in Backlog",
          "Look at anything that's been In Progress or In Review for more than a week and ask why",
        ],
      },
      {
        type: "p",
        text: "Severity describes how bad the bug is. Priority describes how soon you'll fix it. They're related but not the same, and keeping them separate is what makes triage fast. Our [bug prioritization framework](/blog/how-to-prioritize-bugs-a-practical-framework-for-qa-teams) goes into how to set both consistently.",
      },
      {
        type: "callout",
        text: "Anything critical - data loss, a security issue, a broken checkout or login - skips the queue entirely. It gets fixed now, not at the next triage.",
      },
      {
        type: "h2",
        text: "Step 4: Make retesting a step, not an afterthought",
      },
      {
        type: "p",
        text: "Retesting is where most backlogs quietly fail. A developer fixes a bug, marks it done and moves on. Nobody checks the fix in the browser where the bug was found. Two weeks later the client reports the same bug again, and now it looks like the team can't fix anything.",
      },
      {
        type: "p",
        text: "The answer is to treat retesting as its own stage on the board, with its own owner.",
      },
      {
        type: "h3",
        text: "Give retesting its own column",
      },
      {
        type: "p",
        text: "When a fix is deployed to a test or staging environment, the developer moves the bug to In Review rather than Done. That column becomes the QA team's retest queue. Anyone can see at a glance how many fixes are waiting to be checked.",
      },
      {
        type: "h3",
        text: "Retest against the original report",
      },
      {
        type: "p",
        text: "The person retesting should reproduce the original steps, on the same page, in the same browser and screen size the bug was reported in. This is why capturing the environment up front matters: if the original report says Safari on a 390px-wide screen, retesting in Chrome on a desktop proves nothing.",
      },
      {
        type: "h3",
        text: "Check the area around the fix",
      },
      {
        type: "p",
        text: "A fix can break something nearby. A quick check of the surrounding flow - the rest of the form, the next step in checkout, the same component on other pages - catches most regressions without needing a full test cycle.",
      },
      {
        type: "h3",
        text: "Reopen, don't duplicate",
      },
      {
        type: "p",
        text: "If the retest fails, move the original bug back to In Progress with a comment and a new screenshot showing what's still wrong. Don't file a new bug. Keeping the history in one place shows the developer exactly what was tried and why it didn't work.",
      },
      {
        type: "h3",
        text: "Batch retests by release",
      },
      {
        type: "p",
        text: "Most teams retest in two rhythms: critical fixes are checked as soon as they're deployed, and everything else is retested as a batch before each release. Pairing the batch retest with a [pre-launch QA checklist](/blog/the-pre-launch-qa-checklist-every-team-needs) means the release gets checked as a whole, not just bug by bug.",
      },
      {
        type: "h2",
        text: "Step 5: Close bugs you're never going to fix",
      },
      {
        type: "p",
        text: "This is the step teams resist most, and the one that makes the biggest difference to how usable the backlog feels. Some bugs will never be fixed: they're too minor, the feature is being replaced, or nobody can reproduce them. Leaving them open doesn't make them more likely to be fixed. It just hides the bugs that matter.",
      },
      {
        type: "p",
        text: "Agree on a simple policy and apply it at triage:",
      },
      {
        type: "ul",
        items: [
          "Can't reproduce after two attempts and no reply from the reporter in two weeks: close it",
          "Low severity and untouched for 90 days: close it, with a note saying why",
          "Duplicate of another bug: close it and link to the original",
          "Belongs to a feature that's being rebuilt: close it and mention it in the rebuild ticket",
        ],
      },
      {
        type: "p",
        text: "Closing a bug isn't the same as pretending it doesn't exist. If it really matters, someone will report it again - and next time it'll arrive with fresh context.",
      },
      {
        type: "h2",
        text: "Step 6: Watch a few numbers",
      },
      {
        type: "p",
        text: "You don't need a dashboard full of charts. Three numbers tell you whether the backlog is healthy:",
      },
      {
        type: "ul",
        items: [
          "Open bugs by severity - is the number of critical and high bugs going up or down?",
          "Time in In Review - if fixes wait more than a few days to be retested, QA is the bottleneck",
          "Reopen rate - if more than one in five retests fail, fixes are being rushed or reports aren't clear enough",
        ],
      },
      {
        type: "p",
        text: "Check them at the start of each triage. If one of them is moving the wrong way, that's the agenda for the week.",
      },
      {
        type: "h2",
        text: "A backlog you can trust",
      },
      {
        type: "p",
        text: "A well-organized bug backlog isn't a perfect one. It's one where every item has the context to be worked on, every status means something, every fix gets checked and anything that won't be fixed is closed honestly. When the board reflects reality, the team stops working from memory and Slack - and that's when bugs start getting fixed faster.",
      },
      {
        type: "p",
        text: "If your team is still collecting bug reports by hand, start there. [Capturing the technical context automatically](/use-cases/bug-reporting) removes most of the reasons bugs stall before triage even begins.",
      },
    ],
    faqs: [
      {
        question: "How do QA teams organize a bug backlog?",
        answer: "Most QA teams keep every bug on one board with a small set of statuses - typically Backlog, In Progress, In Review and Done. New bugs are triaged regularly, given a severity and priority, and assigned an owner. Bugs that can't be reproduced or won't be fixed are closed, so the backlog only contains real, actionable work.",
      },
      {
        question: "What is the retesting step in QA?",
        answer: "Retesting is when QA checks that a bug marked as fixed is actually fixed. The tester repeats the original steps on the same page, browser and screen size the bug was reported in. If it passes, the bug moves to Done. If it fails, it's reopened with a comment and a new screenshot.",
      },
      {
        question: "Who should move a bug to Done?",
        answer: "Whoever retests it - usually QA or the person who reported the bug, not the developer who fixed it. Developers move fixed bugs to a review or retest column. Separating the two roles is what makes sure every fix is checked before it's closed.",
      },
      {
        question: "How often should a bug backlog be triaged?",
        answer: "Most teams triage new bugs once a week or once per sprint, in a session of 10 to 20 minutes. Critical issues like data loss, security problems or broken checkout or login skip triage and are handled immediately.",
      },
      {
        question: "When should you close a bug without fixing it?",
        answer: "Close bugs that can't be reproduced after a couple of attempts, low-severity bugs that have been untouched for around 90 days, duplicates, and bugs in features that are being replaced. Add a short note explaining why so the decision is clear if the bug comes up again.",
      },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}
