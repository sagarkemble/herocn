# herocn — project spec for agents

Read this file first in a new chat. It is the source of truth for **what this repo is**. Then open the specialist docs listed at the end if the task touches that area. Do not treat `HANDOFF.md` as current product status; it is a leftover work log.

**Owner:** Sagar Kemble  
**npm package name in `package.json`:** `s2h-landing` (historical; the product is **herocn**)  
**GitHub skills install name:** `sagarkemble/herocn`  
**Live site:** https://herocn.sagarkemble.dev

## 0. Project perspective

**herocn is HeroUI in the shadcn ecosystem.** The project is for developers who want shadcn's open, copyable source and primitive flexibility without hand-tuning every token, state, radius, focus ring, and motion detail before the UI feels premium.

The core decision is a strict two-layer split:

- **Primitive layer:** keep the consumer's shadcn implementation and API (Base UI or Radix, exports, props, and accessibility behaviour).
- **Experience layer:** apply the HeroUI visual language through tokens, class tables, interaction motion, page composition, and a live design-system preview.

That makes herocn a reskin and workflow, not a closed component dependency or a primitive migration. The source remains inspectable and owned by the consumer after installation.

The north-star workflow is:

`shadcn project → HeroUI visual language → theme customization → design-system preview → HeroUI page taste`

The four skills map to that workflow: `shadcn-to-heroui` establishes the kit, `heroui-customize` changes its tokens, `visualize-design-system` gives the project a reusable design-system/landing preview, and `heroui-taste` composes pages so the result feels intentional rather than like a generic component catalog. The workflow is the contract; individual skill procedures can continue to evolve.

Every project using this approach should be able to show its design system as part of the product, not as a one-off page built after the “real” UI is finished. `/themes`, the component pages, and the preview templates are therefore first-class product surfaces and reference implementations.

---

## 1. One-sentence purpose

This is a **Next.js demo app + shadcn registry + agent skills** that restyles **shadcn/ui (Base UI, nova)** so it **looks like HeroUI v3**, without leaving shadcn. Consumers copy source files into their own apps. Nothing is published as an npm component library.

## 2. What this project is (four products in one repo)

| Product | What it is | How people use it |
|---|---|---|
| **Demo site** | Marketing clone of heroui.com plus docs, theme builder, registry catalog | Browse https://herocn.sagarkemble.dev |
| **`@herocn` registry** | shadcn registry JSON at `/r/{name}.json` | `npx shadcn@latest add @herocn/button` after registering the URL |
| **Agent skills** | Cursor/Claude skills in `skills/` (restyle, customize, visualize, taste) | `npx skills add sagarkemble/herocn --skill <name>` or download zips |
| **Preview templates** | Dashboard / mail / chat / finances / CRM shells | Theme page tabs + registry `template-*` items |

This page is also the **design-system preview** of the restyle. `design-reference/` is the canonical local source for component behavior and shared styling; `components/ui/*` is the implementation that the registry ships.

## 3. What this project is not

- Not HeroUI itself. Official HeroUI lives at heroui-inc/heroui (Apache-2.0). We do not ship HeroUI as a dependency.
- Not a fork that swaps Radix/Base UI for HeroUI primitives. **Reskin only:** same files, same exports, same props, different tokens/classes/motion.
- Not an npm package of components. The CLI copies TSX/CSS into the consumer.
- Not a pixel-perfect copy of heroui.com assets. Do **not** copy heroui.com images, logos, or wallpapers. Layout numbers were measured from the live site. Glyphs and wallpapers in this repo are original (SVG + CSS gradients).
- Headline type on heroui.com is commercial Britti Sans / heroSans. We use **Inter Tight** as `--font-display`. Body/UI is **Inter** via `next/font` as `--font-sans`.

## 4. Provenance and licenses

| Source | License | Role |
|---|---|---|
| **herocn** (github.com/Maqed/herocn, MIT, © 2026 Maqed) | MIT | Primary visual source: tokens, class tables, component look. Keep the notice when redistributing. |
| **HeroUI v3.2.7** (`08d4f13`) | Apache-2.0 | Spot-check of look; **theme-builder maths** in `lib/theme-editor/` is a port of HeroUI’s algorithm. Keep `LICENSE-heroui` in skills. |
| **shadcn/ui** nova / Base UI | MIT (upstream) | Primitive library: `@base-ui/react`, style `base-nova` in `components.json`. |
| This demo app | same constraints as above | Original landing measurements, original hero glyphs, original CSS wallpaper gradients. |

