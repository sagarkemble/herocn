# carousel

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Carousel`, `type CarouselApi`, `CarouselContent`, `CarouselItem`, `CarouselNext`, `CarouselPrevious`, `useCarousel`

## Rendered slots

`carousel`, `carousel-content`, `carousel-item`, `carousel-next`, `carousel-previous`

## State and motion hooks

No matching state selector; inspect `source.tsx` for transitions and interaction behavior.

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `useCarousel`: `function useCarousel()`
- `Carousel`: `function Carousel({ orientation = "horizontal", opts, setApi, plugins, className, children, ...props }: React.ComponentProps<"div"> & CarouselProps)`
- `CarouselContent`: `function CarouselContent({ className, ...props }: React.ComponentProps<"div">)`
- `CarouselItem`: `function CarouselItem({ className, ...props }: React.ComponentProps<"div">)`
- `CarouselPrevious`: `function CarouselPrevious({ className, variant = "tertiary", size = "icon-sm", ...props }: React.ComponentProps<typeof Button>)`
- `CarouselNext`: `function CarouselNext({ className, variant = "tertiary", size = "icon-sm", ...props }: React.ComponentProps<typeof Button>)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
