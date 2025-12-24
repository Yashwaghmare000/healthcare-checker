# Dark Theme Quick Reference

## Theme Variable Reference

### Primary Colors
```css
--bg-primary       /* Page background */
--bg-secondary     /* Card/section background */
--bg-tertiary      /* Nested card background */
```

### Text Colors
```css
--text-primary     /* Main text (headings, content) */
--text-secondary   /* Secondary text (descriptions, info) */
--text-tertiary    /* Placeholder text, hints */
```

### Interactive Elements
```css
--input-bg         /* Input field background */
--input-border     /* Input field border */
--border-color     /* General borders, dividers */
```

### Special Colors
```css
--gradient-primary /* Purple gradient for buttons/headings */
--card-shadow      /* Shadow for cards */
--success          /* Success messages (#28a745 / #2ecc71) */
--warning          /* Warning messages (#ffc107 / #f39c12) */
--danger           /* Error messages (#dc3545 / #e74c3c) */
```

## Usage Examples

### Container Styling
```css
.container {
  background-color: var(--bg-primary);
  color: var(--text-primary);
  transition: background-color 0.3s ease, color 0.3s ease;
}
```

### Card Styling
```css
.card {
  background: var(--bg-secondary);
  box-shadow: var(--card-shadow);
  border: 1px solid var(--border-color);
  color: var(--text-primary);
}
```

### Input Styling
```css
.input {
  background-color: var(--input-bg);
  border: 2px solid var(--input-border);
  color: var(--text-primary);
}

.input::placeholder {
  color: var(--text-tertiary);
  opacity: 0.6;
}
```

### Button Styling
```css
.btn-primary {
  background: var(--gradient-primary);
  color: white;
}
```

### Text Hierarchy
```css
h1, .heading-primary {
  color: var(--text-primary);
}

p, .body-text {
  color: var(--text-secondary);
}

.hint, .placeholder {
  color: var(--text-tertiary);
}
```

## Adding Dark Theme to New Components

### Step 1: Identify all colors in your CSS
```css
/* BEFORE */
.my-component {
  background: white;
  color: #333;
  border: 1px solid #ddd;
}
```

### Step 2: Replace with theme variables
```css
/* AFTER */
.my-component {
  background: var(--bg-secondary);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
}
```

### Step 3: Add transition (optional)
```css
.my-component {
  background: var(--bg-secondary);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
  transition: background-color 0.3s ease, color 0.3s ease;
}
```

### Step 4: Test in both modes
1. Open component in light mode
2. Click 🌙 to switch to dark mode
3. Verify colors change
4. Verify text is readable
5. Verify all interactions work

## Light Mode Values

```
--bg-primary:       #ffffff        (White)
--bg-secondary:     #f8f9ff        (Light blue-gray)
--bg-tertiary:      #f0f0f0        (Light gray)
--text-primary:     #333333        (Dark gray)
--text-secondary:   #666666        (Medium gray)
--text-tertiary:    #999999        (Light gray)
--border-color:     #dddddd        (Light border)
--input-bg:         #ffffff        (White)
--input-border:     #ddd           (Light border)
```

## Dark Mode Values

```
--bg-primary:       #1a1a2e        (Dark navy)
--bg-secondary:     #16213e        (Medium dark)
--bg-tertiary:      #0f3460        (Dark blue)
--text-primary:     #e8e8e8        (Light white)
--text-secondary:   #b0b0b0        (Light gray)
--text-tertiary:    #808080        (Medium gray)
--border-color:     #333333        (Dark border)
--input-bg:         #0f3460        (Dark blue)
--input-border:     #444444        (Dark border)
```

## Debugging Theme Issues

### Issue: Colors not changing in dark mode
**Solution:** 
- Check that `data-theme="dark"` attribute exists in HTML
- Verify CSS variables are defined in both `:root` and `[data-theme="dark"]`
- Use browser dev tools to inspect computed styles

### Issue: Text not readable
**Solution:**
- Use `--text-primary` for main content
- Use `--text-secondary` for secondary content
- Use `--text-tertiary` only for placeholders
- Test contrast with browser accessibility tools

### Issue: Inputs invisible
**Solution:**
- Ensure `var(--input-bg)` is darker in dark mode
- Ensure `var(--input-border)` provides contrast
- Use `var(--text-primary)` for input text
- Add `color: var(--text-primary)` to input elements

### Issue: Buttons invisible
**Solution:**
- Use `var(--gradient-primary)` for primary buttons
- Use white text on gradient buttons
- Use themed borders for secondary buttons
- Test focus and hover states

## Theme Toggle Implementation

### In React Component
```jsx
import { useTheme } from '../context/ThemeContext';

function MyComponent() {
  const { isDark, toggleTheme } = useTheme();
  
  return (
    <button onClick={toggleTheme}>
      {isDark ? '☀️' : '🌙'}
    </button>
  );
}
```

### CSS Selector
```css
/* Light mode (default) */
.element {
  color: var(--text-primary);
}

/* Dark mode */
[data-theme="dark"] .element {
  /* Already handled by CSS variables, no need to repeat */
}
```

## Performance Tips

✅ Use CSS variables (no JavaScript overhead)
✅ Single transition for all colors (0.3s)
✅ No component re-renders needed
✅ localStorage for persistence
✅ Minimal bundle size impact

## Accessibility Checklist

- [ ] Text contrast meets WCAG AA (4.5:1 for normal text)
- [ ] Text is readable in both modes
- [ ] Focus indicators are visible
- [ ] Input placeholders use `--text-tertiary` with opacity
- [ ] Error states use `--danger` color
- [ ] Success states use `--success` color
- [ ] Icons are visible in both modes
- [ ] Links are underlined or clearly distinguishable

## Common Mistakes to Avoid

❌ Using hardcoded colors (e.g., `color: #333`)
❌ Only defining colors in `:root`
❌ Using `opacity: 0` instead of tertiary text color
❌ Using pure black/white in dark mode
❌ Forgetting to update borders
❌ Not testing focus states
❌ Forgetting theme transition
❌ Using different shadows in both modes

## Resources

- **Theme Variables File**: `src/styles/theme.css`
- **Theme Context**: `src/context/ThemeContext.js`
- **Implementation Guide**: `DARK_THEME_IMPLEMENTATION.md`
- **Verification Checklist**: `DARK_THEME_VERIFICATION.md`

---

**Last Updated:** December 9, 2025
