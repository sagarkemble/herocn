import { LandingReveals } from "@/components/landing/motion"
import { SiteHeader } from "@/components/landing/header"
import { Hero } from "@/components/landing/hero"
import {
  ComponentShowcase,
  ThemeShowcase,
  TemplateShowcase,
  SkillsShowcase,
  InstallationSection,
  LandingFooter,
} from "@/components/landing/product-sections"

export default function Page() {
  return (
    <div className="flex min-h-svh flex-col items-center overflow-x-clip">
      <LandingReveals />
      <SiteHeader />
      <main className="w-full flex-1">
        <Hero />
        <ComponentShowcase />
        <ThemeShowcase />
        <TemplateShowcase />
        <SkillsShowcase />
        <InstallationSection />
      </main>
      <LandingFooter />
    </div>
  )
}
