"use client"

import * as React from "react"
import Link from "next/link"
import {
  ArrowRightIcon,
  CodeIcon,
  LayersIcon,
  MoonIcon,
  SunIcon,
  CheckIcon,
  SparklesIcon,
} from "lucide-react"
import { FooterGlow } from "./motion"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { ComponentCollage } from "./component-collage"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
} from "@/components/ui/code-block"
import { DemoTemplates } from "./support/templates"
import { computeSkillTheme } from "./support/theme-editor/compute"
import { themeValuesById } from "./support/theme-editor/constants"
import { skills } from "./support/skills"
import { Section, SectionHeader, TextLink, WindowDots } from "./ui-bits"
import { ThemeSegment, Wordmark } from "./header"

function Command({ value }: { value: string }) {
  return (
    <CodeBlock>
      <CodeBlockActions>
        <CodeBlockCopyButton value={value} />
      </CodeBlockActions>
      <CodeBlockContent wrap>{value}</CodeBlockContent>
    </CodeBlock>
  )
}

function Preferences({ prefix }: { prefix: string }) {
  const [notifications, setNotifications] = React.useState(true)
  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Your workspace</CardTitle>
        <CardDescription>Manage your workspace preferences.</CardDescription>
      </CardHeader>
      <div className="my-2 flex flex-col gap-3">
        <Label htmlFor={`${prefix}-name`}>Workspace name</Label>
        <Input id={`${prefix}-name`} defaultValue="Studio" />
      </div>
      <div className="flex items-center justify-between gap-4 py-3">
        <Label htmlFor={`${prefix}-notifications`}>Notifications</Label>
        <Switch
          id={`${prefix}-notifications`}
          aria-label="Notifications"
          checked={notifications}
          onCheckedChange={setNotifications}
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="success">All changes saved</Badge>
        <Badge>Personal</Badge>
      </div>
    </Card>
  )
}

export function ComponentShowcase() {
  return (
    <Section id="components">
      <SectionHeader
        eyebrow="The component kit"
        title="Familiar components."
        muted="A polished finish."
        description="Explore inputs, buttons, menus, and dialogs built with Base UI. Install the source and adapt it to your app."
      />
      <ComponentCollage />
      <div className="mt-5 flex flex-wrap justify-between gap-3 text-sm">
        <p className="text-muted-foreground">
          Try the controls, edit the fields, and explore the states.
        </p>
        <TextLink href="/docs/components">Explore the components</TextLink>
      </div>
    </Section>
  )
}