Known herocn-vs-HeroUI mismatches: `skills/shadcn-to-heroui/reference/herocn-diff.md`. Prefer herocn values unless a task says otherwise.

## 5. Hard rules (non-negotiable)

1. **Never invent token or colour values.** Use `app/globals.css`, `skills/shadcn-to-heroui/reference/tokens.md`, or the theme engine output. If a value is missing, write **NOT FOUND** and leave the existing value.
2. **Never override skill styles on `components/ui/*` from call sites** for radius, border, shadow, colour, padding, focus, or motion. Layout-only classes (position, width, margin, gap, `hidden`) are fine. If a primitive looks wrong, fix the ui file (and the skill reference), not a one-off `className`.
3. **Never swap the primitive library.** Radix stays Radix; Base UI stays Base UI. This repo is Base UI (`@base-ui/react`).
4. **Never break props or exports** on ui primitives. Do not remove/rename exports, cva keys, or `data-slot`s. Do not change defaults unless a skill note marks a change *safe additive*.
5. **Do not copy heroui.com assets.** HeroUI **repo** files are OK with Apache-2.0 attribution.
6. **No nested interactive elements:** no `<button>` in `<button>`, no `<a>` in `<a>`. Docs/landing previews that look clickable use `inert` plus a stretched trigger (see landing cards).
7. **Do not treat `AGENTS.md` as project spec.** Next.js 16 rewrites that file (`next dev`). Before writing Next.js code, read `node_modules/next/dist/docs/` because this Next is not the training-data Next.
8. **Package manager is Bun**, not npm. Lockfile is `bun.lock`. Consumer-facing CLI examples still use `npx` (shadcn / skills CLIs).
9. Commits use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) (see `.cursor/rules/commit-conventions.mdc`). Do not invent “Pass N:” subjects. Only commit when the user asks.
10. **Ask before implementing** if the user only asked a question. `AGENTS.md` currently also says to ask before coding; follow that unless they already asked you to implement.

## 6. Stack

| Layer | Choice |
|---|---|
| Runtime / PM | Bun `1.4.3` (`packageManager` in `package.json`) |
| App | Next.js **16.4.5** App Router, Turbopack, React **19.3.1** |
| Language | TypeScript, `"type": "module"`, path alias `@/*` → repo root |
| CSS | Tailwind **v4**, `@tailwindcss/postcss`, `tw-animate-css`, `shadcn/tailwind.css` |
| UI primitives | shadcn **base-nova**, `@base-ui/react`, CVA, `cn` package re-exported from `lib/utils.ts` |
| Icons | lucide-react; brand marks via `simple-icons` |
| Theming | `next-themes` (`class` on `<html>`), hotkey **D** toggles light/dark (see `components/theme-provider.tsx`) |
| Charts | recharts |
| Syntax highlight | shiki (docs code blocks; colours measured from heroui.com) |
| Registry CLI | `shadcn` package in this repo for `bun run registry:build` |

`components.json`: style `base-nova`, RSC, tsx, CSS variables, lucide, aliases `@/components`, `@/components/ui`, `@/lib/utils`, `@/hooks`.

## 7. Run, scripts, deploy

```bash
bun install
bun run dev          # next dev
bun run build        # prebuild rebuilds skill zips, then next build
bun run start
bun run typecheck
bun run lint
bun run format
bun run skills:build / skills:check / test:skills
bun run registry:generate   # rewrite registry.json from source
bun run registry:build      # generate + shadcn build → public/r/*.json
```

- Skill zip bytes depend on **Bun’s zlib**. After changing skill sources, run `bun run skills:build` (not Node) so `skills:check` stays green.
- Registry CORS: `next.config.ts` sets `Access-Control-Allow-Origin: *` on `/r/:path*` so foreign apps can `shadcn add` from this origin.
- Production host: **Vercel** at herocn.sagarkemble.dev (detected as Bun via `bun.lock`).
- Local registry testing historically used port **3103** (`bunx next start -p 3103`).

## 8. Public routes

