## 🚨 What This Does Wrong (Intentionally)

This is actually the valuable part 👇

### Styling Problems
- ❌ Hardcoded colors (`#0000ff`, `#fff`)
- ❌ Random fonts (Comic Sans)
- ❌ No theme usage
- ❌ Inconsistent spacing + typography

### Architecture Issues
- ❌ No MUI layout system (Grid, Container)
- ❌ Mixed HTML + MUI components
- ❌ No separation of concerns

### Navigation Problems
- ❌ Uses `window.location.href` (full page reloads)
- ❌ No routing abstraction
- ❌ No link semantics (`<a>` missing)

### Accessibility Issues
- ❌ Clickable `<p>` and `<span>` elements
- ❌ No `aria-label`s
- ❌ No keyboard accessibility
- ❌ No focus states

### Responsiveness
- ❌ Not responsive at all
- ❌ Breaks on small screens

### Maintainability
- ❌ Everything inline
- ❌ Repeated code
- ❌ No reuse or config
- ❌ Hardcoded year
