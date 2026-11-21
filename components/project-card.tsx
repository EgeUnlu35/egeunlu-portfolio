"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useRef, type CSSProperties, type PointerEvent } from "react"

interface ProjectCardProps {
  slug: string
  title: string
  description: string
  tags: string[]
  /** Local screenshot in /public/projects */
  image: string
  /** Load eagerly (cards visible without scrolling) */
  priority?: boolean
  style?: CSSProperties
}

const MAX_TILT = 6 // degrees

export function ProjectCard({ slug, title, description, tags, image, priority, style }: ProjectCardProps) {
  const ref = useRef<HTMLAnchorElement>(null)

  // Write straight to the element's styles so moving the mouse doesn't re-render
  const handleMove = (e: PointerEvent<HTMLAnchorElement>) => {
    const el = ref.current
    if (!el || e.pointerType !== "mouse") return
    const rect = el.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    el.style.setProperty("--spot-x", `${x * 100}%`)
    el.style.setProperty("--spot-y", `${y * 100}%`)
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.transform = `perspective(900px) rotateX(${(0.5 - y) * MAX_TILT}deg) rotateY(${(x - 0.5) * MAX_TILT}deg) translateY(-4px)`
    }
  }

  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = ""
  }

  return (
    <Link
      ref={ref}
      href={`/projects/${slug}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={style}
      className="group relative block rounded-xl bg-secondary/50 border border-border hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10 transition-[transform,border-color,box-shadow] duration-200 ease-out overflow-hidden will-change-transform animate-fade-up"
    >
      {/* Spotlight that follows the cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            "radial-gradient(320px circle at var(--spot-x, 50%) var(--spot-y, 50%), hsl(var(--primary) / 0.12), transparent 70%)",
        }}
      />
      <div className="relative w-full aspect-[16/9] bg-muted overflow-hidden">
        <Image
          src={image}
          alt={`${title} homepage`}
          fill
          priority={priority}
          className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
          sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw"
        />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-medium text-foreground group-hover:text-primary transition-colors">{title}</h3>
          <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0 mt-0.5" />
        </div>
        <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{description}</p>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {tags.map((tag) => (
            <span key={tag} className="text-xs px-2 py-0.5 rounded-md bg-primary/10 text-primary">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}
