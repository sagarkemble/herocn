import Link from "next/link"

import { DocsH1, DocsH2, DocsLead, DocsP } from "@/components/docs/article"
import type { TocItem } from "@/components/docs/data"
import { DocsShell } from "@/components/docs/shell"
import { DocsToc } from "@/components/docs/toc"
import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export const metadata = {
  title: "Introduction - herocn docs",
  description:
    "Meet herocn: HeroUI-inspired components, themes, and agent skills for the shadcn ecosystem.",
}

const toc: TocItem[] = [
  { id: "why", title: "Why I’m building this", depth: 2 },
  { id: "what-you-can-do", title: "What you can do", depth: 2 },
  { id: "heroui", title: "How this relates to HeroUI", depth: 2 },
  { id: "get-started", title: "Get started", depth: 2 },
]

const paths = [
  {
    href: "/docs/installation",
    badge: "Registry",
    title: "Install @herocn",
    description:
      "Point components.json at the registry and add restyled primitives. Best when the app is already Base UI + Tailwind v4.",
  },
  {
    href: "/docs/skills/shadcn-to-heroui",
    badge: "Skill",
    title: "Restyle in place",
    description:
      "Run shadcn-to-heroui. Default path for Radix apps, or when you must not overwrite components/ui.",
  },
  {
    href: "/docs/components/button",
    badge: "Preview",
    title: "Browse components",
    description:
      "Every restyled primitive with live examples. Same files the registry ships.",
  },
] as const

export default function DocsIntroductionPage() {
  return (
    <DocsShell toc={<DocsToc items={toc} />}>
      <section className="mb-6 flex flex-col gap-3">
        <DocsH1>Introduction</DocsH1>
        <DocsLead>
          herocn brings the visual feel of HeroUI into the shadcn ecosystem. It
          provides components styled with HeroUI-inspired colors, shapes, focus
          states, and motion, while keeping the source code in your project. You
          can start with a cohesive design and still edit every component as
          your product takes shape.
        </DocsLead>
      </section>

      <DocsH2 id="why">Why I’m building this</DocsH2>
      <DocsP>
        When I’m building an application, I want to spend my time on the
        product. But a functional first pass at the UI often looks generic,
        especially when an AI agent generates it. Then I end up making the same
        design decisions again: which colors work together, how rounded a
        component should be, what a pressed button should feel like, and whether
        the whole page looks like one system.
      </DocsP>
      <DocsP>
        I’ve always liked how HeroUI handles that starting point. Its components
        have a distinct feel out of the box. I wanted to bring that feel into
        the shadcn workflow, where components live in your codebase and are
        familiar to the agents helping you build.
      </DocsP>

      <DocsH2 id="what-you-can-do">What you can do with herocn</DocsH2>
      <DocsP>
        You can add the components through the{" "}
        <Link
          href="/docs/installation"
          className="text-foreground underline-offset-4 hover:underline"
        >
          registry
        </Link>{" "}
        or use a{" "}
        <Link
          href="/docs/skills/shadcn-to-heroui"
          className="text-foreground underline-offset-4 hover:underline"
        >
          skill to restyle an existing shadcn app
        </Link>
        . From there, the{" "}
        <Link
          href="/themes"
          className="text-foreground underline-offset-4 hover:underline"
        >
          theme builder
        </Link>{" "}
        lets you choose a base and hue, adjust the design tokens, and see the
        result before applying it. The component pages show how individual
        pieces behave; the design system reference gives you a place to see how
        they work together.
      </DocsP>
      <DocsP>
        I’m also building{" "}
        <Link
          href="/docs/skills"
          className="text-foreground underline-offset-4 hover:underline"
        >
          skills
        </Link>{" "}
        around the steps that usually take manual effort: applying the visual
        language, customizing a theme, creating a design system preview, and
        composing pages that feel consistent. The idea is to give both you and
        your agent a clear design direction while you work on the application.
      </DocsP>

      <DocsH2 id="heroui">How this relates to HeroUI</DocsH2>
      <DocsP>
        HeroUI’s core library is{" "}
        <a
          href="https://heroui.com/en/docs/react/getting-started"
          className="text-foreground underline-offset-4 hover:underline"
        >
          free and open source
        </a>
        .{" "}
        <a
          href="https://heroui.com/pricing"
          className="text-foreground underline-offset-4 hover:underline"
        >
          HeroUI Pro
        </a>{" "}
        is a paid offering with additional components, templates, design
        systems, and AI tools. herocn is an independent project inspired by its
        visual language, built for people who want that kind of starting point
        in a shadcn project.
      </DocsP>

      <DocsH2 id="get-started">Get started</DocsH2>
      <DocsP>
        Choose the path that fits your project. Install components, restyle an
        existing app, or browse the examples first.
      </DocsP>
      <div className="mb-8 grid gap-3 sm:grid-cols-1">
        {paths.map((path) => (
          <Link
            key={path.href}
            href={path.href}
            className="rounded-3xl outline-none focus-visible:focus-ring"
          >
            <Card
              size="sm"
              className="transition-colors hover:bg-surface-secondary"
            >
              <CardHeader>
                <Badge className="w-fit">{path.badge}</Badge>
                <CardTitle>{path.title}</CardTitle>
                <CardDescription>{path.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>
      <p className="mb-4">
        <Link href="/docs/installation" className={buttonVariants()}>
          Install the registry
        </Link>
      </p>
    </DocsShell>
  )
}
