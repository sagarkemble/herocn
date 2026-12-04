# questionnaire

The exact API, default values, class tables, state handling, and motion are defined in [source.tsx](./source.tsx). Shared color tokens, radius, focus utilities, and keyframes are defined in [theme.css](../../styles/theme.css).

## Public exports

`Questionnaire`, `QuestionnaireActions`, `QuestionnaireChoice`, `QuestionnaireChoices`, `QuestionnaireDescription`, `QuestionnaireError`, `QuestionnaireInput`, `QuestionnaireItem`, `QuestionnaireNext`, `QuestionnairePrevious`, `QuestionnaireProgress`, `QuestionnaireSkip`, `QuestionnaireSubmit`, `QuestionnaireTitle`

## Rendered slots

`questionnaire`, `questionnaire-actions`, `questionnaire-choice`, `questionnaire-choice-indicator`, `questionnaire-choice-indicator-check`, `questionnaire-choice-indicator-dot`, `questionnaire-choice-input`, `questionnaire-choice-label`, `questionnaire-choice-shortcut`, `questionnaire-choices`, `questionnaire-description`, `questionnaire-error`, `questionnaire-input`, `questionnaire-item`, `questionnaire-next`, `questionnaire-previous`, `questionnaire-progress`, `questionnaire-skip`, `questionnaire-submit`, `questionnaire-title`

## State and motion hooks

`aria-invalid`, `data-checked`, `data-disabled`, `focus-visible`

## Direct CSS variables

No direct `var(...)` usage. Token-backed utility classes are in `source.tsx`.

## Component signatures and defaults

- `Questionnaire`: `function Questionnaire({ className, ...props }: React.ComponentProps<typeof QuestionnairePrimitive.Root>)`
- `QuestionnaireProgress`: `function QuestionnaireProgress({ className, ...props }: React.ComponentProps<typeof QuestionnairePrimitive.Progress>)`
- `QuestionnaireItem`: `function QuestionnaireItem({ className, ...props }: React.ComponentProps<typeof QuestionnairePrimitive.Item>)`
- `QuestionnaireTitle`: `function QuestionnaireTitle({ className, ...props }: React.ComponentProps<typeof QuestionnairePrimitive.Title>)`
- `QuestionnaireDescription`: `function QuestionnaireDescription({ className, ...props }: React.ComponentProps<typeof QuestionnairePrimitive.Description>)`
- `QuestionnaireChoices`: `function QuestionnaireChoices({ className, ...props }: React.ComponentProps<typeof QuestionnairePrimitive.Choices>)`
- `QuestionnaireChoice`: `function QuestionnaireChoice({ children, className, variant = "default", ...props }: React.ComponentProps<typeof QuestionnairePrimitive.Choice> & { variant?: "default" | "secondary"; })`
- `QuestionnaireInput`: `function QuestionnaireInput({ className, variant = "default", ...props }: React.ComponentProps<typeof QuestionnairePrimitive.Input> & { variant?: "default" | "secondary"; })`
- `QuestionnaireError`: `function QuestionnaireError({ className, ...props }: React.ComponentProps<typeof QuestionnairePrimitive.Error>)`
- `QuestionnaireActions`: `function QuestionnaireActions({ className, ...props }: React.ComponentProps<"div">)`
- `QuestionnairePrevious`: `function QuestionnairePrevious({ children, className, size = "default", variant = "outline", ...props }: React.ComponentProps<typeof QuestionnairePrimitive.Previous> & Pick<React.ComponentProps<typeof Button>, "size" | "variant">)`
- `QuestionnaireSkip`: `function QuestionnaireSkip({ children, className, size = "default", variant = "outline", ...props }: React.ComponentProps<typeof QuestionnairePrimitive.Skip> & Pick<React.ComponentProps<typeof Button>, "size" | "variant">)`
- `QuestionnaireNext`: `function QuestionnaireNext({ children, className, size = "default", variant = "default", ...props }: React.ComponentProps<typeof QuestionnairePrimitive.Next> & Pick<React.ComponentProps<typeof Button>, "size" | "variant">)`
- `QuestionnaireSubmit`: `function QuestionnaireSubmit({ children, className, size = "default", variant = "default", ...props }: React.ComponentProps<typeof QuestionnairePrimitive.Submit> & Pick<React.ComponentProps<typeof Button>, "size" | "variant">)`

## Variant keys

No CVA variant table. Inspect source.tsx for conditional classes and defaults.

Every class, selector, and prop type remains in source.tsx.