const presets = ["default", "sky", "lavender", "mint"] as const
export function ThemeShowcase() {
  const [preset, setPreset] =
    React.useState<(typeof presets)[number]>("default")
  const [dark, setDark] = React.useState(true)
  const [radius, setRadius] = React.useState<"small" | "medium" | "large">(
    "medium"
  )
  const values = { ...themeValuesById[preset], radius }
  const theme = computeSkillTheme(values)
  const tokens = {
    ...theme[dark ? "dark" : "light"],
    "--radius": theme.radius,
    "--card": "var(--surface)",
  }
  const query = new URLSearchParams(
    Object.entries(values)
      .filter(([key]) => !["semanticOverrides", "vibrantPalette"].includes(key))
      .map(([key, value]) => [key, String(value)])
  )
  return (
    <Section id="theme-playground">
      <SectionHeader
        eyebrow="The theme builder"
        title="Your colors."
        muted="Across every component."
        description="Try a palette, change the radius, and switch between light and dark. Take the same theme into the full editor when you’re ready."
      />
      <div className="mt-10 overflow-hidden rounded-3xl border border-border">
        <div className="flex items-center justify-between gap-3 border-b border-border bg-surface px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <WindowDots />
            <span className="text-sm text-muted-foreground">Theme preview</span>
          </div>
          <Badge>Live</Badge>
        </div>
        <div
          id="landing-theme-preview"
          style={tokens as React.CSSProperties}
          className="bg-background text-foreground"
        >
          <div className="mx-auto grid max-w-5xl gap-6 px-5 py-10 sm:px-10 sm:py-14 md:grid-cols-[1fr_1.15fr]">
            <div className="flex flex-col justify-center gap-6">
              <div>
                <Badge variant="primary">Your workspace</Badge>
                <h3 className="mt-4 font-display text-3xl tracking-tight sm:text-4xl">
                  A theme that works
                  <br />
                  across your app.
                </h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  Shared colors and surfaces keep forms, cards, and actions
                  consistent.
                </p>
              </div>
              <Card>
                <div className="flex items-center justify-between">
                  <CardTitle>Website launch</CardTitle>
                  <Badge variant="success">On track</Badge>
                </div>
                <div className="my-3 flex items-end gap-2">
                  <span className="font-display text-4xl">75%</span>
                  <span className="pb-1 text-sm text-muted-foreground">
                    complete
                  </span>
                </div>
                <Progress value={75} aria-label="Example launch progress" />
                <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckIcon className="size-4 text-primary" />
                  Design system ready
                </div>
              </Card>
            </div>
            <div className="flex flex-col justify-center gap-5">
              <Preferences prefix="theme" />
              <div className="flex flex-wrap gap-3">
                <Button>Primary action</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="tertiary">Cancel</Button>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-5 border-t border-border bg-surface px-5 py-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-2 text-xs text-muted-foreground">Palette</p>
            <div className="flex flex-wrap gap-2" aria-label="Theme presets">
              {presets.map((id) => (
                <Button
                  key={id}
                  size="sm"
                  variant={preset === id ? "secondary" : "ghost"}
                  aria-pressed={preset === id}
                  onClick={() => setPreset(id)}
                >
                  {id[0].toUpperCase() + id.slice(1)}
                </Button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 text-xs text-muted-foreground">Radius</p>
            <div className="flex gap-2" aria-label="Preview radius">
              {(["small", "medium", "large"] as const).map((size) => (
                <Button
                  key={size}
                  size="sm"
                  variant={radius === size ? "secondary" : "ghost"}
                  aria-pressed={radius === size}
                  onClick={() => setRadius(size)}
                >
                  {size[0].toUpperCase() + size.slice(1)}
                </Button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between gap-4">
            <Button
              variant="tertiary"
              size="icon-sm"
              aria-label={
                dark
                  ? "Switch preview to light mode"
                  : "Switch preview to dark mode"
              }
              onClick={() => setDark(!dark)}
            >
              {dark ? <SunIcon /> : <MoonIcon />}
            </Button>
            <TextLink href={`/themes?${query}`}>Open theme builder</TextLink>
          </div>
        </div>
      </div>
    </Section>
  )
}

const templateNames = ["dashboard", "mail", "chat", "finances", "crm"] as const
export function TemplateShowcase() {
  const [tab, setTab] =
    React.useState<(typeof templateNames)[number]>("dashboard")
  return (
    <Section id="templates">
      <SectionHeader
        eyebrow="Interface templates"
        title="Build beyond"
        muted="individual components."
        description="Explore how the components come together across five app layouts. Copy a template as a starting point for your own interface."
      />
      <div className="mt-8 flex flex-wrap gap-2" aria-label="Template previews">
        {templateNames.map((name) => (
          <Button
            key={name}
            aria-pressed={tab === name}
            variant={tab === name ? "secondary" : "ghost"}
            onClick={() => setTab(name)}
          >
            {name === "crm" ? "CRM" : name[0].toUpperCase() + name.slice(1)}
          </Button>
        ))}
      </div>
      <div className="wall-template mt-6 overflow-hidden rounded-3xl p-3 sm:p-8">
        <div className="overflow-hidden rounded-2xl border border-border bg-background">
          <div className="flex items-center gap-4 border-b border-border px-5 py-3">
            <WindowDots />
            <span className="text-xs text-muted-foreground">
              herocn / {tab}
            </span>
            <span className="ml-auto text-xs text-muted-foreground">
              UI preview
            </span>
          </div>
          <div className="overflow-auto">
            <div className="h-[520px] min-w-[760px]" inert>
              <DemoTemplates tab={tab} />
            </div>
          </div>
        </div>
      </div>
      <div className="mt-5 flex flex-wrap justify-between gap-3 text-sm">
        <p className="text-muted-foreground">
          Sample interfaces with demo data. Connect your own application logic.
        </p>
        <TextLink href={`/themes?template=${tab}`}>
          Explore this template
        </TextLink>
      </div>
    </Section>
  )
}

const skillLabels = ["Restyle", "Customize", "Visualize", "Compose"]
const skillDetails = [
  "Apply HeroUI styling",
  "Set colors, fonts, and radius",
  "Preview a complete design system",
  "Build landing pages and docs",
]
export function SkillsShowcase() {
  const [index, setIndex] = React.useState(0)
  const skill = skills[index]
  return (
    <Section id="skills">
      <SectionHeader
        eyebrow="Four agent skills"
        title="Build with"
        muted="your coding agent."
        description="Four skills help your coding agent restyle components, apply a theme, add previews, and build page layouts."
      />
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div className="flex flex-col gap-2">
          {skills.map((item, i) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
              className={`group flex items-center gap-5 rounded-2xl px-5 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-ring ${index === i ? "bg-surface-secondary" : "hover:bg-surface"}`}
            >
              <span className="font-mono text-sm text-muted-foreground">
                0{i + 1}
              </span>
              <span className="flex-1">
                <span className="block font-display text-2xl tracking-tight">
                  {skillLabels[i]}
                </span>
                <span className="mt-1 block text-sm text-muted-foreground">
                  {skillDetails[i]}
                </span>
              </span>
              <ArrowRightIcon className="size-4 text-muted-foreground" />
            </button>
          ))}
        </div>
        <div className="flex min-w-0 flex-col justify-center gap-6 rounded-3xl bg-surface-secondary p-6 sm:p-10">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <SparklesIcon className="size-4" />A prompt to start with
          </div>
          <p className="font-display text-2xl leading-snug tracking-tight sm:text-3xl">
            “{skill.prompts[0]}”
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {skill.description}
          </p>
          <Command value={skill.install} />
          <TextLink href={`/docs/skills/${skill.name}`}>
            Read the skill guide
          </TextLink>
        </div>
      </div>
    </Section>
  )
}

export function InstallationSection() {
  return (
    <Section id="installation">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeader
            eyebrow="The shadcn registry"
            title="Copy the source."
            muted="Make it your own."
          />
          <p className="mt-6 max-w-md text-muted-foreground">
            The CLI copies the source into your app. Read it, change it, and
            build on it with your existing Base UI primitives.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            Registry requirements: shadcn Base UI, Tailwind v4, and CSS
            variables. The restyling skill also supports existing Radix
            projects.
          </p>
          <div className="mt-6">
            <TextLink href="/docs/installation">Installation guide</TextLink>
          </div>
        </div>
        <div className="flex min-w-0 flex-col gap-5 rounded-3xl border border-border p-6 sm:p-8">
          <CodeIcon className="size-6 text-muted-foreground" />
          <p className="text-sm font-medium">01 / Add the registry</p>
          <Command
            value={
              'npx shadcn@latest registry add "@herocn=https://herocn.sagarkemble.dev/r/{name}.json"'
            }
          />
          <p className="text-sm font-medium">02 / Add your first component</p>
          <Command value="npx shadcn@latest add @herocn/button" />
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <LayersIcon className="size-4" />
            Source files, ready to make your own.
          </div>
        </div>
      </div>
    </Section>
  )
}

export function LandingFooter() {
  return (
    <>
      <Section className="pb-20 text-center sm:pb-32">
        <h2 className="display-closing">
          Start your
          <br />
          <span className="text-muted-foreground/60">next project.</span>
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button
            nativeButton={false}
            role="link"
            render={<Link href="/docs/installation" />}
          >
            Start building <ArrowRightIcon />
          </Button>
          <Button
            variant="tertiary"
            nativeButton={false}
            role="link"
            render={<Link href="/themes" />}
          >
            Explore themes
          </Button>
        </div>
      </Section>
      <footer className="site-container">
        <div className="flex flex-col justify-between gap-8 border-t border-border py-10 sm:flex-row">
          <div className="max-w-sm">
            <Wordmark />
            <p className="mt-4 text-sm text-muted-foreground">
              HeroUI’s visual language, in the shadcn ecosystem.
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              An independent project by Sagar Kemble. Built on the work of
              shadcn, Base UI, herocn, and HeroUI.
            </p>
          </div>
          <div className="flex flex-col gap-6">
            <nav
              aria-label="Footer"
              className="flex flex-wrap gap-x-6 gap-y-3 text-sm"
            >
              {[
                ["Components", "/docs/components"],
                ["Themes", "/themes"],
                ["Skills", "/docs/skills"],
                ["Registry", "/registry"],
                ["GitHub", "https://github.com/sagarkemble/herocn"],
              ].map(([label, href]) => (
                <Link
                  key={label}
                  href={href}
                  className="text-muted-foreground hover:text-foreground"
                >
                  {label}
                </Link>
              ))}
            </nav>
            <div className="self-start sm:self-end">
              <ThemeSegment />
            </div>
          </div>
        </div>
        <FooterGlow />
      </footer>
    </>
  )
}
