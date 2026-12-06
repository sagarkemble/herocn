"use client"

import * as React from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { EqualIcon, MonitorIcon, MoonIcon, SunIcon } from "lucide-react"
import { siGithub } from "simple-icons"
import { cn } from "cn"

import { Button, buttonVariants } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { BrandIcon, ctaPrimary } from "./ui-bits"

const resources = [
  {
    title: "Registry",
    description: "Copy components into your app.",
    href: "/registry",
  },
  {
    title: "Installation",
    description: "Get started with herocn.",
    href: "/docs/installation",
  },
  {
    title: "Colors",
    description: "Explore the design tokens.",
    href: "/docs/colors",
  },
  {
    title: "Agent skills",
    description: "Restyle, customize, preview, compose.",
    href: "/docs/skills",
  },
]

const navLinkClass =
  "inline-flex h-8 items-center px-2 font-medium text-muted-foreground text-sm hover:text-foreground"

/** Text wordmark (no logo artwork copied). */
export function Wordmark({ className }: { className?: string }) {
  return (
    <a
      href="/"
      aria-label="herocn home"
      className={cn(
        "flex items-center gap-2 font-display text-[24px] leading-none font-semibold tracking-[-0.04em] sm:text-[30px]",
        className
      )}
    >
      <span
        aria-hidden
        className="flex h-[0.85em] w-[0.7em] items-end gap-[0.12em]"
      >
        <span className="h-full w-[0.24em] rounded-[0.08em] bg-foreground" />
        <span className="h-3/4 w-[0.24em] rounded-[0.08em] bg-foreground" />
      </span>
      herocn
    </a>
  )
}

export function ThemeSegment({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])
  return (
    <ToggleGroup
      aria-label="Theme"
      spacing={1}
      value={mounted && theme ? [theme] : []}
      onValueChange={(v) => v[0] && setTheme(v[0] as string)}
      className={cn("rounded-full bg-default p-0.5", className)}
    >
      {[
        { v: "light", i: SunIcon, l: "Light" },
        { v: "dark", i: MoonIcon, l: "Dark" },
        { v: "system", i: MonitorIcon, l: "System" },
      ].map(({ v, i: Icon, l }) => (
        <ToggleGroupItem
          key={v}
          value={v}
          aria-label={l}
          variant="ghost"
          size="icon-xs"
          className="rounded-full aria-pressed:bg-surface aria-pressed:text-foreground aria-pressed:shadow-sm"
        >
          <Icon className="size-3.5" />
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  )
}

export function SiteHeader() {
  const [scrolled, setScrolled] = React.useState(false)
  React.useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8)
    on()
    window.addEventListener("scroll", on, { passive: true })
    return () => window.removeEventListener("scroll", on)
  }, [])
  return (
    <header className="sticky top-0 z-50 flex w-full justify-center px-6 py-4 max-md:bg-background max-md:px-4 max-md:py-1">
      {/* heroui.com: background gradient fades in once you scroll */}
      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 -z-10 h-[calc(100%+1.5rem)] bg-linear-to-b from-background via-background/80 to-transparent transition-opacity duration-300 max-md:hidden",
          scrolled ? "opacity-100" : "opacity-0"
        )}
      />
      <div
        className={cn(
          "flex w-full max-w-5xl items-center justify-between transition-all duration-300 motion-reduce:transition-none max-md:h-12 md:grid md:grid-cols-[1fr_auto_1fr]",
          scrolled &&
            "md:max-w-3xl md:rounded-full md:bg-surface-secondary/80 md:px-6 md:py-3 md:pr-4 md:shadow-[inset_0_0_0_1px_var(--border)] md:backdrop-blur-lg"
        )}
      >
        <Wordmark className="justify-self-start" />
        <nav
          className={cn(
            "flex items-center gap-1 transition-transform duration-300 motion-reduce:transition-none max-md:hidden",
            scrolled && "md:-translate-x-1"
          )}
        >
          <Link href="/docs" className={navLinkClass}>
            Docs
          </Link>
          <NavigationMenu>
            <NavigationMenuList className="gap-1">
              <NavigationMenuItem>
                <NavigationMenuTrigger className="h-8 bg-transparent px-2 text-sm font-medium text-muted-foreground hover:bg-transparent hover:text-foreground data-[popup-open]:bg-transparent data-[popup-open]:text-foreground">
                  Resources
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <ul className="grid w-[30rem] grid-cols-2 gap-1 p-1">
                    {resources.map((p) => (
                      <li key={p.title}>
                        <NavigationMenuLink
                          href={p.href ?? "#"}
                          className="flex flex-col items-start gap-1"
                        >
                          <span className="text-sm font-medium">{p.title}</span>
                          <span className="text-xs leading-snug text-muted-foreground">
                            {p.description}
                          </span>
                        </NavigationMenuLink>
                      </li>
                    ))}
                  </ul>
                </NavigationMenuContent>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
          <Link href="/themes" className={navLinkClass}>
            Themes
          </Link>
          <Link href="/docs/skills" className={navLinkClass}>
            Skills
          </Link>
        </nav>
        <div className="flex h-8 items-center gap-5 justify-self-end max-md:gap-1.5">
          <a
            href="https://github.com/sagarkemble/herocn"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub repository"
            className={cn(
              "flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground max-lg:hidden",
              scrolled && "hidden"
            )}
          >
            <BrandIcon path={siGithub.path} title="GitHub" className="size-4" />
          </a>
          <div className="flex transition-[opacity,visibility] duration-200 motion-reduce:transition-none">
            <Button
              nativeButton={false}
              role="link"
              render={<Link href="/docs/installation" />}
              className={cn(ctaPrimary, "max-md:h-9 max-md:px-3 max-sm:w-auto")}
            >
              Get started
            </Button>
          </div>
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  aria-label="Open menu"
                />
              }
            >
              <EqualIcon />
            </SheetTrigger>
            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-1 px-4">
                {(
                  [
                    ["Docs", "/docs"],
                    ["Themes", "/themes"],
                    ["Skills", "/docs/skills"],
                    ["Registry", "/registry"],
                  ] as const
                ).map(([label, href]) => (
                  <a
                    key={label}
                    href={href}
                    className={buttonVariants({
                      variant: "ghost",
                      className: "justify-start",
                    })}
                  >
                    {label}
                  </a>
                ))}
                <Separator className="my-2" />
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Theme</span>
                  <ThemeSegment />
                </div>
                <Button
                  nativeButton={false}
                  role="link"
                  render={<Link href="/docs/installation" />}
                  className={cn(ctaPrimary, "mt-3")}
                >
                  Get started
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
