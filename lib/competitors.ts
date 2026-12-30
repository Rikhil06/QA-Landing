// Competitor facts are taken from each vendor's own pricing page. Re-check them
// and update `pricingCheckedOn` whenever this file changes: comparison claims
// about other companies must stay accurate.

export type ComparisonRow = { label: string; competitor: string; annoture: string };
export type FeatureRow = { label: string; competitor: boolean; annoture: boolean; note?: string };

// Text fields may contain inline links written as [label](/path).
export type Competitor = {
  slug: string;              // URL: /compare/<slug>
  name: string;
  pricingUrl: string;
  pricingCheckedOn: string;  // display date, e.g. "17 September 2026"
  seoTitle: string;
  seoDescription: string;
  heading: string;
  subheading: string;
  chooseAnnoture: string[];
  chooseCompetitor: string[];
  pricing: ComparisonRow[];
  features: FeatureRow[];
  switchSteps: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
};

// Annoture's own plans (see components/Pricing.tsx).
export const annoturePlans = {
  free: "Free forever: 3 projects, 5 members, 100 screenshots/month, 7-day retention",
  starter: "£15/mo (£12/mo billed yearly), 10 members",
  team: "£39/mo (£31/mo billed yearly), unlimited members",
};

const switchSteps = [
  {
    title: "Install the Chrome extension",
    description:
      "Add Annoture from the Chrome Web Store and create a free account. No card needed.",
  },
  {
    title: "Create a project and invite your team",
    description:
      "Add the site you're testing as a project and invite up to 5 teammates on the free plan.",
  },
  {
    title: "Connect GitHub or Jira (optional)",
    description:
      "If your developers work in GitHub or Jira, connect it so every captured bug is filed there automatically.",
  },
  {
    title: "Run both tools side by side for a sprint",
    description:
      "Capture new bugs in Annoture while you finish open items in your current tool, then switch over once the backlog is clear.",
  },
];