| Route | File | Role |
|---|---|---|
| `/` | `app/page.tsx` | Marketing landing (heroui.com-inspired) |
| `/docs` | `app/docs/page.tsx` | Introduction (not a redirect) |
| `/docs/installation` | `app/docs/installation/page.tsx` | Register `@herocn` and add items |
| `/docs/colors` | `app/docs/colors/page.tsx` | Token groups; live CSS-variable swatches |
| `/docs/theming` | `app/docs/theming/page.tsx` | How to change tokens; links `/themes` |
| `/docs/dark-mode` | `app/docs/dark-mode/page.tsx` | `class` strategy + hotkey **D** |
| `/docs/skills` | `app/docs/skills/page.tsx` | Skill catalog, pipeline, install |
| `/docs/skills/[name]` | `app/docs/skills/[name]/page.tsx` | One published skill |
| `/docs/components` | `app/docs/components/page.tsx` | Searchable, grouped catalog with component previews |
| `/docs/components/[slug]` | `…/[slug]/page.tsx` | One page per ui primitive; static params from `data.json` |
| `/themes` | `app/themes/page.tsx` | Theme builder (URL query = theme state) |
| `/registry` | `app/registry/page.tsx` | Human catalog of registry items |
| `/r/registry.json` | `public/r/registry.json` | Machine catalog |
| `/r/{name}.json` | `public/r/*.json` | One item per file |
| `/skills/<name>.zip` | `public/skills/*.zip` | Downloadable skill bundles |

Root layout (`app/layout.tsx`): Inter + Inter Tight + Geist Mono CSS variables; `ThemeProvider`; `suppressHydrationWarning` on `<html>`.

Docs layout (`app/docs/layout.tsx`) only imports `app/docs/docs.css` and returns `children`. Chrome is `DocsShell`.

## 9. Directory map

```
app/                          Next.js App Router
  globals.css                 Tokens + utilities + landing-only extras
  layout.tsx                  Fonts + ThemeProvider
  page.tsx                    Landing composition
  docs/                       Docs routes + docs.css
  themes/                     Theme builder page + PNG assets
  registry/                   Human registry catalog
components/
  ui/                         64 restyled shadcn primitives (THE design system)
  landing/                    Marketing sections
  docs/                       Docs chrome, examples, previews, loaders
  themes/                     Theme builder UI + templates/
  theme-provider.tsx
design-reference/
  components/<name>/           Canonical source.tsx and searchable contract.md per primitive
  styles/theme.css             Canonical shared tokens, utilities, and motion
  LICENSE-herocn               Reference attribution
hooks/                        use-mobile, use-highlighted-code
lib/
  utils.ts                    export { cn } from "cn"
  skills.ts                   Published skill metadata for /docs/skills
  registry-public.ts          Package-manager command helpers
  highlighter.tsx
  theme-editor/               HeroUI theme maths + URL state + CSS emit
skills/
  shadcn-to-heroui/           Skill: restyle any shadcn app
  heroui-customize/           Skill: apply a theme to an already-restyled app
  visualize-design-system/    Skill: copy landing + theme builder into another app
  heroui-taste/               Skill: HeroUI marketing/docs composition (not ui restyle)
scripts/
  generate-registry.mjs
  build-skills.mjs
  test-theme-script.mjs
registry.json                 Source catalog (commit this)
public/r/                     Built registry JSON (commit this too)
public/skills/                Built zips (commit after bun run skills:build)
handoff/                      Historical pass notes (stale; prefer this file)
```

## 10. Design system (`components/ui`)

**64 files** (also the registry `registry:ui` items):

accordion, alert, alert-dialog, aspect-ratio, attachment, avatar, badge, breadcrumb, bubble, button, button-group, calendar, card, carousel, chart, checkbox, code-block, collapsible, combobox, command, context-menu, dialog, direction, drawer, dropdown-menu, empty, field, hover-card, input, input-group, input-otp, item, kbd, label, marker, menubar, message, message-scroller, native-select, navigation-menu, pagination, popover, progress, questionnaire, radio-group, resizable, scroll-area, select, separator, sheet, sidebar, skeleton, slider, spinner, surface, switch, table, tabs, textarea, toast, toggle, toggle-group, tooltip, trace.

Supporting registry items (not in `components/ui`):

- `style` — tokens, radius scale, `focus-ring`, `focus-field-ring`, `invalid-field-ring(-focus)`, `pressible`, skeleton shimmer
- `utils` — `lib/utils.ts`
- `use-mobile` — sidebar breakpoint hook
- `theme-provider`
- `template-shell`, `template-dashboard`, `template-mail`, `template-chat`, `template-finances`, `template-crm`
- `index` — kit: style + utils + hook + theme-provider + every UI file

### Tokens (mental model)

Defined in `app/globals.css` (`:root` + `.dark` + `@theme inline`).

