# herocn

Language for the demo, `@herocn` registry, and agent skills that restyle shadcn (Base UI, nova) to a HeroUI v3 look.

## Language

**HeroUI in the shadcn ecosystem**:
The project perspective: preserve shadcn's open source and primitive layer while applying HeroUI's premium visual language and page taste. This is the canonical description of herocn.

**Primitive layer**:
The underlying shadcn implementation (Base UI or Radix), including exports, props, semantics, and accessibility behaviour.

**Experience layer**:
The tokens, class tables, state styling, motion, page composition, and previews that make the kit feel like HeroUI.

**Design-system preview**:
A first-class route that lets a project inspect and tune its tokens, components, and representative product surfaces. In this repo, `/themes` and the component pages are the reference implementation.

**Skill pipeline**:
The intended sequence `shadcn-to-heroui` → `heroui-customize` → `visualize-design-system` → `heroui-taste`. A project may use only the stages it needs, but the sequence explains how the pieces fit together.

**herocn**:
The product in this repo: demo site, shadcn registry namespace `@herocn`, and published skills. Not an npm component library.
_Avoid_: s2h-landing, HeroUI (as the package)

**HeroUI**:
The official design system (heroui-inc). We mimic look; we do not depend on `@heroui/react`.

**Guide**:
A DocsShell article that teaches the product (Introduction, Installation, Colors, Theming, Dark mode).
_Avoid_: docs page (when you mean a component preview)

**Skill page**:
Documentation for one installable agent skill under `/docs/skills/[name]`.
_Avoid_: UI for Agents (HeroUI’s group name)

**Component page**:
A primitive preview at `/docs/react/components/[slug]` (Install, Usage, examples).
_Avoid_: API reference

**Colors**:
The static herocn token set, shown as live CSS-variable swatches.
_Avoid_: theme (when you mean the palette itself)

**Theming**:
Changing those tokens via `/themes`, View code CSS, or `heroui-customize`.
_Avoid_: Colors

**Registry catalog**:
The human list of `@herocn` items at `/registry`, distinct from Installation.

**View code**:
The `:root` + `.dark` CSS dump from `/themes` in herocn token names.

**pressible**:
The herocn press-scale utility.

**NOT FOUND**:
The required answer when a measured or official value does not exist.