export const competitors: Competitor[] = [
  {
    slug: "bugherd-alternative",
    name: "BugHerd",
    pricingUrl: "https://bugherd.com/pricing",
    pricingCheckedOn: "30 December 2026",
    seoTitle: "BugHerd Alternative with a Free Plan",
    seoDescription:
      "Looking for a BugHerd alternative? Annoture is a visual bug capture tool with a free-forever plan, a built-in Kanban board, and paid plans from £15/month. See an honest side-by-side comparison.",
    heading: "The BugHerd alternative with a free plan",
    subheading:
      "BugHerd and Annoture both capture visual bug reports and track them on a Kanban board. The difference is price: BugHerd starts at $50/month, while Annoture has a free plan that never expires and paid plans from £15/month.",
    chooseAnnoture: [
      "You want a free plan to use indefinitely, not a time-limited trial.",
      "Your team is small and $50/month for 5 members is hard to justify.",
      "Your testing is mainly on live websites and web apps in Chrome.",
      "You want Jira or GitHub integration without upgrading: both are on Annoture's free plan, while BugHerd's Jira integration starts on its $150/month Premium plan.",
    ],
    chooseCompetitor: [
      "You collect feedback from lots of clients: BugHerd includes unlimited guest users on every plan.",
      "You need feedback on Figma files, PDFs, or images as well as websites.",
      "You rely on integrations Annoture doesn't offer yet, such as Trello, Slack, or Microsoft Teams.",
      "You want video feedback built in.",
    ],
    pricing: [
      { label: "Free plan", competitor: "No, free trial only", annoture: "Yes, free forever" },
      { label: "Entry paid plan", competitor: "Standard: $50/mo ($42/mo billed yearly)", annoture: "Starter: £15/mo (£12/mo billed yearly)" },
      { label: "Members on entry plan", competitor: "5", annoture: "10" },
      { label: "Next plan up", competitor: "Studio: $80/mo, 10 members", annoture: "Team: £39/mo, unlimited members" },
      { label: "Guest / client users", competitor: "Unlimited on every plan", annoture: "Client-specific boards on the Agency plan" },
      { label: "Jira integration", competitor: "Premium plan ($150/mo) and above", annoture: "Included on the free plan" },
    ],
    features: [
      { label: "One-click visual bug capture", competitor: true, annoture: true },
      { label: "Screenshot with technical details (URL, browser, OS)", competitor: true, annoture: true },
      { label: "Built-in Kanban board", competitor: true, annoture: true },
      { label: "Chrome extension", competitor: true, annoture: true },
      { label: "Free plan with no time limit", competitor: false, annoture: true },
      { label: "GitHub integration", competitor: true, annoture: true },
      { label: "Jira integration on the entry plan", competitor: false, annoture: true, note: "BugHerd includes Jira from its Premium plan. Annoture includes it on the free plan." },
      { label: "Feedback on Figma, PDF, and image files", competitor: true, annoture: false },
      { label: "Video feedback", competitor: true, annoture: false },
      { label: "Slack and Microsoft Teams integrations", competitor: true, annoture: false, note: "Annoture's Slack integration is coming soon." },
    ],
    switchSteps,
    faqs: [
      {
        question: "Is there a free alternative to BugHerd?",
        answer:
          "Yes. Annoture has a free-forever plan with 3 projects, 5 team members, 100 screenshots a month, and 7-day retention. BugHerd offers a free trial, but no permanent free plan.",
      },
      {
        question: "How much does BugHerd cost compared to Annoture?",
        answer:
          "BugHerd's Standard plan is $50/month ($42/month billed yearly) for 5 members, and Studio is $80/month for 10 members. Annoture's Starter plan is £15/month (£12/month billed yearly) for 10 members, and Team is £39/month with unlimited members. BugHerd prices are in US dollars and Annoture's are in pounds.",
      },
      {
        question: "Does Annoture have a Kanban board like BugHerd?",
        answer:
          "Yes. Both tools include a built-in Kanban board, so captured bugs can be tracked and moved through your workflow without a separate project management tool.",
      },
      {
        question: "What does BugHerd do that Annoture doesn't?",
        answer:
          "BugHerd includes unlimited guest users on every plan, feedback on Figma files, PDFs, and images, video feedback, and a wider range of integrations including Trello, Slack, and Microsoft Teams. If those are central to how you work, BugHerd may be the better fit.",
      },
      {
        question: "Can I move from BugHerd to Annoture?",
        answer:
          "Yes. Install the Annoture Chrome extension, create a project for your site, and invite your team. Most teams capture new bugs in Annoture while they close out open items in BugHerd, then switch fully once that backlog is clear.",
      },
    ],
  },
  {
    slug: "marker-io-alternative",
    name: "Marker.io",
    pricingUrl: "https://marker.io/pricing",
    pricingCheckedOn: "30 December 2026",
    seoTitle: "Marker.io Alternative with a Built-in Board",
    seoDescription:
      "Looking for a Marker.io alternative? Annoture captures visual bug reports and tracks them on its own Kanban board, with a free-forever plan and paid plans from £15/month. See an honest comparison.",
    heading: "The Marker.io alternative with its own bug board",
    subheading:
      "Marker.io captures bug reports and sends them into tools like Jira, Trello, or Asana. Annoture captures the same kind of report and tracks it on a built-in Kanban board, with a free plan that never expires.",
    chooseAnnoture: [
      "You want to capture and track bugs in one tool, without setting up a separate project management tool.",
      "You want a free plan to use indefinitely, not a 15-day trial.",
      "You need more than 3 users without jumping to a higher tier.",
      "You want console errors captured with every report.",
      "You want Jira integration without upgrading: it's on Annoture's free plan, while Marker.io lists Jira from its Team plan.",
    ],
    chooseCompetitor: [
      "You need session replay attached to bug reports today (Marker.io Team plan and above). Screen recording is coming soon to Annoture.",
      "Your team already manages all work in a tool like Asana, ClickUp, Linear, or Azure DevOps.",
      "You need a very wide range of integrations, including Zendesk and Intercom on the Business plan.",
    ],
    pricing: [
      { label: "Free plan", competitor: "No, 15-day free trial", annoture: "Yes, free forever" },
      { label: "Entry paid plan", competitor: "Starter: $59/mo ($39/mo billed yearly)", annoture: "Starter: £15/mo (£12/mo billed yearly)" },
      { label: "Users on entry plan", competitor: "3", annoture: "10" },
      { label: "Next plan up", competitor: "Team: $199/mo ($149/mo billed yearly), 15 users", annoture: "Team: £39/mo, unlimited members" },
      { label: "Where bugs are tracked", competitor: "In your external tool (Jira, Trello, Asana…)", annoture: "Built-in Kanban board, plus GitHub or Jira" },
      { label: "Jira integration", competitor: "Team plan and above", annoture: "Included on the free plan" },
      { label: "Console logs", competitor: "Team plan and above", annoture: "Console errors captured automatically" },
      { label: "Session replay / screen recording", competitor: "Team plan and above", annoture: "Screen recording coming soon" },
    ],
    features: [
      { label: "One-click visual bug capture", competitor: true, annoture: true },
      { label: "Screenshot with environment details", competitor: true, annoture: true },
      { label: "Built-in Kanban board", competitor: false, annoture: true },
      { label: "Free plan with no time limit", competitor: false, annoture: true },
      { label: "GitHub integration", competitor: true, annoture: true },
      { label: "Jira integration", competitor: true, annoture: true, note: "Marker.io lists Jira from its Team plan. Annoture includes it on the free plan." },
      { label: "Console error capture", competitor: true, annoture: true, note: "Marker.io Team plan and above." },
      { label: "Session replay", competitor: true, annoture: false, note: "Marker.io Team plan and above. Screen recording is coming soon to Annoture." },
    ],
    switchSteps,
    faqs: [
      {
        question: "Is there a free alternative to Marker.io?",
        answer:
          "Yes. Annoture has a free-forever plan with 3 projects, 5 team members, 100 screenshots a month, and 7-day retention. Marker.io offers a 15-day free trial with no credit card required, but no permanent free plan.",
      },
      {
        question: "How much does Marker.io cost compared to Annoture?",
        answer:
          "Marker.io's Starter plan is $59/month, or $39/month billed yearly, for 3 users. Its Team plan is $199/month, or $149/month billed yearly, for 15 users. Annoture's Starter plan is £15/month (£12/month billed yearly) for 10 members, and Team is £39/month with unlimited members. Marker.io prices are in US dollars and Annoture's are in pounds.",
      },
      {
        question: "Does Marker.io have its own task board?",
        answer:
          "No. Marker.io sends bug reports into the tools your team already uses, such as Jira, Trello, Asana, or GitHub. Annoture includes its own Kanban board and can also file reports to GitHub or Jira, both available on the free plan.",
      },
      {
        question: "What does Marker.io do that Annoture doesn't?",
        answer:
          "Marker.io offers session replay on its Team plan and above, and integrates with many more tools, including Asana, ClickUp, Linear, Azure DevOps, Zendesk, and Intercom. Screen recording is coming soon to Annoture. If your team depends on session replay today or on those integrations, Marker.io may be the better fit.",
      },
      {
        question: "Can I move from Marker.io to Annoture?",
        answer:
          "Yes. Install the Annoture Chrome extension, create a project for your site, and invite your team. If your developers work in GitHub or Jira, connect it so reports keep landing where they already look.",
      },
    ],
  },
  {
    slug: "userback-alternative",
    name: "Userback",
    pricingUrl: "https://userback.io/pricing/",
    pricingCheckedOn: "30 December 2026",
    seoTitle: "Userback Alternative with Jira on the Free Plan",
    seoDescription: "Comparing Userback alternatives? Annoture is a visual bug capture tool with a built-in Kanban board, GitHub and Jira on the free plan, and paid plans from £15/month. An honest comparison.",
    heading: "The Userback alternative built for bug tracking",
    subheading: "Userback is a broad user-feedback platform with widgets, surveys and session replay. Annoture focuses on one job: capturing bugs with full technical context and tracking them to fixed, with GitHub and Jira included on the free plan.",
    chooseAnnoture: [
      "You mainly need QA and bug reporting, not surveys, feature portals or a feedback widget for end users.",
      "You want GitHub or Jira without upgrading: both are on Annoture's free plan, while Userback lists project management integrations from its Business plan ($89/month billed yearly).",
      "You want more than 2 people on the free plan: Annoture's free plan includes 5 members, Userback's includes 2 seats.",
      "You want a lower paid entry point: Annoture Starter is £15/month for 10 members, Userback Team is $49/month ($39/month billed yearly) for 5 seats.",
    ],
    chooseCompetitor: [
      "You want to collect feedback from your users through an on-site widget, not just from your own team.",
      "You need session replay, console logs and network requests attached to feedback today (Userback Business plan and above). Screen recording is coming soon to Annoture.",
      "You also want user surveys, a feature request portal or a public roadmap.",
      "You need unlimited feedback history on the cheapest paid plan: Userback's paid plans keep feedback indefinitely.",
    ],
    pricing: [
      {
        label: "Free plan",
        competitor: "Yes: 2 sites, 2 seats, feedback viewable for 7 days",
        annoture: "Yes: 3 projects, 5 members, 100 screenshots/month, 7-day retention",
      },
      {
        label: "Entry paid plan",
        competitor: "Team: $49/mo ($39/mo billed yearly)",
        annoture: "Starter: £15/mo (£12/mo billed yearly)",
      },
      {
        label: "Members on entry plan",
        competitor: "5 seats, 5 sites",
        annoture: "10 members, 5 projects",
      },
      {
        label: "Next plan up",
        competitor: "Business: $119/mo ($89/mo billed yearly), 15 seats",
        annoture: "Team: £39/mo, unlimited members",
      },
      {
        label: "Jira / GitHub",
        competitor: "Project management integrations from the Business plan",
        annoture: "Included on the free plan",
      },
      {
        label: "Session replay and console logs",
        competitor: "Business plan and above",
        annoture: "Console errors captured automatically; screen recording coming soon",
      },
    ],
    features: [
      {
        label: "Visual feedback with screenshots and annotations",
        competitor: true,
        annoture: true,
      },
      {
        label: "Browser extension",
        competitor: true,
        annoture: true,
      },
      {
        label: "Environment metadata (URL, browser, OS)",
        competitor: true,
        annoture: true,
      },
      {
        label: "Free plan with no time limit",
        competitor: true,
        annoture: true,
      },
      {
        label: "Jira and GitHub on the free plan",
        competitor: false,
        annoture: true,
        note: "Userback lists project management integrations from its Business plan.",
      },
      {
        label: "Console log capture",
        competitor: true,
        annoture: true,
        note: "Userback Business plan and above.",
      },
      {
        label: "Session replay",
        competitor: true,
        annoture: false,
        note: "Userback Business plan and above. Screen recording is coming soon to Annoture.",
      },
      {
        label: "On-site feedback widget for end users",
        competitor: true,
        annoture: false,
      },
      {
        label: "User surveys and feature request portal",
        competitor: true,
        annoture: false,
      },
    ],
    switchSteps: switchSteps,
    faqs: [
      {
        question: "Is there a free alternative to Userback?",
        answer: "Userback has its own free plan with 2 sites and 2 seats, where feedback stays viewable for 7 days. Annoture's free plan includes 3 projects, 5 members, 100 screenshots a month and 7-day retention, plus GitHub and Jira integrations, which Userback lists from its Business plan.",
      },
      {
        question: "How much does Userback cost compared to Annoture?",
        answer: "Userback Team is $49/month ($39/month billed yearly) for 5 seats, and Business is $119/month ($89/month billed yearly) for 15 seats. Annoture Starter is £15/month (£12/month billed yearly) for 10 members, and Team is £39/month with unlimited members. Userback prices are in US dollars and Annoture's are in pounds.",
      },
      {
        question: "What's the difference between Userback and Annoture?",
        answer: "Userback is a general user-feedback platform: on-site widgets, surveys, a feature portal and session replay, aimed at hearing from your users. Annoture is focused on QA: capturing bugs with full technical context in one click and tracking them on a built-in Kanban board until they're fixed.",
      },
      {
        question: "What does Userback do that Annoture doesn't?",
        answer: "Userback offers an on-site feedback widget for end users, user surveys, a feature request portal, and session replay with console and network logs on its Business plan and above. If you need those, Userback may be the better fit.",
      },
      {
        question: "Can I move from Userback to Annoture?",
        answer: "Yes. Install the Annoture Chrome extension, create a project for your site and invite your team. Connect GitHub or Jira if your developers work there, and capture new bugs in Annoture while you close out open items in Userback.",
      },
    ],
  },
  {
    slug: "jam-alternative",
    name: "Jam",
    pricingUrl: "https://jam.dev/pricing",
    pricingCheckedOn: "30 December 2026",
    seoTitle: "Jam Alternative with a Built-in Bug Board",
    seoDescription: "Looking for a Jam.dev alternative? Annoture captures visual bug reports and tracks them on its own Kanban board, with flat team pricing instead of per-creator seats. An honest comparison.",
    heading: "The Jam alternative with its own bug board",
    subheading: "Jam is excellent at recording bugs with video, console and network logs, then sending them to your issue tracker. Annoture captures screenshot-based bug reports and tracks them on a built-in Kanban board, with flat pricing for the whole team.",
    chooseAnnoture: [
      "You want to capture and track bugs in one place, without needing a separate issue tracker.",
      "Your team is growing: Annoture Team is £39/month with unlimited members, while Jam Team is $14 per creator per month (billed yearly).",
      "Non-technical testers or clients report bugs, and a screenshot with annotations is easier for them than a recording.",
      "You capture more than 30 bugs a month on a free plan: Jam's free plan includes 30 Jams a month, Annoture's includes 100 screenshots.",
    ],
    chooseCompetitor: [
      "You want video recordings with instant replay attached to bug reports. Screen recording is coming soon to Annoture.",
      "Your developers need network requests and user actions alongside console logs.",
      "You already track all work in Linear or Jira and only need a capture tool.",
      "You want a Mac app, an iOS app or recording links for customer support.",
    ],
    pricing: [
      {
        label: "Free plan",
        competitor: "Yes: 30 Jams/month, 5 creator seats",
        annoture: "Yes: 100 screenshots/month, 5 members, 3 projects",
      },
      {
        label: "Paid plan",
        competitor: "Team: $14 per creator/month, billed yearly",
        annoture: "Starter: £15/mo (£12/mo billed yearly) for 10 members",
      },
      {
        label: "Pricing model",
        competitor: "Per creator seat (viewers are free)",
        annoture: "Flat price per team",
      },
      {
        label: "Larger teams",
        competitor: "Team plan: up to 50 creators",
        annoture: "Team: £39/mo, unlimited members",
      },
      {
        label: "Where bugs are tracked",
        competitor: "In your issue tracker (Jira, Linear and more)",
        annoture: "Built-in Kanban board, plus GitHub or Jira",
      },
      {
        label: "Video recording",
        competitor: "Up to 5 min free, 30 min on Team",
        annoture: "Screen recording coming soon",
      },
    ],
    features: [
      {
        label: "Screenshot capture with annotations",
        competitor: true,
        annoture: true,
      },
      {
        label: "Browser extension",
        competitor: true,
        annoture: true,
      },
      {
        label: "Device and environment metadata",
        competitor: true,
        annoture: true,
      },
      {
        label: "Console log capture",
        competitor: true,
        annoture: true,
      },
      {
        label: "Built-in Kanban board",
        competitor: false,
        annoture: true,
      },
      {
        label: "Flat team pricing",
        competitor: false,
        annoture: true,
        note: "Jam's Team plan is priced per creator seat.",
      },
      {
        label: "Jira integration on the free plan",
        competitor: true,
        annoture: true,
      },
      {
        label: "Video recording with console and network logs",
        competitor: true,
        annoture: false,
        note: "Screen recording is coming soon to Annoture.",
      },
      {
        label: "Network request capture",
        competitor: true,
        annoture: false,
      },
    ],
    switchSteps: switchSteps,
    faqs: [
      {
        question: "Is Jam free?",
        answer: "Jam has a free plan with 30 Jams a month, recordings up to 5 minutes and up to 5 creator seats. Its Team plan is $14 per creator per month, billed yearly. Annoture's free plan includes 100 screenshots a month, 5 members and a built-in Kanban board.",
      },
      {
        question: "What's the difference between Jam and Annoture?",
        answer: "Jam is a capture tool built around recordings: video, console logs, network requests and user actions, sent on to tools like Jira or Linear. Annoture captures screenshot-based bug reports with full technical context and tracks them on its own Kanban board, so small teams don't need a separate issue tracker.",
      },
      {
        question: "Is Annoture cheaper than Jam for a team?",
        answer: "It depends on team size. Jam Team costs $14 per creator per month (billed yearly), so 10 creators cost $140 a month. Annoture Starter is £15 a month for up to 10 members, and Team is £39 a month with unlimited members. Jam prices are in US dollars and Annoture's are in pounds.",
      },
      {
        question: "What does Jam do that Annoture doesn't?",
        answer: "Jam records video with instant replay, captures network requests and user actions, and offers a Mac app, an iOS app and recording links for customer support. Screen recording is coming soon to Annoture. If developer debugging data is your main need, Jam may be the better fit.",
      },
      {
        question: "Can I use Annoture and Jam together?",
        answer: "Yes. Some teams use Jam for deep developer debugging and Annoture for QA passes and client feedback, where a screenshot on a shared board is quicker to review. Both can send bugs to Jira.",
      },
    ],
  },
];

export function getCompetitor(slug: string): Competitor | undefined {
  return competitors.find((c) => c.slug === slug);
}
