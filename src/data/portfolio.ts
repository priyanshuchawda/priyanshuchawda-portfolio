export type FeaturedProject = {
  slug: string;
  title: string;
  repo: string;
  repoUrl: string;
  year: string;
  category: string;
  description: string;
  seoDescription: string;
  highlight: string;
  stack: string[];
  challenge: string;
  system: string;
  impact: string;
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
  projectsDescription:
    "Project archive and case studies from the portfolio of Priyanshu Chawda, covering AI products, developer tools, automation systems, and native experiments.",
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
    slug: "native-screen-recorder",
    title: "Native Screen Recorder",
    repo: "screen-recorder",
    repoUrl: "https://github.com/priyanshuchawda/screen-recorder",
    year: "2026",
    category: "Systems engineering",
    description:
      "A native Windows screen recorder in C++20 using Windows Graphics Capture, Media Foundation, and WASAPI with robust MP4 finalize and recovery handling.",
    seoDescription:
      "Case study for a native Windows screen recorder built with C++20, Windows Graphics Capture, Media Foundation, and WASAPI.",
    highlight:
      "Built for reliability at the file-finalization layer, not just “recording works on my machine.”",
    stack: ["C++20", "WGC", "Media Foundation", "WASAPI"],
    challenge:
      "Screen capture looks straightforward until file integrity, audio sync, and recovery paths become the real product requirements.",
    system:
      "This build uses Windows Graphics Capture for frames, Media Foundation for encoding, and WASAPI for audio with deliberate MP4 finalize and recovery handling.",
    impact:
      "It proves I can move from interface-level product work into OS APIs and media pipeline details when reliability matters more than abstraction comfort.",
  },
  {
    slug: "ghfind",
    title: "ghfind",
    repo: "ghfind",
    repoUrl: "https://github.com/priyanshuchawda/ghfind",
    year: "2026",
    category: "Developer tooling",
    description:
      "A lightweight developer tool that uses the Gemini API together with GitHub CLI commands to surface the most relevant issues and pull requests quickly.",
    seoDescription:
      "Case study for ghfind, a Gemini-powered GitHub CLI companion that finds the most relevant issues and pull requests faster.",
    highlight:
      "Takes a noisy repository and compresses the search loop down to the right discussion threads.",
    stack: ["Python", "Gemini API", "GitHub CLI", "Streamlit"],
    challenge:
      "Large repositories make context lookup slow because the right discussion is buried under too many issues, pull requests, and partial matches.",
    system:
      "ghfind layers a Gemini-driven relevance pass over raw GitHub CLI output so the user gets fewer, better candidates with less manual digging.",
    impact:
      "It shows how I like to build developer tools: minimal surface area, useful defaults, and an obvious reduction in engineering friction.",
  },
  {
    slug: "quickcut",
    title: "QuickCut",
    repo: "vi",
    repoUrl: "https://github.com/priyanshuchawda/vi",
    year: "2026",
    category: "Desktop product",
    description:
      "An AI-powered desktop video editor built with Electron, React, and TypeScript with local transcription, subtitle generation, and multi-track exports.",
    seoDescription:
      "Case study for QuickCut, an AI-powered desktop video editor built with Electron, React, TypeScript, and FFmpeg.",
    highlight:
      "A product-minded build that combines interface design, media workflows, and local AI features.",
    stack: ["Electron", "React", "TypeScript", "FFmpeg"],
    challenge:
      "Video tooling becomes messy fast because timeline editing, export reliability, and AI-assisted workflows all compete for product clarity.",
    system:
      "QuickCut combines an Electron desktop shell with React UI, local transcription, subtitle generation, and FFmpeg-driven export flows.",
    impact:
      "It demonstrates end-to-end product thinking: dense interaction design, desktop packaging, media processing, and practical AI features in one surface.",
  },
  {
    slug: "git-workflow-historian",
    title: "Git Workflow Historian",
    repo: "git-workflow-historian",
    repoUrl: "https://github.com/priyanshuchawda/git-workflow-historian",
    year: "2026",
    category: "AI workflow tooling",
    description:
      "An ADK and MCP-flavored system for reconstructing developer intent from Git history and exposing that context back to agentic workflows.",
    seoDescription:
      "Case study for Git Workflow Historian, a Python tool for reconstructing developer intent from Git history for agentic workflows.",
    highlight:
      "Closer to engineering intelligence than dashboarding: it tries to recover why changes happened, not only what changed.",
    stack: ["Python", "ADK", "MCP", "Git"],
    challenge:
      "Git history records changes, but not always intent. Agentic systems become stronger when they can recover the reasoning behind a code path.",
    system:
      "This project studies commit history and repository signals, then shapes that information into a form useful for ADK and MCP-powered workflows.",
    impact:
      "It reflects the direction I’m most interested in right now: tools that make engineering context legible to both humans and agents.",
  },
  {
    slug: "youtube-flashcards",
    title: "YouTube Flashcards",
    repo: "youtube-flashcards",
    repoUrl: "https://github.com/priyanshuchawda/youtube-flashcards",
    year: "2025",
    category: "AI learning product",
    description:
      "A learning tool that turns any YouTube link into interactive study flashcards in seconds, with a fast product surface built for momentum.",
    seoDescription:
      "Case study for YouTube Flashcards, an AI-powered learning product that converts YouTube videos into study flashcards.",
    highlight:
      "A good example of taking a narrow user need and making the interaction extremely short and obvious.",
    stack: ["Next.js", "TypeScript", "AI", "Education"],
    challenge:
      "Educational tools lose people when the setup cost is higher than the value of the output.",
    system:
      "This project keeps the interaction tight: paste a YouTube link, let AI synthesize the material, and return something useful immediately.",
    impact:
      "It shows my preference for product loops that minimize hesitation and keep the user moving instead of making them configure everything first.",
  },
  {
    slug: "spotify-to-youtube-sync",
    title: "Spotify to YouTube Sync",
    repo: "spotify-yt-sync",
    repoUrl: "https://github.com/priyanshuchawda/spotify-yt-sync",
    year: "2026",
    category: "Automation",
    description:
      "A stateful sync pipeline that moves Spotify liked songs into a YouTube playlist with OAuth flows and incremental updates.",
    seoDescription:
      "Case study for Spotify to YouTube Sync, a JavaScript automation workflow that syncs Spotify likes into a YouTube playlist.",
    highlight:
      "Small on the surface, but it solves a real workflow with clean automation and careful auth handling.",
    stack: ["JavaScript", "Node.js", "OAuth2", "YouTube API"],
    challenge:
      "Playlist automation is only useful if state, auth, and repeat sync runs behave predictably instead of duplicating or losing data.",
    system:
      "The workflow uses OAuth-backed integrations and incremental sync logic so the playlist updates without replaying the entire history every time.",
    impact:
      "It is a compact example of how I think about automation: make a tedious loop disappear, but do it in a way that can keep running safely.",
  },
] satisfies FeaturedProject[];

export function getProjectBySlug(slug: string) {
  return featuredProjects.find((project) => project.slug === slug);
}
