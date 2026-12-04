# combobox

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Combobox`, `ComboboxChip`, `ComboboxChips`, `ComboboxChipsInput`, `ComboboxCollection`, `ComboboxContent`, `ComboboxEmpty`, `ComboboxGroup`, `ComboboxInput`, `ComboboxItem`, `ComboboxLabel`, `ComboboxList`, `ComboboxSeparator`, `ComboboxTrigger`, `ComboboxValue`, `useComboboxAnchor`

## Rendered slots

`combobox`, `combobox-chip`, `combobox-chip-input`, `combobox-chip-remove`, `combobox-chips`, `combobox-clear`, `combobox-collection`, `combobox-content`, `combobox-empty`, `combobox-group`, `combobox-item`, `combobox-label`, `combobox-list`, `combobox-separator`, `combobox-trigger`, `combobox-value`, `input-group-button`

## State and motion hooks

`aria-invalid`, `data-closed`, `data-disabled`, `data-highlighted`, `data-open`

## Direct CSS variables

`--anchor-width`, `--available-height`

## Component signatures and defaults

- `Combobox`: `function Combobox< Value = string, Multiple extends boolean | undefined = false, >({ variant = "default", ...props }: ComboboxPrimitive.Root.Props<Value, Multiple> & { variant?: "default" | "secondary"; })`
- `ComboboxValue`: `function ComboboxValue({ ...props }: ComboboxPrimitive.Value.Props)`
- `ComboboxTrigger`: `function ComboboxTrigger({ className, children, ...props }: ComboboxPrimitive.Trigger.Props)`
- `ComboboxClear`: `function ComboboxClear({ className, ...props }: ComboboxPrimitive.Clear.Props)`
- `ComboboxInput`: `function ComboboxInput({ className, children, disabled = false, showTrigger = true, showClear = false, variant: variantProp, ...props }: ComboboxPrimitive.Input.Props & { showTrigger?: boolean; showClear?: boolean; variant?: "default" | "secondary"; })`
- `ComboboxContent`: `function ComboboxContent({ className, side = "bottom", sideOffset = 6, align = "start", alignOffset = 0, anchor, ...props }: ComboboxPrimitive.Popup.Props & Pick< ComboboxPrimitive.Positioner.Props, "side" | "align" | "sideOffset" | "alignOffset" | "anchor" >)`
- `ComboboxList`: `function ComboboxList({ className, ...props }: ComboboxPrimitive.List.Props)`
- `ComboboxItem`: `function ComboboxItem({ className, children, ...props }: ComboboxPrimitive.Item.Props)`
- `ComboboxGroup`: `function ComboboxGroup({ className, ...props }: ComboboxPrimitive.Group.Props)`
- `ComboboxLabel`: `function ComboboxLabel({ className, ...props }: ComboboxPrimitive.GroupLabel.Props)`
- `ComboboxCollection`: `function ComboboxCollection({ ...props }: ComboboxPrimitive.Collection.Props)`
- `ComboboxEmpty`: `function ComboboxEmpty({ className, ...props }: ComboboxPrimitive.Empty.Props)`
- `ComboboxSeparator`: `function ComboboxSeparator({ className, ...props }: ComboboxPrimitive.Separator.Props)`
- `ComboboxChips`: `function ComboboxChips({ className, ...props }: React.ComponentPropsWithRef<typeof ComboboxPrimitive.Chips> & ComboboxPrimitive.Chips.Props)`
- `ComboboxChip`: `function ComboboxChip({ className, children, showRemove = true, ...props }: ComboboxPrimitive.Chip.Props & { showRemove?: boolean; })`
- `ComboboxChipsInput`: `function ComboboxChipsInput({ className, ...props }: ComboboxPrimitive.Input.Props)`
- `useComboboxAnchor`: `function useComboboxAnchor()`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