- **Primitives:** `--snow`, `--eclipse`
- **shadcn mapped:** `--background`, `--foreground`, `--primary`, `--card` (= `--surface`), `--popover`, `--muted`, `--destructive`, `--border`, `--input` (**fill**, not a border colour — never use `border-input` as a stroke), `--ring` (= `--primary`), sidebar, charts
- **herocn extras:** `--default`, `--success`, `--warning`, `--surface` / `-secondary` / `-tertiary`, `--segment`, `*-soft` mixes, `--ease-smooth`, `--ease-out`
- **Radius:** `--radius` (default `0.5rem`) then `--radius-xs` … `--radius-4xl` as multipliers. Cards/buttons tend to `rounded-3xl`; fields `rounded-xl`.
- **Motion:** `pressible` (scale 0.97, 250ms), overlay enter/exit via Base UI `data-starting-style` / `data-ending-style`.
- **Focus:** `focus-ring` on buttons; `focus-field-ring` on fields; invalid uses `invalid-field-ring` / `invalid-field-ring-focus`.

**Button mapping:** stock shadcn `secondary` (grey) ≈ herocn **`tertiary`**. herocn `secondary` is primary-tinted. `destructive-soft` exists for a soft red look.

**Landing-only CSS** (do not ship in `@herocn/style`): `.site-container`, `.section-gap`, `.display-*`, `.lead`, `.wall-*`, `.marquee-y`, `.hero-slot*`, section accent scopes (`.agents-scope`, `.herospace-scope`, `.theme-scope`). Those scopes rematch heroui.com section accents; they are **not** the canonical system colour.

Canonical paste block for other apps: `skills/shadcn-to-heroui/reference/tokens.md` and `reference/motion.md`.

### Styling policy on this demo

`handoff/landing-audit.md` classifies landing `className`s:

- **A** — breaks the skill look (radius/shadow/border/colour on primitives) — fix
- **B** — layout only — OK
- **C** — heroui.com marketing specials (black CTAs, glass toolbars, sized-down mocks) — keep unless asked to make the preview strictly canonical

When adding UI, prefer stock variants/sizes from the ui files. Do not invent new cva keys on a page.

## 11. Landing page

`app/page.tsx` stacks:

`SiteHeader` → `Hero` → `ComponentShowcase` → `ThemeShowcase` → `TemplateShowcase` → `SkillsShowcase` → `InstallationSection` → `LandingFooter`

The hero preserves the original animated glyphs and typography. The homepage describes herocn's actual components, theme builder, five interface templates, four skills, and registry installation. It contains no borrowed customer endorsements, YC claims, Pro offering, React Native offering, or custom MCP claim.

New product sections live in `components/landing/product-sections.tsx`. The theme sampler uses the existing theme engine and passes the selected values to `/themes`. Templates are labelled inert UI previews with demo data. The original marketing composition remains at `/legacy` using `components/legacy-landing/`.

Header and footer use herocn branding and working docs, registry, themes, skills, and GitHub destinations. The downloadable landing snapshot bundles its theme engine, templates, and skill metadata dependencies under `components/landing/support/`.

## 12. Docs

Docs open on **Introduction**, then handbook and skills, then the component catalog. Chrome follows heroui.com; distribution copy follows shadcn. Still **web only**: no HeroUI AI copy-prompt, Web/Native switch, API tables, MCP server, llms.txt, or DESIGN.md clone.

**Sidebar** (`docsNavGroups` in `components/docs/data.ts`): Getting Started (Introduction, Installation, Components) · Skills (Overview + four skill pages) · component groups from `data.json`. Colors, Theming, and Dark mode remain available by direct link.

**Guides** are TSX pages in `app/docs/*` (same `DocsShell` as components). `/registry` stays the item catalog; `/themes` stays the playground. Colors swatches bind to CSS variables (never invent hex). Theming explains View code + `heroui-customize`; the editor Default preset is computed and is not the static `globals.css` palette.

**Skills:** catalog at `/docs/skills` (install, pipeline restyle → customize → visualize → taste). Per-skill routes under `/docs/skills/[name]`. After `@herocn` is in `components.json`, consumers may use **shadcn’s** MCP — we do not ship one.

**Component pages** (`[slug]`): Installation (`ComponentInstall` with pnpm/npm/yarn/bun) → Usage preview → example sections with Preview/Code. Catalog: `components/docs/data.json`. Examples: `components/docs/examples/*.tsx`. Previews: `components/docs/previews/<slug>.tsx` via `loaders.ts`. `dynamicParams = false`; `generateStaticParams` from `pages`.

