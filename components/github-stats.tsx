const USERNAME = "EgeUnlu35"
const PROFILE_URL = `https://gitarena.dev/u/${USERNAME}`
const BADGE_BASE = `https://gitarena.dev/api/badge/${USERNAME}`

// Native SVG sizes from the GitArena badge API (both 540 wide, so they scale alike when stacked)
const badges = {
  stats: { path: "", query: "timeframe=total&", width: 540, height: 210, alt: "GitArena stats: total commits, day streak and score" },
  graph: { path: "/graph", query: "", width: 540, height: 175, alt: "GitArena contribution graph" },
}

type BadgeKey = keyof typeof badges

const badgeUrl = (key: BadgeKey, theme: "light" | "dark") => {
  const b = badges[key]
  return `${BADGE_BASE}${b.path}?${b.query}theme=${theme}&color=blue`
}

function Badge({ name, className = "", style }: { name: BadgeKey; className?: string; style?: React.CSSProperties }) {
  const b = badges[name]
  return (
    <a
      href={PROFILE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`block rounded-2xl hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 transition-all duration-200 animate-fade-up ${className}`}
      style={style}
    >
      {/* The site follows the system theme, so the badge does too */}
      <picture>
        <source srcSet={badgeUrl(name, "dark")} media="(prefers-color-scheme: dark)" />
        {/* eslint-disable-next-line @next/next/no-img-element -- external SVG, next/image would need dangerouslyAllowSVG */}
        <img
          src={badgeUrl(name, "light")}
          alt={b.alt}
          width={b.width}
          height={b.height}
          loading="lazy"
          className="w-full h-auto"
        />
      </picture>
    </a>
  )
}

export function GithubStats({ delay = 0 }: { delay?: number }) {
  return (
    <div>
      <h2
        className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4 animate-fade-up"
        style={{ animationDelay: `${delay}ms` }}
      >
        GitHub Activity
      </h2>
      <div className="flex flex-col gap-4">
        <Badge name="stats" style={{ animationDelay: `${delay + 100}ms` }} />
        <Badge name="graph" style={{ animationDelay: `${delay + 200}ms` }} />
      </div>
    </div>
  )
}
