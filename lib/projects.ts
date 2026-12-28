// Single source for the project cards on the home page and the /projects/[slug] pages.
// Facts come from each project's repo, roadmap and live site (checked 2026-11-21).

export interface Project {
  slug: string
  title: string
  /** One line for the home page card */
  description: string
  tags: string[]
  href: string
  /** Screenshot in /public/projects, 1280x720 */
  image: string
  /** Page <title> and meta description */
  seoTitle: string
  seoDescription: string
  /** First paragraph: says plainly what the project is (search engines and AI answers quote this) */
  summary: string
  /** Who it's for and why it exists */
  why: string
  features: string[]
  stack: string[]
  stackNote: string
  role: string
  status: string
  /** schema.org type for the structured data */
  schemaType: "SoftwareApplication" | "WebApplication"
  applicationCategory: string
  operatingSystem: string
  inLanguage: string[]
  updated: string
}

export const projects: Project[] = [
  {
    slug: "marcus-mode",
    title: "Marcus Mode",
    description: "A Stoic app blocker for iPhone and Android. Before you open a distracting app, Marcus Aurelius asks why.",
    tags: ["App blocker", "Stoicism", "Mobile"],
    href: "https://marcusmode.app",
    image: "/projects/marcus-mode.webp",
    seoTitle: "Marcus Mode: Stoic App Blocker for iPhone & Android",
    seoDescription:
      "Marcus Mode is a Stoic app blocker for iPhone and Android. Before you open Instagram or TikTok, Marcus Aurelius asks why. Built by Ege Ünlü.",
    summary:
      "Marcus Mode is a Stoic app blocker for iPhone and Android. Before you open a distracting app such as Instagram, TikTok or YouTube, Marcus Aurelius asks what you are there to do and how long you need, then gives you a timed pass.",
    why:
      "Most app blockers make you wait a few seconds or lock you out completely. Marcus Mode asks for a purpose instead, following a line from Marcus Aurelius's Meditations: “Let no act be done without a purpose.”",
    features: [
      "Guards the apps you choose",
      "Lets you choose your minutes, from 2 to 30, and steps in again when they run out",
      "Grows firmer late at night and each time you come back within the hour",
      "A hard block of 15 minutes to 2 hours, started by hand or at set hours, that you can choose not to end early",
      "Daily limits he reminds you of once you reach them",
      "Runs on your phone, with no account and no server",
    ],
    stack: ["Expo", "React Native", "TypeScript", "Kotlin", "SQLite", "Next.js"],
    stackNote:
      "The app is built with Expo and React Native. On Android, a Kotlin service of its own detects guarded apps; on iPhone it uses Apple's Screen Time shields. The website is a Next.js app.",
    role: "I design and build the iPhone and Android app and the marcusmode.app website.",
    status: "Coming soon to iPhone and Android. The waitlist is open at marcusmode.app.",
    schemaType: "SoftwareApplication",
    applicationCategory: "LifestyleApplication",
    operatingSystem: "iOS, Android",
    inLanguage: ["en"],
    updated: "2026-12-25",
  },
  {
    slug: "petekmind",
    title: "PetekMind",
    description: "Private AI that runs on your own computer and works from your phone and laptop. No cloud, no tracking.",
    tags: ["AI", "Privacy", "Cross-platform"],
    href: "https://petekmind.com",
    image: "/projects/petekmind.webp",
    seoTitle: "PetekMind: Private AI on Your Own Computer",
    seoDescription:
      "PetekMind runs open AI models on your own computer and lets your phone and laptop use them over Wi-Fi. Built by Ege Ünlü with Electron and React Native.",
    summary:
      "PetekMind is a private AI assistant that runs on a computer you already own. The PetekMind Hub desktop app runs open AI models locally, and the PetekMind phone app connects to the hub over your own Wi-Fi, so chats, files and documents never leave your hardware.",
    why:
      "Many people, and especially businesses, can't send customer, patient or employee data to cloud AI services hosted abroad. Rules such as the GDPR in Europe and KVKK in Turkey restrict that kind of transfer. PetekMind keeps the model and the data in the same office: no outside AI provider and no tracking. Web search is the one opt-in exception, used only when you switch it on for a message.",
    features: [
      "Mac hub app that installs and runs the AI engine, starts on login and shows which models are loaded and how much memory they use",
      "Android app that pairs with the hub by QR code or a 4-digit code, with no IP address to type",
      "Streaming chat with reasoning models, image and text file attachments, and search across past chats",
      "Document search over your own files, with answers that cite their sources",
      "Optional web search, only when you turn it on for a message",
      "Team admin on the hub: approve devices, pause users, limit models per person and see usage",
      "Recommended models filtered by what fits your computer's memory, plus a model finder on petekmind.com",
    ],
    stack: ["Electron", "React", "TypeScript", "React Native", "Expo", "SQLite", "Ollama", "llama.cpp", "Next.js"],
    stackNote:
      "The hub is an Electron app with a React interface and a SQLite database, running models through Ollama. The phone app is built with React Native and Expo and can also run small models on the phone with llama.cpp. The website, guides and model finder are a Next.js app, with the main pages in five languages.",
    role: "I design and build all three parts: the Mac hub, the Android app and the petekmind.com website.",
    status:
      "In beta. The Android app is in beta on Google Play and the hub runs on macOS. A Windows version of the hub is planned.",
    schemaType: "SoftwareApplication",
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "macOS, Android",
    inLanguage: ["en", "tr"],
    updated: "2026-11-21",
  },
  {
    slug: "unikariyerim",
    title: "UniKariyerim",
    description: "Job, internship, and event listings for university students across Turkey. Employers post for free.",
    tags: ["Platform", "Jobs", "Students"],
    href: "https://unikariyerim.com",
    image: "/projects/unikariyerim.webp",
    seoTitle: "UniKariyerim: Jobs and Internships for Students",
    seoDescription:
      "UniKariyerim lists internships, jobs and career events for university students in Turkey. Students sign up with a university email; employers post for free.",
    summary:
      "UniKariyerim is a free career platform for university students and new graduates in Turkey. It brings internships, part-time and full-time jobs, and career events from verified companies into one place, and students apply directly on the site.",
    why:
      "Student job listings in Turkey are scattered across university pages, social media and general job boards built for experienced hires. UniKariyerim grew out of IYTE Kariyer, the career platform I built for my own university, and opens the same idea to students at every university in the country.",
    features: [
      "Students sign up with their university email (.edu.tr), so every applicant is a verified student",
      "Employers post listings for free; each listing is approved by an admin before it goes live",
      "Internship, part-time and full-time listings, plus career events with an archive of past events",
      "Pages for each university and each company, so students can browse by school or employer",
      "A CV builder and career guides for students, and a separate guide for employers",
      "Approved listings can be shared to the UniKariyerim Instagram accounts straight from the admin panel",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Resend", "PostHog"],
    stackNote:
      "A Next.js App Router site on Supabase for sign-in, the database and file storage. Emails are sent with Resend and React Email, and PostHog tracks how students and employers use the site. The site is in Turkish.",
    role: "I built the platform end to end: design, front end, database, admin tools and emails.",
    status: "Live at unikariyerim.com.",
    schemaType: "WebApplication",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: ["tr"],
    updated: "2026-11-21",
  },
  {
    slug: "gitarena",
    title: "GitArena",
    description: "Fight with commits. Compare GitHub stats. Climb the leaderboard.",
    tags: ["GitHub", "Gamification", "Leaderboard"],
    href: "https://gitarena.dev",
    image: "/projects/gitarena.webp",
    seoTitle: "GitArena: GitHub Stats Badges and Leaderboard",
    seoDescription:
      "GitArena gives developers free GitHub stats badges for their README, tracks commit streaks and ranks developers on a live leaderboard. Built by Ege Ünlü.",
    summary:
      "GitArena is a free website for GitHub stats. It gives developers live badges for their GitHub README, tracks commit streaks, and ranks developers on a public leaderboard by commits, streak and score.",
    why:
      "GitHub shows your contributions but doesn't make them easy to compare or show off. GitArena turns them into a friendly competition: add any GitHub username without logging in, see where they rank, and put the result in a README.",
    features: [
      "Live SVG badges for a README: a stats card, a contribution graph, a streak card and a small pill, each in light or dark and five colors",
      "A leaderboard by commits, streak and GitArena score for the last month, the last year or all time",
      "Head-to-head comparison of any two GitHub users",
      "Public profile pages for every developer in the arena",
      "Lists of the most followed GitHub users, also by country, and the most starred repositories",
      "Sign in with GitHub to claim your profile and badge",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "PostHog", "Vercel"],
    stackNote:
      "A Next.js app on Vercel with Supabase as the database. Badges are SVG images drawn on the server and cached, so they load quickly inside GitHub READMEs.",
    role: "I designed and built GitArena, including the badge renderer, scoring and leaderboard.",
    status: "Live at gitarena.dev. The badges on this site come from it.",
    schemaType: "WebApplication",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web",
    inLanguage: ["en"],
    updated: "2026-11-21",
  },
  {
    slug: "iytekariyer",
    title: "IYTE Kariyer",
    description: "Career platform connecting IYTE students with job opportunities, internships, and industry events.",
    tags: ["Platform", "Jobs", "Career"],
    href: "https://iytekariyer.com",
    image: "/projects/iytekariyer.webp",
    seoTitle: "IYTE Kariyer: Career Platform for IZTECH Students",
    seoDescription:
      "IYTE Kariyer is a free career platform for İzmir Institute of Technology students and graduates, with internships, jobs and career events. Built by Ege Ünlü.",
    summary:
      "IYTE Kariyer is a free career platform for students and graduates of İzmir Institute of Technology (IZTECH, İYTE). Companies post internships, part-time and full-time jobs, and students browse and apply in one place.",
    why:
      "I built it while studying at IZTECH, so that students no longer had to follow scattered emails and social media posts to find internships and jobs. It became the starting point for UniKariyerim, which opens the same platform to every university in Turkey.",
    features: [
      "Internship, part-time and full-time listings from companies looking for IZTECH students",
      "Online applications, with a page where students follow their applications",
      "Employer accounts to create, edit and manage listings and review applicants",
      "Career events, with an archive of past events",
      "Company pages and career guides for students, plus a guide for employers",
      "Admin tools for reviewing listings, sharing them on Instagram and sending announcement emails",
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Resend", "PostHog"],
    stackNote:
      "A Next.js App Router site on Supabase for sign-in, the database and file storage, with Resend for emails and PostHog for analytics. The site is in Turkish.",
    role: "I built the platform end to end: design, front end, database, employer and admin tools.",
    status: "Live at iytekariyer.com.",
    schemaType: "WebApplication",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: ["tr"],
    updated: "2026-11-21",
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)

export const SITE_URL = "https://egeunlu.dev"
export const PERSON_ID = `${SITE_URL}/#person`
