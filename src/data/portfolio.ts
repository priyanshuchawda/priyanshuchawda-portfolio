export type FeaturedProject = {
  title: string;
  repo: string;
  year: string;
  category: string;
  description: string;
  highlight: string;
  href: string;
  stack: string[];
};

export type ActivityPoint = {
  label: string;
  total: number;
};

type Burst = {
  label: string;
  date: string;
  total: number;
  note: string;
};

type Principle = {
  title: string;
  body: string;
};

type ToolboxBucket = {
  title: string;
  items: string[];
};

type Lane = {
  title: string;
  detail: string;
};

const fallbackSiteUrl = "https://thisispriyanshu.xyz";

export const siteConfig = {
  name: "Priyanshu Chawda",
  githubHandle: "priyanshuchawda",
  pronouns: "he/him",
  role: "Full-Stack Developer",
  company: "Dobble4",
  location: "India",
  url: process.env.NEXT_PUBLIC_SITE_URL || fallbackSiteUrl,
  github: "https://github.com/priyanshuchawda",
  linkedin: "https://linkedin.com/in/priyanshuchawda",
  website: "https://thisispriyanshu.xyz",
  snapshotDate: "2026-03-25",
  snapshotLabel: "March 25, 2026",
  description:
    "Portfolio of Priyanshu Chawda, a full-stack developer building AI products, developer tools, automation systems, and native experiments.",
  headline:
    "I build AI products, developer tools, automation systems, and occasional close-to-the-metal experiments when the product needs more control.",
  summary:
    "Full-stack developer, AI/ML enthusiast, open-source contributor, and competitive programmer. Most of my work starts in TypeScript or Python, but I’m happy to move lower in the stack when performance, reliability, or platform control becomes the actual problem.",
  keywords: [
    "Priyanshu Chawda",
    "full-stack developer portfolio",
    "Next.js portfolio",
    "AI developer portfolio",
    "developer tools",
    "open-source contributor",
    "TypeScript",
    "Python",
    "C++",
  ],
  metrics: [
    {
      label: "GitHub contributions",
      value: "1,610",
      note: "Captured in the last 12 months of GitHub activity.",
    },
    {
      label: "Public repos",
      value: "107",
      note: "GitHub profile count across product, tooling, and experiments.",
    },
    {
      label: "Pinned projects",
      value: "6",
      note: "Current public highlights spanning web, tooling, and native work.",
    },
    {
      label: "Primary lanes",
      value: "4",
      note: "AI products, devtools, automation, and systems-level experiments.",
    },
  ],
  focusAreas: [
    "AI products",
    "Developer tooling",
    "Automation systems",
    "Open-source work",
    "Competitive programming",
    "Scalable full-stack apps",
  ],
  currentLanes: [
    {
      title: "AI + developer workflows",
      detail: "Building tools that make engineering loops faster and more intelligent.",
    },
    {
      title: "Native experiments",
      detail: "Dropping into C++ or platform APIs when product requirements demand it.",
    },
    {
      title: "Interface systems",
      detail: "Shipping web apps that feel deliberate instead of generated.",
    },
  ] satisfies Lane[],
  activity: [
    { label: "Mar", total: 14 },
    { label: "Apr", total: 56 },
    { label: "May", total: 48 },
    { label: "Jun", total: 102 },
    { label: "Jul", total: 30 },
    { label: "Aug", total: 12 },
    { label: "Sep", total: 18 },
    { label: "Oct", total: 4 },
    { label: "Nov", total: 136 },
    { label: "Dec", total: 85 },
    { label: "Jan", total: 99 },
    { label: "Feb", total: 329 },
    { label: "Mar*", total: 677 },
  ] satisfies ActivityPoint[],
  peakBursts: [
    {
      label: "March 3, 2026",
      date: "2026-03-03",
      total: 283,
      note: "Largest recorded contribution day in the captured GitHub activity window.",
    },
    {
      label: "February 28, 2026",
      date: "2026-02-28",
      total: 173,
      note: "A second sharp spike right before the March run-up.",
    },
    {
      label: "March 7, 2026",
      date: "2026-03-07",
      total: 86,
      note: "Another heavy day inside the strongest month of the year-long snapshot.",
    },
  ] satisfies Burst[],
  principles: [
    {
      title: "Ship, then sharpen.",
      body: "I like moving fast toward something real. The first version proves the shape of the product. The next passes tighten the architecture, polish the interface, and remove waste.",
    },
    {
      title: "Cross the stack on purpose.",
      body: "Most projects live comfortably in modern web stacks, but I’m willing to go deeper when a feature actually needs lower latency, tighter control, or platform-native behavior.",
    },
    {
      title: "Make the interface earn its motion.",
      body: "Good UI is not decoration. Motion, hierarchy, and copy should clarify what the system is doing and why the user should care right now.",
    },
  ] satisfies Principle[],
  toolbox: [
    {
      title: "Languages",
      items: ["TypeScript", "Python", "C++", "JavaScript"],
    },
    {
      title: "Frameworks + product stack",
      items: ["Next.js", "React", "Tailwind CSS", "Electron", "Node.js"],
    },
    {
      title: "AI + automation",
      items: ["Gemini API", "MCP", "Workflow agents", "OAuth", "CLI tooling"],
    },
    {
      title: "Systems + infrastructure",
      items: ["Windows APIs", "Media Foundation", "WASAPI", "GitHub Actions", "Vercel"],
    },
  ] satisfies ToolboxBucket[],
} as const;

