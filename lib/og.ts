import { readFile } from "node:fs/promises"
import { join } from "node:path"

export const OG_SIZE = { width: 1200, height: 630 }

export const OG_COLORS = {
  bg: "#0e1115",
  text: "#f4f4f5",
  muted: "#a1a1aa",
  accent: "#5b8def",
}

// Same typeface as the site (the built-in font spaces commas oddly and has no bold)
export async function loadOgFonts() {
  const [regular, bold] = await Promise.all([
    readFile(join(process.cwd(), "assets/fonts/Inter-400.ttf")),
    readFile(join(process.cwd(), "assets/fonts/Inter-700.ttf")),
  ])
  return [
    { name: "Inter", data: regular, weight: 400 as const, style: "normal" as const },
    { name: "Inter", data: bold, weight: 700 as const, style: "normal" as const },
  ]
}
