import { useMemo } from 'react'
import {
  siApache,
  siCss,
  siDocker,
  siFigma,
  siGit,
  siGithub,
  siGsap,
  siHtml5,
  siJavascript,
  siLinux,
  siMongodb,
  siNginx,
  siOpenjdk,
  siReact,
  siSpringboot,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from 'simple-icons'
import DriftWall, { type DriftWallItem } from '@/components/DriftWall'
import { RevealLines, Rise } from '@/components/kit'
import { skills } from '@/data/content'
import { sfx } from '@/lib/sfx'

/** Brand logos (monochrome) or, when there is none, a dot-matrix glyph. */
const logos: Record<string, SimpleIcon[] | string> = {
  React: [siReact],
  TypeScript: [siTypescript],
  JavaScript: [siJavascript],
  'HTML & CSS': [siHtml5, siCss],
  GSAP: [siGsap],
  Tailwind: [siTailwindcss],
  Java: [siOpenjdk],
  'Spring Boot': [siSpringboot],
  MongoDB: [siMongodb],
  Supabase: [siSupabase],
  Nginx: [siNginx],
  Apache: [siApache],
  Git: [siGit],
  GitHub: [siGithub],
  Linux: [siLinux],
  Docker: [siDocker],
  'VS Code': '</>',
  'REST APIs': '{ }',
  Vercel: [siVercel],
  Figma: [siFigma],
  'UI/UX': 'UX',
  Prototyping: '[ ]',
}

function Logo({ name }: { name: string }) {
  const logo = logos[name] ?? name.slice(0, 2)
  if (typeof logo === 'string') {
    return <span className="display text-[34px] leading-none">{logo}</span>
  }
  return (
    <span className="flex items-center gap-3">
      {logo.map((icon) => (
        <svg key={icon.slug} viewBox="0 0 24 24" className="size-10" fill="currentColor" aria-hidden>
          <path d={icon.path} />
        </svg>
      ))}
    </span>
  )
}

export function Skills() {
  const items = useMemo<DriftWallItem[]>(
    () =>
      skills.groups.flatMap((g, gi) =>
        g.items.map((name, i) => ({
          id: name,
          label: name,
          content: (
            <span className="flex h-full flex-col justify-between p-3">
              <span className="caption flex justify-between text-muted">
                <span>{g.name}</span>
                <span>
                  {gi + 1}.{String(i + 1).padStart(2, '0')}
                </span>
              </span>
              <span className="flex flex-1 items-center justify-center">
                <Logo name={name} />
              </span>
              <span className="caption text-center">{name}</span>
            </span>
          ),
        })),
      ),
    [],
  )

  return (
    <div className="flex h-full flex-col items-center gap-2 pt-4 text-center">
      <RevealLines lines={skills.title} className="relative z-10 text-[clamp(34px,6vw,96px)]" />
      <Rise delay={0.15} className="relative min-h-0 w-full flex-1">
        <DriftWall
          items={items}
          columns={6}
          tileWidth={180}
          tileHeight={150}
          gap={18}
          radius={12}
          speed={36}
          dim={0.5}
          fade={0.55}
          onActivate={() => sfx.hover()}
        />
      </Rise>
    </div>
  )
}
