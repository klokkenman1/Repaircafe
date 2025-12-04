# Etten-Leur Municipality Badge Implementation

## Overview
A subtle, fixed-position badge has been added to the website to show the connection to Gemeente Etten-Leur without overwhelming the green sustainability theme.

## Design

### Badge Appearance
- **Position**: Fixed in bottom-right corner
- **Icon**: "EL" letters in white on gradient background
- **Gradient**: Red (#E30613) to Teal (#7DBDC8) - Etten-Leur's official colors
- **Text**: 
  - Label: "Onderdeel van" (Part of)
  - Name: "Gemeente Etten-Leur" (Municipality Etten-Leur)
- **Style**: Clean white card with subtle shadow

### Visual Characteristics
- White background with light gray border
- Rounded corners (8px)
- Soft shadow for depth
- Hover effect: Lifts slightly with enhanced shadow
- Responsive sizing for mobile devices

## Implementation

### HTML Structure
```html
<div class="etten-leur-badge" role="complementary" aria-label="Onderdeel van Gemeente Etten-Leur">
  <div class="badge-icon" aria-hidden="true">EL</div>
  <div class="badge-text">
    <div class="badge-label">Onderdeel van</div>
    <div class="badge-name">Gemeente Etten-Leur</div>
  </div>
</div>
```

### CSS Styling
- **Desktop**: 
  - Position: `fixed` at `bottom: 20px; right: 20px`
  - Padding: `12px 20px`
  - Icon size: `32px × 32px`
  - Font size: `14px`

- **Mobile** (< 768px):
  - Position: `bottom: 10px; right: 10px`
  - Padding: `8px 12px`
  - Icon size: `24px × 24px`
  - Font size: `12px`

### Accessibility
- `role="complementary"` - Indicates supplementary content
- `aria-label` - Provides context for screen readers
- `aria-hidden="true"` on icon - Decorative element
- Sufficient color contrast for text
- Hover state for interactive feedback

## Color Usage

### Etten-Leur Official Colors
- **Red**: `#E30613` - From Etten-Leur municipality branding
- **Teal**: `#7DBDC8` - From Etten-Leur municipality branding
- **Gradient**: Linear gradient from red (top-left) to teal (bottom-right)

### Badge Colors
- **Background**: White (`#ffffff`)
- **Border**: Light gray (`#e0e0e0`)
- **Icon Background**: Gradient (red to teal)
- **Icon Text**: White
- **Label Text**: Gray (`#999`)
- **Name Text**: Dark gray (`#333`)

## Benefits

### 1. Subtle Integration
- Doesn't compete with main green theme
- Small, unobtrusive placement
- Only visible when scrolling or looking for it

### 2. Clear Connection
- Immediately identifies municipal affiliation
- Uses official Etten-Leur colors
- Professional, official appearance

### 3. Flexible
- Easy to remove if needed
- Can be repositioned
- Can be modified for different contexts

### 4. Responsive
- Scales appropriately on mobile
- Maintains readability at all sizes
- Doesn't interfere with mobile navigation

## User Experience

### Desktop
- Badge appears in bottom-right corner
- Hovers above content with shadow
- Subtle lift animation on hover
- Doesn't block important content

### Mobile
- Smaller size to save screen space
- Still clearly readable
- Positioned to avoid thumb zones
- Doesn't interfere with scrolling

### Print
- Hidden in print stylesheets
- Doesn't waste ink or paper
- Keeps printed version clean

## Maintenance

### To Update Text
Edit the HTML in `index.html`:
```html
<div class="badge-label">Onderdeel van</div>
<div class="badge-name">Gemeente Etten-Leur</div>
```

### To Change Colors
Edit CSS variables in `css/styles.css`:
```css
background: linear-gradient(135deg, #E30613 0%, #7DBDC8 100%);
```

### To Reposition
Edit CSS in `css/styles.css`:
```css
.etten-leur-badge {
  bottom: 20px;  /* Change vertical position */
  right: 20px;   /* Change horizontal position */
}
```

### To Remove
Simply delete the HTML element from `index.html` and the CSS from `css/styles.css`.

## Alternative Placements

If the bottom-right corner doesn't work, consider:

1. **Top-right corner**: Near navigation
2. **Footer**: Integrated into footer content
3. **Header**: Small badge next to logo
4. **Sidebar**: If layout includes sidebar

## Future Enhancements

Possible improvements:
1. **Link**: Make badge clickable to Etten-Leur website
2. **Animation**: Subtle pulse or glow effect
3. **Tooltip**: Show more info on hover
4. **Multiple badges**: Add other partnerships
5. **Seasonal**: Change colors for special events

## Technical Notes

### Z-Index
- Set to `999` to appear above most content
- Below modals and overlays (typically 1000+)
- Above regular page content

### Performance
- No images (uses CSS gradient)
- Minimal HTML (4 elements)
- Lightweight CSS
- No JavaScript required

### Browser Support
- Works in all modern browsers
- Graceful degradation in older browsers
- CSS gradient fallback to solid color if needed

## Conclusion

The Etten-Leur badge provides a subtle, professional way to show the connection to the municipality without compromising the Repair Café's green sustainability theme. It's unobtrusive, accessible, and easy to maintain.
