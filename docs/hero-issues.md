## 🚨 Why This Violates react-lead (Intentional)

### ❌ Architecture Violations
- Uses default export instead of named export
- No Props interface (not extensible or strongly typed)
- No folder structure (missing `hero/`, `Hero.tsx`, `index.ts`, helpers file)
- All logic, layout, and styling are combined in a single file (no separation of concerns)

---

### ❌ Styling Violations (Critical)
- Inline `sx={{}}` used directly in JSX instead of extracted style objects
- Inline `style={{}}` mixed with MUI styling system
- Hardcoded colors (`#0a0a0a`, `#ff0000`, `#fff`) instead of theme tokens
- No theme usage at all (`theme.palette`, `primary`, etc. ignored)
- Raw HTML elements (`<h1>`, `<p>`) used instead of MUI `Typography`
- No design system consistency or reusable style structure

---

### ❌ Import / Alias Violations
- Direct imports from `@mui/material` instead of barrel imports (`@/components`)
- No alias-based imports used (`@/`)
- No module boundary enforcement via `/src` barrels

---

### ❌ Layout Violations
- Raw flexbox layout without reusable layout primitives
- Fixed `100vh` height with no layout adaptability
- No responsiveness (no breakpoint-aware styling)
- No spacing system consistency (manual pixel values everywhere)

---

### ❌ Navigation Violations
- Uses `window.location.href` (forces full page reload)
- Uses `window.open` instead of router abstraction
- No decoupled navigation layer
- No consistent internal link handling strategy

---

### ❌ Accessibility Issues
- No aria labels for interactive elements
- Buttons rely only on visual styling for affordance
- Heading is not semantic via MUI Typography system
- No focus states or keyboard interaction enhancements

---

### ❌ Maintainability Problems
- Mixed concerns (UI, behavior, navigation logic all together)
- Hardcoded text content inside component
- No constants or configuration extraction
- No reusable logic or shared utilities
- No helper file separation
- Not scalable for team-based development

---

### ❌ react-lead Compliance Violations
- No helper file (`hero-helpers.ts`)
- No barrel export (`index.ts`)
- No named exports
- No alias-based imports
- No enforced component structure conventions
- No sx extraction to helper module
