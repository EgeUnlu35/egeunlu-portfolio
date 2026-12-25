import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { OG_COLORS, OG_SIZE, loadOgFonts } from "@/lib/og"

// The static export needs this spelled out.
export const dynamic = "force-static"

// Link preview image (LinkedIn, X, WhatsApp, Slack...). Built once at build time.
export const alt = "Ege Ünlü - Founder & Software Developer"
export const size = OG_SIZE
export const contentType = "image/png"

export default async function OpengraphImage() {
  const [photo, fonts] = await Promise.all([
    readFile(join(process.cwd(), "public/images/profile-600.jpg")),
    loadOgFonts(),
  ])
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 72,
          padding: "0 96px",
          background: OG_COLORS.bg,
          color: OG_COLORS.text,
          fontFamily: "Inter",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse only renders plain img */}
        <img
          src={photoSrc}
          width={340}
          height={340}
          alt=""
          style={{ borderRadius: "50%", border: `6px solid ${OG_COLORS.accent}`, objectFit: "cover" }}
        />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 88, fontWeight: 700, letterSpacing: -2 }}>Ege Ünlü</div>
          <div style={{ fontSize: 40, color: OG_COLORS.muted, marginTop: 16 }}>Founder & Software Developer</div>
          <div style={{ fontSize: 40, color: OG_COLORS.muted, marginTop: 4 }}>{"Computer Engineer, IZTECH '26"}</div>
          <div style={{ fontSize: 34, color: OG_COLORS.accent, marginTop: 48 }}>egeunlu.dev</div>
        </div>
      </div>
    ),
    { ...size, fonts },
  )
}
