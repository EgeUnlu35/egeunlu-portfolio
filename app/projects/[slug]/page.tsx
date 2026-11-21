import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { JsonLd } from "@/components/json-ld"
import { PERSON_ID, SITE_URL, getProject, projects } from "@/lib/projects"

// Only the projects in lib/projects.ts exist; anything else is a 404
export const dynamicParams = false

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug)
  if (!project) return {}
  const path = `/projects/${project.slug}`
  // Preview images come from opengraph-image.tsx / twitter-image.tsx next to this file
  return {
    // Absolute: these titles already name the project, so skip the "| Ege Ünlü" template
    title: { absolute: project.seoTitle },
    description: project.seoDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title: project.seoTitle,
      description: project.seoDescription,
      modifiedTime: project.updated,
    },
    twitter: {
      card: "summary_large_image",
      title: project.seoTitle,
      description: project.seoDescription,
    },
  }
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })

const h2 = "text-xs font-mono uppercase tracking-widest text-muted-foreground mb-3"

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug)
  if (!project) notFound()

  const pageUrl = `${SITE_URL}/projects/${project.slug}`
  const domain = new URL(project.href).hostname
  const others = projects.filter((p) => p.slug !== project.slug)

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl,
        url: pageUrl,
        name: project.seoTitle,
        description: project.seoDescription,
        dateModified: project.updated,
        author: { "@id": PERSON_ID },
        mainEntity: { "@id": `${pageUrl}#app` },
        primaryImageOfPage: `${SITE_URL}${project.image}`,
      },
      {
        "@type": project.schemaType,
        "@id": `${pageUrl}#app`,
        name: project.title,
        description: project.summary,
        url: project.href,
        image: `${SITE_URL}${project.image}`,
        applicationCategory: project.applicationCategory,
        operatingSystem: project.operatingSystem,
        inLanguage: project.inLanguage,
        creator: { "@id": PERSON_ID },
      },
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: "Ege Ünlü",
        url: SITE_URL,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Ege Ünlü", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: project.title, item: pageUrl },
        ],
      },
    ],
  }

  return (
    <>
      <JsonLd data={jsonLd} />

      <main className="min-h-screen px-6 py-12 lg:py-16">
        <article className="w-full max-w-3xl mx-auto">
          <nav aria-label="Breadcrumb" className="animate-fade-up">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Ege Ünlü
            </Link>
          </nav>

          <header className="mt-8 animate-fade-up" style={{ animationDelay: "80ms" }}>
            <h1 className="text-3xl lg:text-4xl font-bold text-foreground tracking-tight text-balance">{project.title}</h1>
            <p className="text-lg text-secondary-foreground leading-relaxed mt-4">{project.summary}</p>
            <div className="flex flex-wrap items-center gap-3 mt-6">
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 hover:-translate-y-0.5 transition-all"
              >
                Visit {domain}
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span key={tag} className="text-xs px-2 py-0.5 rounded-md bg-primary/10 text-primary">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </header>

          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="block mt-10 rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-xl hover:shadow-primary/10 hover:border-primary/40 transition-all animate-fade-up"
            style={{ animationDelay: "160ms" }}
          >
            <Image
              src={project.image}
              alt={`${project.title} homepage at ${domain}`}
              width={1280}
              height={720}
              sizes="(min-width: 800px) 768px, 100vw"
              className="w-full h-auto"
              priority
            />
          </a>

          <div className="mt-12 flex flex-col gap-10 animate-fade-up" style={{ animationDelay: "240ms" }}>
            <section>
              <h2 className={h2}>Why it exists</h2>
              <p className="text-base text-secondary-foreground leading-relaxed">{project.why}</p>
            </section>

            <section>
              <h2 className={h2}>What it does</h2>
              <ul className="flex flex-col gap-2.5">
                {project.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-base text-secondary-foreground leading-relaxed">
                    <span aria-hidden="true" className="mt-[0.6em] w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className={h2}>How it&apos;s built</h2>
              <p className="text-base text-secondary-foreground leading-relaxed">{project.stackNote}</p>
              <div className="flex flex-wrap gap-2 mt-4">
                {project.stack.map((tech) => (
                  <span key={tech} className="px-2.5 py-0.5 rounded-full text-xs font-medium border border-border bg-secondary text-secondary-foreground">
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h2 className={h2}>My role</h2>
                <p className="text-base text-secondary-foreground leading-relaxed">{project.role}</p>
              </div>
              <div>
                <h2 className={h2}>Status</h2>
                <p className="text-base text-secondary-foreground leading-relaxed">{project.status}</p>
              </div>
            </section>

            <p className="text-sm text-muted-foreground">
              Built by <Link href="/" className="text-foreground hover:text-primary transition-colors">Ege Ünlü</Link>
              {" · "}Last updated <time dateTime={project.updated}>{formatDate(project.updated)}</time>
            </p>
          </div>

          <aside className="mt-16 pt-10 border-t border-border" aria-label="Other projects">
            <h2 className={h2}>More projects</h2>
            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {others.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="group flex h-full flex-col rounded-xl border border-border bg-secondary/50 p-4 hover:border-primary/40 hover:-translate-y-0.5 transition-all"
                  >
                    <span className="flex items-center justify-between gap-2 font-medium text-foreground group-hover:text-primary transition-colors">
                      {p.title}
                      <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                    </span>
                    <span className="text-sm text-muted-foreground mt-1 leading-relaxed">{p.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </article>
      </main>
    </>
  )
}
