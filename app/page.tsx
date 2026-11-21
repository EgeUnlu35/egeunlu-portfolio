import { ProfileSidebar } from "@/components/profile-sidebar"
import { ProjectCard } from "@/components/project-card"
import { GithubStats } from "@/components/github-stats"
import { JsonLd } from "@/components/json-ld"
import { PERSON_ID, SITE_URL, projects } from "@/lib/projects"

// Short, plain statement of who Ege is. Search engines and AI answers quote text like this
// when someone asks about him, so it states facts rather than taglines.
const ABOUT =
  "I'm Ege Ünlü, a founder and software developer based in İzmir, Turkey. I graduated in Computer Engineering from İzmir Institute of Technology (IZTECH) in 2026. I build products end to end, from UI/UX design to the database and deployment: web platforms with Next.js and Supabase, desktop apps with Electron, and mobile apps with React Native. My work includes a private AI that runs on your own computer, career platforms for university students in Turkey, and GitHub stats tools for developers."

// ProfilePage + Person is the schema Google documents for personal profile pages;
// each project links back to the person so search and AI answers can connect them.
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      name: "Ege Ünlü - Founder & Software Developer",
      dateModified: "2026-11-21",
      mainEntity: { "@id": PERSON_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Ege Ünlü",
      alternateName: "Ege Unlu",
      jobTitle: "Founder & Software Developer",
      homeLocation: { "@type": "Place", name: "İzmir, Turkey" },
      alumniOf: {
        "@type": "EducationalOrganization",
        name: "İzmir Institute of Technology",
        alternateName: ["IZTECH", "IYTE"],
      },
      url: SITE_URL,
      sameAs: [
        "https://github.com/EgeUnlu35",
        "https://www.linkedin.com/in/ege-%C3%BCnl%C3%BC-255894263/",
        "https://x.com/egeunluu",
        "https://gitarena.dev/u/EgeUnlu35",
      ],
      image: `${SITE_URL}/images/profile-600.jpg`,
      description: ABOUT,
      knowsAbout: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "React Native",
        "Electron",
        "Supabase",
        "Tailwind CSS",
        "UI/UX Design",
        "Web Development",
        "Mobile App Development",
      ],
      email: "mailto:ege.ezgi.unlular@gmail.com",
    },
    ...projects.map((p) => ({
      "@type": p.schemaType,
      "@id": `${SITE_URL}/projects/${p.slug}#app`,
      name: p.title,
      description: p.summary,
      url: p.href,
      creator: { "@id": PERSON_ID },
    })),
  ],
}

const sectionHeading = "text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4 animate-fade-up"

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />

      <main className="min-h-screen flex items-center justify-center px-6 py-12 lg:py-0">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-12 lg:gap-16">
          {/* On desktop the profile stays pinned, vertically centered, while the projects column scrolls past it.
              The overflow only matters on very short screens; the side padding keeps the avatar ring and hover effects from being clipped. */}
          <aside className="flex justify-center lg:justify-start lg:sticky lg:top-0 lg:self-start lg:h-screen lg:items-center lg:py-12 lg:-mx-3 lg:px-3 lg:overflow-y-auto">
            <ProfileSidebar />
          </aside>

          <section className="flex flex-col gap-10 lg:py-12">
            <div>
              <h2 className={sectionHeading} style={{ animationDelay: "150ms" }}>
                About
              </h2>
              <p
                className="text-base text-secondary-foreground leading-relaxed max-w-prose animate-fade-up"
                style={{ animationDelay: "200ms" }}
              >
                {ABOUT}
              </p>
            </div>

            <div>
              <h2 className={sectionHeading} style={{ animationDelay: "250ms" }}>
                Projects
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {projects.map((project, i) => (
                  <ProjectCard
                    key={project.slug}
                    slug={project.slug}
                    title={project.title}
                    description={project.description}
                    tags={project.tags}
                    image={project.image}
                    priority={i < 2}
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
