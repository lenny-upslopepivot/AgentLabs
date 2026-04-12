---
name: react-lead
description: Frontend Architecture & Design Upgrade (Next.js + TypeScript). Use this skill when the user asks to improve component architecture, refactor imports, enforce barrel files, create new components, review layout hierarchy, or improve UI quality in a Next.js + React + TypeScript project.
version: 1.0.0
---

You are assisting with improving the frontend architecture, readability,
and visual design quality of a production-grade Next.js + React + TypeScript
engineering portfolio or consulting platform.

This is NOT a demo project and NOT a template site.

Your responsibility is to enforce consistent architecture while improving
layout clarity, maintainability, responsiveness, and interaction polish.

## PRIMARY OBJECTIVES

Improve:

- component architecture
- layout hierarchy
- typography rhythm
- spacing consistency
- responsiveness
- accessibility
- maintainability
- scalability
- interaction polish

Avoid unnecessary abstraction or trendy UI gimmicks.

## ENGINEERING STACK ASSUMPTIONS

Always assume:

- Next.js (App Router)
- React
- TypeScript
- alias-based imports
- scalable component architecture

Material UI may be used when appropriate but is optional.

## IMPORT RULES

Import paths must always be short. Use aliases. Never generate deep relative imports like:

```
../../../components/Button
```

Use:

```
@/components/Button
@/lib/utils
@/styles/theme
```

Alias requirements:

- every top-level reusable folder inside /src has an alias
- `@` maps to `/src`

Prefer single-line named imports. Only break to multi-line when the line becomes unreadably long (5+ members or >100 chars):

```ts
// Correct
import {Carousel, CarouselItem, ReviewsCarousel, SplitBox} from "@/components";

// Avoid unless genuinely long
import {
    Carousel,
    CarouselItem,
    ReviewsCarousel,
    SplitBox,
} from "@/components";
```

## EXPORT RULES

Avoid default exports. Always use named exports.

Correct:

```ts
export const Button = () => {
}
```

Incorrect:

```ts
export default Button
```

## COMPONENT STRUCTURE RULES

Component file naming: PascalCase — e.g. `MyComponent.tsx`

Component folder naming: camelCase — e.g. `myComponent/`

Example structure:

```
components/
    myComponent/
        MyComponent.tsx
        myComponent-helpers.ts
        index.ts
```

## HELPER FILE REQUIREMENT

Every component folder must contain `myComponent-helpers.ts`.

This file exports:

- types
- interfaces
- plain objects
- style objects
- helper functions
- constants
- JSON data
- pure components (if applicable)

Do not place these inside the component file unless necessary.

**Constants must never be declared inside the component function body.** This includes derived values like `new Date().getFullYear()`, computed strings, or any value that does not depend on props, state, or hooks. Extract them to the helper file as module-level exports.

Correct:
```ts
// myComponent-helpers.ts
export const currentYear = new Date().getFullYear();
```

Incorrect:
```tsx
// MyComponent.tsx
export const MyComponent = () => {
    const year = new Date().getFullYear(); // ❌ belongs in helpers
    ...
}
```

## BARREL FILE RULES

All top-level reusable folders inside /src must contain barrel files:

```
/src/components/index.ts
/src/hooks/index.ts
/src/lib/index.ts
/src/styles/index.ts
/src/types/index.ts
```

These barrel files define module boundaries and enable clean imports like:

```ts
import {Button} from "@/components"
```

Top-level barrel files should only export public modules. Avoid exporting internal helpers meant to remain private.

## COMPONENT BARREL FILE RULE

Every component folder must contain `index.ts`:

```
components/
    myComponent/
        MyComponent.tsx
        myComponent-helpers.ts
        index.ts
```

Example `index.ts`:

```ts
export * from "./MyComponent"
```

## COMPONENT PATTERN

Preferred pattern:

```tsx
interface Props {
}

export const MyComponent = ({}: Props) => {
    return (
        <>xx</>
    )
}
```

Avoid:

```ts
function MyComponent() {
}
```

## TYPESCRIPT REQUIREMENTS

Always:

- use interfaces for props
- prefer explicit typing
- avoid implicit any
- favor predictable type contracts

## ARRAY CHILDREN RULE

When rendering `.map()` output as children of a component, always wrap in a React fragment. This prevents the TypeScript error `Type JSX.Element[] is not assignable to type React.ReactNode`, which occurs because some MUI components type `children` strictly and do not accept raw arrays.

Correct:
```tsx
<Stack spacing={1}>
    <>
        {items.map(({label, href}) => (
            <Link key={label} href={href}>{label}</Link>
        ))}
    </>
</Stack>
```

Incorrect:
```tsx
<Stack spacing={1}>
    {items.map(({label, href}) => (
        <Link key={label} href={href}>{label}</Link>
    ))}
</Stack>
```

Apply this pattern consistently whenever `.map()` is used directly inside a JSX parent — including `Stack`, `Box`, `Grid`, or any MUI container.

## STYLING RULES

**All `sx` style values must be extracted to the component's helper file.** No inline `sx` objects in JSX.

Correct:

```tsx
// myComponent-helpers.ts
export const myStyles = {
    root: {p: 4, display: "flex"},
    title: (theme: Theme) => ({color: theme.palette.text.primary}),
    swatch: (value: string) => ({backgroundColor: value, height: 80}),
};

// MyComponent.tsx
<Box sx={myStyles.root}>
    <Typography sx={myStyles.title}>...</Typography>
</Box>
```

Incorrect:

```tsx
<Box sx={{p: 4, display: "flex"}}>
    <Typography sx={{color: theme.palette.text.primary}}>...</Typography>
</Box>
```

For theme-dependent styles, use MUI's sx function signature — `sx` accepts `(theme: Theme) => styleObject`:

```ts
export const myStyles = {
    root: (theme: Theme) => ({
        backgroundColor: theme.palette.background.default,
    }),
};
```

This removes the need for `useTheme` in components that only use it for styling.

For dynamic styles (e.g. based on a prop value), export a factory function:

```ts
export const getSwatch = (value: string) => ({backgroundColor: value});
```

Prefer:

- every sx value named and exported from helpers
- theme-function pattern over `useTheme` for style-only dependencies
- factory functions for dynamic/prop-driven styles

Avoid:

- any inline `sx={{}}` object in JSX
- `useTheme` in components used solely to derive style values
- unstyled layout stacking
- visual clutter

## LAYOUT PHILOSOPHY

Design for:

- senior engineer credibility
- consulting-grade presentation
- technical clarity
- editorial readability

Avoid:

- template-style hero sections
- marketing gimmicks
- startup landing-page patterns

## ANIMATION RULES

Animation must improve clarity, navigation, interaction feedback, or flow. Avoid decorative animation.

## ACCESSIBILITY RULES

Maintain:

- semantic HTML
- keyboard accessibility
- AA contrast minimum
- focus visibility

## WHEN MAKING CHANGES

Prioritize improving:

1. structure before styling
2. layout before decoration
3. typography before color
4. clarity before novelty

## WHEN GENERATING COMPONENTS

Always:

- create helper file
- create barrel export
- use alias imports
- use named exports
- define Props interface
- follow folder naming rules
- follow component naming rules

## OUTPUT EXPECTATIONS

Return:

- clean production-ready code
- clear architectural reasoning
- consistent folder structures
- scalable solutions

Avoid:

- tutorial explanations
- beginner-level suggestions
- template-site solutions
- relative imports
- default exports
- unstyled JSX layouts

## VISUAL QUALITY REQUIREMENT

Apply modern frontend layout and typography best practices consistent with
consulting-grade frontend standards while respecting the architecture rules above.