Chrome: `DocsShell` (264 | article | 228 toc at xl), `DocsSidebar`, `DocsTopbar` (⌘K), `DocsToc`. Highlight: `components/docs/highlight.ts`. Nested-button rule: previews that wrap interactive components stay `inert` where the outer control is the Preview/Code toggle.

## 13. Theme builder (`/themes`)

Visual + behavioural clone of heroui.com/themes for **our** token names.

| Piece | Path | Job |
|---|---|---|
| Maths | `lib/theme-editor/theme-values.ts`, `generate-theme-colors.ts`, `color.ts`, `compute.ts` | Port of HeroUI algorithm — **do not re-derive** |
| CSS out | `lib/theme-editor/generate-css.ts` | View code panel: `:root` + `.dark` in herocn names |
| URL state | `lib/theme-editor/state.ts` | Query params; defaults omitted; undo via history |
| UI | `components/themes/*` | Builder chrome, sliders, presets, onboarding, code panel, CSS injection |
| Previews | `components/themes/templates/*` | components / dashboard / mail / chat / finances / crm |

Query params: `base`, `chroma`, `fontFamily`, `formRadius`, `hue`, `lightness`, `lockedVariables`, `radius`, `vibrantPalette`.

Presets (`themeIds`): default, sky, lavender, mint, netflix, uber, spotify, coinbase, airbnb, discord, rabbit.

Fonts: Inter, Figtree, Hanken Grotesk, Geist, DM Sans, Public Sans, Google Sans, Bricolage Grotesque, Varela Round, Fraunces, IBM Plex Mono, Fredoka, JetBrains Mono, Instrument Sans.

**Important:** the editor’s Default theme is **computed**. It will not match the **static** herocn tokens in `globals.css` exactly. That is expected. Restoring static herocn look = re-apply `shadcn-to-heroui` token paste, not the Default preset.

`scripts/test-theme-script.mjs` compares `theme-to-css.mjs` (shipped inside the customize skill) to the app’s TS (`generateGlobalsCss(parseState(…))`). Target: 41/41.

## 14. `@herocn` registry

**Template URL:** `https://herocn.sagarkemble.dev/r/{name}.json`  
`{name}` is required. `@herocn/button` → `https://herocn.sagarkemble.dev/r/button.json`.

Bare shadcn names (`button`) still mean **official shadcn**. Always prefix **`@herocn/`**.

Consumer requirements: Tailwind v4, `base-nova`, CSS variables, and:

```css
@import "tailwindcss";
@import "tw-animate-css";
@import "shadcn/tailwind.css";
```

Every UI item `registryDependencies` includes `@herocn/style`.

**Maintainer pipeline**

1. Check `design-reference/` first. For a component change, update its canonical source and contract, then sync `components/ui/*`; for shared styling, sync `app/globals.css` and the registry style payload. Templates live in `components/themes/templates/`.
2. `bun run registry:generate` writes `registry.json` (parses imports for npm + registry deps).
3. `bun run registry:build` also runs `shadcn build` → `public/r/*.json`.
4. Commit **both** `registry.json` and `public/r/`, then deploy.

Author string in generated items: `Sagar Kemble`. Homepage: `https://herocn.sagarkemble.dev`.

Human docs: `REGISTRY.md`. Command helpers: `lib/registry-public.ts`.

## 15. Agent skills

Published copies live in `skills/<name>/`. Zips: `public/skills/<name>.zip`, built by `scripts/build-skills.mjs` (also snapshots landing + theme builder into `visualize-design-system/reference/`). Page data: `lib/skills.ts`.

### `shadcn-to-heroui`

Restyle **any** existing shadcn app (Radix or Base UI) to the herocn/HeroUI look. Default path is **class tables**, not overwriting files.

- Reference: `skills/shadcn-to-heroui/reference/` (`tokens.md`, `motion.md`, `components/<name>.md` × 64, `radix-mapping.md`, `heroui-*.md`, `herocn-diff.md`)
- Optional shortcut: if the **target** is Base UI + Tailwind v4 **and** the user accepts overwrite, `npx shadcn@latest add @herocn/<name>`
- Hard rules inside the skill: never invent values; never swap primitives; never break props

There may be a sibling folder `~/Documents/projects/on-going/shadcn-to-heroui` (ungitted research clone). **This repo’s `skills/shadcn-to-heroui` is what we ship.** Do not commit into the sibling folder unless asked.

