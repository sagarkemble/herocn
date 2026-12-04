# herocn demo + registry

Next.js app that restyles shadcn/ui (Base UI, nova) to HeroUI v3 and **publishes those files as a shadcn registry** (`@herocn`).

**Full spec for agents / new chats:** [docs/PROJECT.md](./docs/PROJECT.md).

**Official HeroUI parity:** [source baselines and component references](./reference/heroui/README.md). Run `bun run test:parity` to check the site and generated registry are in sync.

Canonical component and styling reference: [design-reference/](./design-reference/README.md). It contains exact UI source, per-component contracts, and the shared theme CSS.

Live site: [https://herocn.sagarkemble.dev](https://herocn.sagarkemble.dev). Docs: [REGISTRY.md](./REGISTRY.md). Catalog: [/registry](https://herocn.sagarkemble.dev/registry). JSON: [/r/registry.json](https://herocn.sagarkemble.dev/r/registry.json).

## Project perspective

**herocn is HeroUI in the shadcn ecosystem:** HeroUI's premium visual language with shadcn's open, copyable source and familiar primitives. It keeps the primitive layer (Base UI or Radix, props, exports, and accessibility) and improves the experience layer (tokens, states, motion, composition, and a live design-system preview).

The intended workflow is:

`shadcn → shadcn-to-heroui → heroui-customize → visualize-design-system → heroui-taste`

The goal is that every project can ship its own design-system page and tune it as part of normal product work, rather than treating that page as a separate afterthought. See the [full project perspective and rules](./docs/PROJECT.md).

```bash
npx shadcn@latest registry add "@herocn=https://herocn.sagarkemble.dev/r/{name}.json"
npx shadcn@latest add @herocn/button
```

## Local development

This repo uses [Bun](https://bun.sh).

```bash
bun install
bun run dev
```

```bash
bun run build
bun run start
```

## Agent skills

Docs: [/docs/skills](https://herocn.sagarkemble.dev/docs/skills). After this repo is on GitHub:

```bash
npx skills add sagarkemble/herocn --skill shadcn-to-heroui
npx skills add sagarkemble/herocn --skill heroui-customize
npx skills add sagarkemble/herocn --skill visualize-design-system
npx skills add sagarkemble/herocn --skill heroui-taste
```

Zips: [`/skills/shadcn-to-heroui.zip`](https://herocn.sagarkemble.dev/skills/shadcn-to-heroui.zip), [`/skills/heroui-customize.zip`](https://herocn.sagarkemble.dev/skills/heroui-customize.zip), [`/skills/visualize-design-system.zip`](https://herocn.sagarkemble.dev/skills/visualize-design-system.zip), [`/skills/heroui-taste.zip`](https://herocn.sagarkemble.dev/skills/heroui-taste.zip).

## Adding components (this repo)

```bash
npx shadcn@latest add button
```

This will place the ui components in the `components` directory.

## Using components

To use the components in your app, import them as follows:

```tsx
import { Button } from "@/components/ui/button";
```

## Landing pass 3 notes
- heroui.com's marketing-page source is not public (heroui-inc/heroui only ships `apps/docs`), so layout values were taken from the live site's CSS/DOM and measured section by section.
- Headline font: heroui.com uses Britti Sans (commercial). We use Inter Tight via next/font; `display-statement` pins `line-height: 1` to match Britti's `normal` metrics.
- Hero glyphs are our own SVG drawings using the same technique (white outline, gradient fill, blur/scale cross-fade). No heroui.com images, logos or wallpapers are copied; wallpapers are explicit-colour CSS gradients (light + dark variants in `app/globals.css`).
