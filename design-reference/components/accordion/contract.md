# accordion

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Accordion`, `AccordionContent`, `AccordionItem`, `AccordionTrigger`

## Rendered slots

`accordion`, `accordion-content`, `accordion-content-inner`, `accordion-item`, `accordion-trigger`, `accordion-trigger-icon`

## State and motion hooks

`aria-disabled`, `aria-expanded`, `data-ending`, `data-open`, `data-starting`, `focus-visible`, `motion-reduce`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Accordion`: `function Accordion({ className, variant = "default", hiddenUntilFound = true, ...props }: AccordionPrimitive.Root.Props & { variant?: AccordionVariant })`
- `AccordionItem`: `function AccordionItem({ className, ...props }: AccordionPrimitive.Item.Props)`
- `AccordionTrigger`: `function AccordionTrigger({ className, children, ...props }: AccordionPrimitive.Trigger.Props)`
- `AccordionContent`: `function AccordionContent({ className, children, ...props }: AccordionPrimitive.Panel.Props)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
