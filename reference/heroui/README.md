# herocn → official HeroUI: pre-implementation audit
December 3, 2026 · Read-only. No changes pushed or applied.

## Decision

Use official **HeroUI React v3** as the visual and interaction target. Use **Maqed's herocn** to see how the same design can be adapted to shadcn without replacing Base UI. Keep compatibility with your existing callers and registry. If you want a breaking official-API clone rather than visual/behavior parity over your existing API, decide that separately.

## What the audit verified

| Source | Snapshot and result |
|---|---|
| [Your GitHub source](https://github.com/sagarkemble/herocn/tree/fc01f11f50586f0581ae0cd084f5a464ae42ce39) | `main` `fc01f11`: 64 UI files, 64 component doc entries, and 64 registry UI entries. Their names agree. |
| [Maqed's GitHub source](https://github.com/Maqed/herocn/tree/5e3c6cccf529665e5e8032385dfa381e308859a8) | `main` `5e3c6cc`: same 64 UI filenames. 39 files are byte-identical to yours; 25 differ. Byte identity does not prove official parity, and a file difference does not prove a regression. |
| [Maqed's published component docs](https://herocn.dev/docs/components) | 64 catalog links. The docs trade the internal Direction utility for a Date Picker recipe. [Date Picker](https://herocn.dev/docs/components/date-picker) is written as Popover + Calendar and explicitly has no DatePicker root. |
| [Official HeroUI source](https://github.com/heroui-inc/heroui/tree/da6ff3be2c9086fc44aad5921daa304bc1b00ab3) and [React docs](https://heroui.com/en/docs/react/components) | `v3` `da6ff3b`, source packages report 3.2.8. The 73 open React component links in the site sidebar match the source navigation list. The matrix also records auxiliary source folders separately. Do not mix Pro/AI catalog cards or native product pages into the open React core count. |

**Coverage: 38 mapped existing counterparts (30 same-name and 8 renamed), 16 partial or related, and 19 with no dedicated counterpart identified.** Those 19 are not necessarily the entire work list: some partials also need a dedicated component. No row is marked pixel-perfect from source alone. Individual live docs page requests returned HTTP 200 for 107 of 137 links in the bulk pass; the remaining links were identified from the live catalogs and reviewed against repository MDX. No live rendered comparison across all component states was completed.

### 19 gaps with no dedicated counterpart identified
- **Date and form:** DateField, DateRangePicker, TimeField, NumberField, SearchField.
- **Color:** ColorArea, ColorField, ColorPicker, ColorSlider, ColorSwatch and ColorSwatchPicker.
- **Feedback and layout:** Meter, ProgressCircle, ScrollShadow, Toolbar.
- **Other:** Chip, TagGroup, Link and Typography.

### 16 partial or related
close-button, checkbox-group, description, error-message, field-error, fieldset, form, text-field, date-picker, range-calendar, disclosure, disclosure-group, alert-dialog, list-box, avatar-group, autocomplete.

A few important distinctions: your Avatar already includes AvatarGroup and AvatarGroupCount; Field already includes FieldSet, FieldLegend, FieldDescription and FieldError. Verify behavior before duplicating them. Existing Collapsible, Accordion, ComboBox, Command, Select and Calendar cover related use cases, but are not automatic substitutes for DisclosureGroup, Autocomplete, ListBox or a segmented DatePicker.

### Confirmed source mismatches to fix before scaling out

| Area | Your current implementation | Official HeroUI target |
|---|---|---|
| [Button](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/button.css) | Medium is 36px across widths; generic .97 active scale and opacity/brightness variations | Medium 40px below md, 36px above; .98 small/.96 large; token-based hover/pressed, defined pending and icon/full-width handling |
| [Input](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/input.css) | Narrow padding, fixed small font, brightness hover and generic shadow | Field fill, border, hover and shadow, 16px text below sm and consistent padding; official focus/invalid/autofill states |
| [Card](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/card.css) | Hidden overflow, generic shadow and footer divider | Visible overflow, themed surface shadow, plain official footer; keep CardAction as an extension |
| [Modal](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/modal.css) / [AlertDialog](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/alert-dialog.css) | Fixed centering and popover/ring foundation | Dedicated overlay elevation/backdrop and responsive placement/scroll behavior; match release motion and focus behavior |
| [Select](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/select.css) | Shadow-xs/brightness trigger and drop-shadow popup | Themed field and overlay states; match control and menu dimensions and selection behavior |
| [Tabs](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/tabs.css) | 200ms ease-out indicator, generic shadow | 250ms fluid indicator motion and surface elevation; overflow controls |
| [Checkbox](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/checkbox.css) and [Switch](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/switch.css) | Simplified indicators, generic shadows, margin-based thumb movement | Animated check/minus and field elevation; switch geometry, colors and transform behavior |
| [Toast](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/packages/styles/components/toast.css) | Fixed flex row and generic shadow | Responsive grid, themed overlay elevation and official stack/drag/reduced-motion behavior |

Your previous skill's sampling intentionally accepted Maqed's styles as primary; that is not sufficient for your new exact-HeroUI goal. Reset the standard to official CSS and verify states visually before treating a migrated component as done.

## Proposed implementation sequence

1. Adopt shared token/state/motion settings with backward-compatible shadcn names. Make **Button, Input, Card, Dialog, Select and Tabs** the pilot. Compare computed styles/screenshots and interactions before bulk work.
2. Bring the mapped components up to the verified standard family by family. Keep any shadcn-only items and extra variants; give them shared styling without claiming an official baseline that does not exist.
3. Implement the gaps and partials in dependency order: field composition and input controls; date/time and color families; collection, feedback, layout, typography. Add registry metadata, install docs, examples and accessibility tests as each ships.
4. Regenerate the registry and skill artifacts; exercise the installed components in a clean shadcn consumer in addition to the demo. Verify light/dark, mobile/desktop, keyboard, touch, reduced motion and RTL where applicable.

See [component matrix](matrix.md) and [shared theme and motion](shared.md).

## Reference folder

The separate draft ZIP mirrors the proposed repository-root structure `reference/heroui/`: `README.md`, `shared.md`, `matrix.md`, and one `components/<name>.md` file per mapped entry. Each component file links pinned CSS and source, states the current coverage, and records motion signals and the verification still needed. Treat the references as notes, not as copied upstream code. Preserve upstream MIT/Apache notices when redistributing any adapted source. See the [official license](https://github.com/heroui-inc/heroui/blob/da6ff3be2c9086fc44aad5921daa304bc1b00ab3/LICENSE) and [Maqed license](https://github.com/Maqed/herocn/blob/5e3c6cccf529665e5e8032385dfa381e308859a8/LICENSE).