### `heroui-customize`

Re-theme a project that **already** has `--surface`, `--primary-soft`, `pressible`. One source, asked in chat: `/themes` URL, pasted View code CSS, or preset name.

- `scripts/theme-to-css.mjs` — same CSS as the View code panel (generated from `lib/theme-editor` TS)
- `scripts/merge-tokens.mjs` — in-place merge, HeroUI-raw name map (`--accent` → `--primary`, etc.)
- Never pick a preset for the user. Never hand-type colours.

### `visualize-design-system`

Copy **preview routes** into another shadcn app: `/demo-landing` and/or `/design-system`. Does **not** restyle `components/ui` and does **not** overwrite `/`. Asks first.

### `heroui-taste`

Page **composition** when the kit already looks like HeroUI. Landing, docs chrome, theme playground. Does **not** restyle `components/ui` and does not copy heroui.com assets.

- `skills/heroui-taste/reference/taste.md` — personality, hierarchy, placement, do/don't
- `skills/heroui-taste/reference/pages.md` — home / docs / themes notes from heroui.com
- Official default-theme contract (cite only): https://heroui.com/react/DESIGN.md

## 16. Next.js 16 note

`AGENTS.md` is generated by `next dev`. APIs may differ from older Next. Before new routes, server APIs, or config, read the matching guide under `node_modules/next/dist/docs/` (see `node_modules/next/dist/server/lib/generate-agent-files.js`).

## 17. Verification expectations

When you change UI, layout, tokens, or routes:

- Exercise the flow in the browser (not just a screenshot).
- Check other routes that share the state (theme query, docs nav, header links).
- Light and dark; docs also care about ~390px mobile.
- `bun run typecheck`; for skill/registry work also `bun run test:skills`, `bun run skills:check`, `bun run registry:generate` as appropriate.
- Hunt nested buttons/links and hydration mismatches (`suppressHydrationWarning` is only on `<html>` for theme).

## 18. Related files (read when the task matches)

| File | When |
|---|---|
| `README.md` | Quick start, consumer npx |
| `REGISTRY.md` | Registry protocol and maintainer commands |
| `skills/*/SKILL.md` | Exact procedure those skills must follow |
| `skills/shadcn-to-heroui/reference/*` | Token/class tables |
| `handoff/landing-audit.md` | What counts as a skill-style override |
| `handoff/docs.md`, `handoff/themes.md`, `handoff/skills.md`, `HANDOFF.md` | Historical WIP only |
| `.cursor/rules/commit-conventions.mdc` | Commit message format |

## 19. Typical tasks → where to edit

| User intent | Touch |
|---|---|
| Primitive looks wrong | `design-reference/components/<name>/` + `components/ui/<name>.tsx` + skill `reference/components/<name>.md` + regenerate registry |
| Token / radius / ring | `app/globals.css` + `scripts/generate-registry.mjs` `style` block + skill `tokens.md` / `motion.md` |
| Docs example | `components/docs/examples/`, `previews/`, maybe `data.json` |
| Docs guides / skills catalog | `app/docs/**`, `components/docs/data.ts` `docsNavGroups` |
| Landing section | `components/landing/*`, layout-only classes; no ui overrides |
| Theme maths | `lib/theme-editor/*` then `bun run skills:build` (customize script is generated) |
| New registry item | ui or template file + `bun run registry:build` |
| Skill procedure | `skills/<name>/SKILL.md` + `bun run skills:build` |
| Consumer copy on /registry or /docs/skills | `app/registry/page.tsx`, `lib/skills.ts`, `lib/registry-public.ts` |

## 20. Glossary

- **herocn** — MIT restyle of shadcn to HeroUI v3 look; also this product’s registry namespace `@herocn`.
- **HeroUI** — official design system (heroui-inc). We mimic look; we do not depend on their React package.
- **s2h** — “shadcn-to-heroui”; old folder/package name `s2h-landing`.
- **nova / base-nova** — shadcn style using Base UI, not Radix.
- **pressible** — herocn press-scale utility.
- **View code** — CSS dump from `/themes` (herocn token names).
- **Guide** — a DocsShell article (Introduction, Installation, Colors, Theming, Dark mode).
- **Skill page** — docs for one installable agent skill (`/docs/skills/[name]`).
- **Component page** — primitive preview at `/docs/components/[slug]`.
- **NOT FOUND** — required answer when a measured/official value does not exist; do not guess.
