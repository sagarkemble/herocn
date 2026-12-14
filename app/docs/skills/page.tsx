import Link from "next/link"

import { DocsH1, DocsH2, DocsLead, DocsP } from "@/components/docs/article"
import { CommandBox } from "@/components/docs/command-box"
import { skillHref, type TocItem } from "@/components/docs/data"
import { DocsShell } from "@/components/docs/shell"
import { DocsToc } from "@/components/docs/toc"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { skills, SKILLS_REPO } from "@/lib/skills"

export const metadata = {
  title: "Agent skills - herocn docs",
  description:
    "Install shadcn-to-heroui, heroui-customize, visualize-design-system, and heroui-taste.",
}

const toc: TocItem[] = [
  { id: "install", title: "Install", depth: 2 },
  { id: "skills", title: "Skills", depth: 2 },
]

export default function SkillsCatalogPage() {
  return (
    <DocsShell toc={<DocsToc items={toc} />}>
      <section className="mb-6 flex flex-col gap-3">
        <DocsH1>Agent skills</DocsH1>
        <DocsLead>
          I made these skills from the UI problems I kept running into:
          generated pages that needed a stronger visual foundation, hours spent
          tweaking tokens, and no easy way to see how the whole design system
          came together. They turn those fixes into a repeatable workflow for
          styling components, shaping a theme, previewing the system, and
          building cohesive pages. Use them with any coding agent that supports
          skills, including Cursor, Claude, and Codex.
        </DocsLead>
      </section>

      <DocsH2 id="install">Install</DocsH2>
      <DocsP>Add the whole set, or pass --skill for one name.</DocsP>
      <div className="mb-4">
        <CommandBox kind="skills" />
      </div>
      <div className="mb-6">
        <CommandBox kind="skills" slug="shadcn-to-heroui" />
      </div>
      <DocsP>Update the installed skills when new versions are available:</DocsP>
      <div className="mb-4"><CommandBox kind="skills-update" /></div>
      <DocsP>Source: <code className="font-mono text-foreground">{SKILLS_REPO}</code>.</DocsP>

      <DocsH2 id="skills">Skills</DocsH2>
      <div className="mb-8 grid gap-3 sm:grid-cols-2">
        {skills.map((skill) => (
          <Link
            key={skill.name}
            href={skillHref(skill.name)}
            className="rounded-3xl outline-none focus-visible:focus-ring"
          >
            <Card
              size="sm"
              className="h-full transition-colors hover:bg-surface-secondary"
            >
              <CardHeader>
                <Badge className="w-fit">{skill.name}</Badge>
                <CardTitle>{skill.title}</CardTitle>
                <CardDescription>{skill.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
    </DocsShell>
  )
}
