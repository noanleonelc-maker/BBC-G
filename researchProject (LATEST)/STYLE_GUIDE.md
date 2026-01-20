# Style Guide

## Color Palette

### Primary Colors
- **Purple Gradient**: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`
  - Light Purple: `#667eea`
  - Dark Purple: `#764ba2`

### Secondary Colors
- **Light Gray**: `#f5f7fa`
- **Medium Gray**: `#666` / `#888`
- **Dark Gray**: `#333` / `#555`
- **Light Border**: `#ddd` / `#eee`

### Status Colors
- **Success**: `#27ae60` (Green)
- **Warning**: `#ffc107` (Yellow)
- **Error**: `#e74c3c` (Red)
- **Info**: `#3498db` (Blue)

## Typography

### Font Stack
```css
font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
```

### Font Sizes
- Headings (H1): 28-32px
- Headings (H2): 24px
- Headings (H3): 20px
- Body Text: 14-16px
- Small Text: 12-13px
- Labels: 13px

### Font Weights
- Regular: 400
- Medium: 500
- Semi-bold: 600
- Bold: 700

## Spacing

### Base Unit: 4px
- xs: 4px
- sm: 8px
- md: 12px
- lg: 16px
- xl: 20px
- xxl: 40px

### Common Margins/Padding
- Form groups: 18px bottom margin
- Card padding: 20-30px
- Section padding: 40px
- Container margins: 0 auto

## Borders & Shadows

### Border Radius
- Small buttons: 6px
- Medium elements: 8px
- Large cards: 12-15px
- Circles: 50%

### Box Shadows
- Subtle: `0 2px 8px rgba(0, 0, 0, 0.1)`
- Medium: `0 4px 15px rgba(0, 0, 0, 0.1)`
- Strong: `0 10px 40px rgba(0, 0, 0, 0.2)`

## Forms

### Input Styling
- Padding: 12px 14px
- Border: 2px solid #ddd
- Border radius: 8px
- Font size: 14px
- Focus state:
  - Border color: #667eea
  - Box shadow: 0 0 0 3px rgba(102, 126, 234, 0.1)

### Buttons
- Padding: 12px for standard, 8px 16px for small
- Font weight: 600
- Cursor: pointer
- Transition: all 0.3s
- Hover: Transform translateY(-2px) + shadow increase
- Active: Transform translateY(0)

## Animations & Transitions

### Standard Transitions
```css
transition: all 0.3s ease;
transition: background 0.3s;
transition: border-color 0.3s, box-shadow 0.3s;
transition: transform 0.2s, box-shadow 0.2s;
```

### Hover Effects
- Scale: `transform: scale(1.1)`
- Translate: `transform: translateY(-2px)` or `translateY(-6px)`
- Opacity: `opacity: 0.8`

## Responsive Design

### Breakpoints
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

### Mobile-First Approach
- Design for mobile first
- Use `@media (min-width: 768px)` for larger screens
- Test at: 375px, 768px, 1024px, 1400px

## Accessibility

### WCAG 2.1 Level AA Compliance
- Minimum font size: 12px (readable)
- Minimum line-height: 1.4
- Minimum color contrast: 4.5:1 for text
- Interactive elements: 44px minimum touch target

### Keyboard Navigation
- Tab order: logical, left-to-right
- Focus visible: clear outline or highlight
- All buttons/links keyboard accessible

### Screen Reader Support
- Semantic HTML: `<button>`, `<nav>`, `<main>`, `<section>`
- ARIA labels for icon-only buttons
- Role="alert" for error messages
- aria-live="polite" for dynamic updates
- aria-required="true" for required fields

## Code Organization

### CSS Class Naming (BEM-like)
```css
.component { }
.component__element { }
.component--modifier { }
.component.is-active { }
.component.has-error { }
```

### Common CSS Structure
```css
/* Reset & Global */
/* Layout */
/* Typography */
/* Components */
/* States */
/* Responsive */
```

## Best Practices

### HTML
- Use semantic tags (header, nav, main, section, article, footer)
- Always include alt text for images
- Use label for form inputs
- Never skip heading levels (h1 → h2, not h1 → h3)

### CSS
- Avoid inline styles
- Use CSS variables for colors/spacing
- Prefer flexbox over floats
- Use grid for complex layouts
- Mobile-first media queries

### JavaScript
- Use const/let instead of var
- Add JSDoc comments for functions
- Implement error handling
- Avoid console.log in production
- Use event delegation for dynamic content

## File Organization

```
researchProject/
├── *.html              # All page files
├── server/
│   ├── index.js        # Main API server
│   ├── package.json    # Dependencies
│   └── .env.example    # Environment template
├── README.md           # Project overview
├── CONTRIBUTING.md     # Contribution guidelines
└── DEPLOYMENT.md       # Deployment instructions
```

## Performance Tips

- Minimize CSS/JS files in production
- Use semantic HTML to reduce JS needed for styling
- Lazy load images when possible
- Cache API responses where appropriate
- Optimize localStorage usage
- Use debouncing for frequent events (resize, scroll)

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Testing Checklist

- [ ] All interactive elements keyboard accessible
- [ ] Page readable with screen reader
- [ ] Mobile responsive (tested at 375px, 768px, 1024px)
- [ ] Forms validated correctly
- [ ] Error messages clear and helpful
- [ ] Performance acceptable (< 3s load time)
- [ ] No console errors
- [ ] API calls handle errors gracefully
