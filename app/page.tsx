import { ProfileSidebar } from "@/components/profile-sidebar"
import { ProjectCard } from "@/components/project-card"
import { GithubStats } from "@/components/github-stats"

const projects = [
  {
    title: "PetekMind",
    description: "Private AI that runs on your own computer and works from your phone and laptop. No cloud, no tracking.",
    tags: ["AI", "Privacy", "Cross-platform"],
    href: "https://petekmind.com",
  },
  {
    title: "UniKariyerim",
    description: "Job, internship, and event listings for university students across Turkey. Employers post for free.",
    tags: ["Platform", "Jobs", "Students"],
    href: "https://unikariyerim.com",
  },
  {
    title: "GitArena",
    description: "Fight with commits. Compare GitHub stats. Climb the leaderboard.",
    tags: ["GitHub", "Gamification", "Leaderboard"],
    href: "https://gitarena.dev",
  },
  {
    title: "IYTE Kariyer",
    description: "Career platform connecting IYTE students with job opportunities, internships, and industry events.",
    tags: ["Platform", "Jobs", "Career"],
    href: "https://iytekariyer.com",
  },
]

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ege Ünlü",
  jobTitle: "Founder & Software Developer",
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "İzmir Institute of Technology",
    alternateName: "IYTE"
  },
  url: "https://egeunlu.dev", // Update with your actual domain
  sameAs: [
    "https://github.com/EgeUnlu35",
    "https://www.linkedin.com/in/ege-ünlü-255894263/",
    "https://x.com/egeunluu"
  ],
  image: "https://avatars.githubusercontent.com/u/123566485?v=4",
  description: "Founder and software developer with a Computer Engineering degree from İzmir Institute of Technology. I specialize in UI/UX Design and build scalable websites, dashboards, and mobile apps.",
  knowsAbout: [
    "React",
    "Next.js", 
    "TypeScript",
    "JavaScript",
    "React Native",
    "Tailwind CSS",
    "UI/UX Design",
    "Frontend Development",
    "Web Development"
  ],
  email: "ege.ezgi.unlular@gmail.com"
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
    <main className="min-h-screen flex items-center justify-center px-6 py-12 lg:py-0">
      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-12 lg:gap-16">
        {/* On desktop the profile stays pinned, vertically centered, while the projects column scrolls past it.
            The overflow only matters on very short screens; the side padding keeps the avatar ring and hover effects from being clipped. */}
        <aside className="flex justify-center lg:justify-start lg:sticky lg:top-0 lg:self-start lg:h-screen lg:items-center lg:py-12 lg:-mx-3 lg:px-3 lg:overflow-y-auto">
          <ProfileSidebar />
        </aside>

        <section className="flex flex-col gap-8 lg:py-12">
          <div>
            <h2
              className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4 animate-fade-up"
              style={{ animationDelay: "200ms" }}
            >
              Projects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {projects.map((project, i) => (
                <ProjectCard
                  key={project.title}
                  {...project}
                  style={{ animationDelay: `${300 + i * 120}ms` }}
                />
              ))}
            </div>
          </div>

          <GithubStats delay={300 + projects.length * 120} />
        </section>
      </div>
    </main>
    </>
  )
}