export const featuredProjects = [
  {
    title: "Native Screen Recorder",
    repo: "screen-recorder",
    year: "2026",
    category: "Systems engineering",
    description:
      "A native Windows screen recorder in C++20 using Windows Graphics Capture, Media Foundation, and WASAPI with robust MP4 finalize and recovery handling.",
    highlight:
      "Built for reliability at the file-finalization layer, not just “recording works on my machine.”",
    href: "https://github.com/priyanshuchawda/screen-recorder",
    stack: ["C++20", "WGC", "Media Foundation", "WASAPI"],
  },
  {
    title: "ghfind",
    repo: "ghfind",
    year: "2026",
    category: "Developer tooling",
    description:
      "A lightweight developer tool that uses the Gemini API together with GitHub CLI commands to surface the most relevant issues and pull requests quickly.",
    highlight:
      "Takes a noisy repository and compresses the search loop down to the right discussion threads.",
    href: "https://github.com/priyanshuchawda/ghfind",
    stack: ["Python", "Gemini API", "GitHub CLI", "Streamlit"],
  },
  {
    title: "QuickCut",
    repo: "vi",
    year: "2026",
    category: "Desktop product",
    description:
      "An AI-powered desktop video editor built with Electron, React, and TypeScript with local transcription, subtitle generation, and multi-track exports.",
    highlight:
      "A product-minded build that combines interface design, media workflows, and local AI features.",
    href: "https://github.com/priyanshuchawda/vi",
    stack: ["Electron", "React", "TypeScript", "FFmpeg"],
  },
  {
    title: "Git Workflow Historian",
    repo: "git-workflow-historian",
    year: "2026",
    category: "AI workflow tooling",
    description:
      "An ADK and MCP-flavored system for reconstructing developer intent from Git history and exposing that context back to agentic workflows.",
    highlight:
      "Closer to engineering intelligence than dashboarding: it tries to recover why changes happened, not only what changed.",
    href: "https://github.com/priyanshuchawda/git-workflow-historian",
    stack: ["Python", "ADK", "MCP", "Git"],
  },
  {
    title: "YouTube Flashcards",
    repo: "youtube-flashcards",
    year: "2025",
    category: "AI learning product",
    description:
      "A learning tool that turns any YouTube link into interactive study flashcards in seconds, with a fast product surface built for momentum.",
    highlight:
      "A good example of taking a narrow user need and making the interaction extremely short and obvious.",
    href: "https://github.com/priyanshuchawda/youtube-flashcards",
    stack: ["Next.js", "TypeScript", "AI", "Education"],
  },
  {
    title: "Spotify to YouTube Sync",
    repo: "spotify-yt-sync",
    year: "2026",
    category: "Automation",
    description:
      "A stateful sync pipeline that moves Spotify liked songs into a YouTube playlist with OAuth flows and incremental updates.",
    highlight:
      "Small on the surface, but it solves a real workflow with clean automation and careful auth handling.",
    href: "https://github.com/priyanshuchawda/spotify-yt-sync",
    stack: ["JavaScript", "Node.js", "OAuth2", "YouTube API"],
  },
] satisfies FeaturedProject[];
