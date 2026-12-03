# Close Button

Use the standalone `CloseButton` for dismissal. When used as the render target of a Dialog trigger or close primitive, that primitive continues to own the overlay behavior.

- Default footprint is 24 × 24 px with a 16 px icon and a 12 px corner radius at the default theme.
- Use an accessible label. The fallback is “Close”; pass a contextual label where helpful.
- Preserve visible keyboard focus and reduce transition when reduced motion is requested.
- Press scale is 0.93; background uses the default surface and its theme-aware hover color.

[Official source, CSS and verification notes](https://heroui.com/en/docs/react/components/close-button).
