export const SKILLS_REPO = "sagarkemble/herocn"

export const skills = [
  {
    name: "shadcn-to-heroui",
    title: "Restyle shadcn components",
    description:
      "Restyle an existing shadcn/ui project so it looks and feels like HeroUI v3, without leaving shadcn. Tokens, radii, rings, and press motion. Keeps every export and primitive.",
    bullets: [
      "Edits globals.css and components/ui class tables from the bundled reference.",
      "Radix stays Radix; Base UI stays Base UI. Never invents values.",
      "Optional shortcut: install @herocn from the registry when the project is Base UI + Tailwind v4 and overwrite is OK.",
    ],
    prompts: [
      "Restyle this shadcn project to look like HeroUI.",
      "Run the shadcn-to-heroui skill on this repo.",
    ],
    install: `npx skills add ${SKILLS_REPO} --skill shadcn-to-heroui`,
    zipHref: "/skills/shadcn-to-heroui.zip",
  },
  {
    name: "heroui-customize",
    title: "Customize your theme",
    description:
      "Already have the HeroUI look in your project? Choose a theme in the builder or make your own, then share its URL with your coding agent. This skill applies that theme to your app.",
    bullets: [
      "Start with a HeroUI-styled project, using the restyle skill or the herocn registry.",
      "Pick a ready-made theme or adjust the colors, base, radius, and font in the theme builder.",
      "Paste the theme URL into your coding agent; the skill applies its tokens to your project.",
    ],
    prompts: [
      "Use the heroui-customize skill to apply this theme to my project: <paste theme URL>",
      "Apply the Spotify theme from the theme builder with heroui-customize.",
    ],
    install: `npx skills add ${SKILLS_REPO} --skill heroui-customize`,
    zipHref: "/skills/heroui-customize.zip",
  },
  {
    name: "visualize-design-system",
    title: "Landing + design system previews",
    description:
      "Ask whether to add a demo landing at /demo-landing and/or the theme builder at /design-system (dashboard, mail, chat, finances, CRM). Works with any shadcn registry. Does not restyle components/ui.",
    bullets: [
      "Asks first; never overwrites the homepage.",
      "Copies the herocn landing and /themes builder, then rewrites cn imports and nav links.",
      "Adds missing shadcn primitives from the project's own registry.",
    ],
    prompts: [
      "Add the design system theme builder at /design-system.",
      "Add both /demo-landing and /design-system with visualize-design-system.",
    ],
    install: `npx skills add ${SKILLS_REPO} --skill visualize-design-system`,
    zipHref: "/skills/visualize-design-system.zip",
  },
  {
    name: "heroui-taste",
    title: "Compose page layouts",
    description:
      "Build landing pages, documentation, and previews using HeroUI layout principles. Works with your existing styled components.",
    bullets: [
      "Use for landing pages, documentation, and the theme playground.",
      "Read reference/taste.md then the matching section in reference/pages.md.",
      "Never invent tokens or copy heroui.com assets; Inter Tight is display on herocn.",
    ],
    prompts: [
      "Rebuild this landing section with heroui-taste.",
      "Make the docs pages feel like HeroUI, not a generic catalog.",
    ],
    install: `npx skills add ${SKILLS_REPO} --skill heroui-taste`,
    zipHref: "/skills/heroui-taste.zip",
  },
] as const

export type PublishedSkill = (typeof skills)[number]
