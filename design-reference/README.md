# herocn design reference

This folder is the project's local reference for the HeroUI look implemented on shadcn/Base UI. It is self-contained; the separate `herocn-refrence/` checkout is provenance, not an input to this folder.

## Source of truth

- `components/<name>/source.tsx` is the exact canonical implementation for each UI component. It defines every prop, default, export, slot, class, state selector, and transition. Internal imports use this project's `@/components/ui` and `@/hooks` aliases; the reference repository used `@/registry/new-york-v4`.
- `styles/theme.css` is the canonical shared stylesheet from the reference project. It defines light and dark tokens, Tailwind mappings, focus and press utilities, and skeleton motion.
- `components/<name>/contract.md` is a searchable guide to the source file. If a guide and source disagree, correct the guide from the source.

The 63 components published by the reference registry are included. `direction` is also included because the reference has its source file and this project publishes it as a UI component.

## Using the reference

When changing `components/ui/<name>.tsx`, compare it with `components/<name>/source.tsx` first. If the requested behavior intentionally differs, update the canonical source and its contract in the same change. For shared styling, start with `styles/theme.css`, then sync the corresponding rules in `app/globals.css` and the registry generator. Regenerate `registry.json`, `public/r/`, and the relevant skill bundle after a distributed change.

The application loads Inter with `next/font`, while `styles/theme.css` names Inter directly. This is a font-loading adaptation; the UI component source is otherwise copied exactly after import translation. The app also has landing-only CSS outside this reference.

Provenance: `herocn-refrence/apps/docs/src/registry/new-york-v4/ui/` and `herocn-refrence/apps/docs/src/app/theme.css` from the user-provided reference checkout. See `LICENSE-herocn` for its MIT terms. The source comparison was made on 2026-12-04.
