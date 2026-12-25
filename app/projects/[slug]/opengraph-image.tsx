import { ImageResponse } from "next/og"
import { OG_COLORS, OG_SIZE, loadOgFonts } from "@/lib/og"
import { getProject, projects } from "@/lib/projects"

// The static export needs this spelled out.
export const dynamic = "force-static"

// Link preview card for each project page, built at build time
export const alt = "Project by Ege Ünlü"
export const size = OG_SIZE
export const contentType = "image/png"

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export default async function ProjectOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug)
  const fonts = await loadOgFonts()

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: OG_COLORS.bg,
          color: OG_COLORS.text,
          fontFamily: "Inter",
        }}
      >
        <div style={{ display: "flex", gap: 12 }}>
          {project?.tags.map((tag) => (
            <div
              key={tag}
              style={{
                fontSize: 26,
                color: OG_COLORS.accent,
                background: "rgba(91, 141, 239, 0.14)",
                padding: "6px 16px",
                borderRadius: 10,
              }}
            >
              {tag}
            </div>
          ))}
        </div>
        <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -2, marginTop: 32 }}>{project?.title ?? "Project"}</div>
        <div style={{ fontSize: 38, color: OG_COLORS.muted, marginTop: 20, lineHeight: 1.35, maxWidth: 980 }}>
          {project?.description ?? ""}
        </div>
        <div style={{ fontSize: 32, color: OG_COLORS.accent, marginTop: 56 }}>{"by Ege Ünlü · egeunlu.dev"}</div>
      </div>
    ),
    { ...size, fonts },
  )
}
