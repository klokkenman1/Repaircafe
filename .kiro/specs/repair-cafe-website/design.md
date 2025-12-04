# Design Document

## Overview

The Repair Café Etten-Leur website is a single-page introduction site built with vanilla HTML, CSS, and JavaScript. The design emphasizes simplicity, accessibility, and visual appeal to welcome visitors and provide essential information about Repair Café Etten-Leur. The website will feature a modern, clean aesthetic with smooth animations and responsive design that works seamlessly across all devices.

The site will be structured as a scrollable single-page application with distinct sections: hero, about, practical information, Instagram feed, and footer. Navigation will be handled through smooth scrolling, and content will animate into view as users scroll through the page.

## Architecture

### File Structure

```
repair-cafe-website/
├── index.html          # Main HTML structure
├── css/
│   └── styles.css      # All styling and responsive design
├── js/
│   └── main.js         # Interactive functionality and animations
└── assets/
    └── images/         # Images and visual assets
```

### Technology Stack

- **HTML5**: Semantic markup for structure and accessibility
- **CSS3**: Modern styling with flexbox/grid, custom properties, and animations
- **Vanilla JavaScript**: DOM manipulation, scroll handling, and Instagram embed integration
- **No frameworks or libraries**: Keeping dependencies minimal for fast loading and easy maintenance

### Design Principles

1. **Mobile-first responsive design**: Start with mobile layout and enhance for larger screens
2. **Progressive enhancement**: Core content accessible without JavaScript
3. **Performance-focused**: Minimal assets, optimized images, efficient CSS
4. **Accessibility**: Semantic HTML, proper contrast ratios, keyboard navigation support
5. **Local identity**: Incorporate visual elements that reflect Etten-Leur's character and community

## Wireframes

### Desktop Layout

```mermaid
graph TD
    subgraph "Desktop View (>768px)"
        NAV[Navigation Bar - Logo | Home | Over Ons | Info | Instagram]
        HERO[Hero Section<br/>Large Background Image<br/>Welkom bij Repair Café<br/>Tagline<br/>CTA Button]
        ABOUT[About Section<br/>Two Column Layout<br/>Left: Description | Right: Repairable Items Grid]
        INFO[Practical Info Section<br/>Three Column Layout<br/>Location | Hours | Contact]
        INSTA[Instagram Section<br/>Centered Embed Feed]
        FOOTER[Footer<br/>Copyright | Social Links]
    end
    
    NAV --> HERO
    HERO --> ABOUT
    ABOUT --> INFO
    INFO --> INSTA
    INSTA --> FOOTER
```

### Mobile Layout

```mermaid
graph TD
    subgraph "Mobile View (<768px)"
        MNAV[Mobile Navigation<br/>Hamburger Menu Button]
        MHERO[Hero Section<br/>Full Width<br/>Headline<br/>Tagline<br/>CTA Button]
        MABOUT[About Section<br/>Single Column<br/>Description<br/>Repairable Items List]
        MINFO[Practical Info<br/>Stacked Cards<br/>Location<br/>Hours<br/>Contact]
        MINSTA[Instagram Section<br/>Full Width Embed]
        MFOOTER[Footer<br/>Stacked Content]
    end
    
    MNAV --> MHERO
    MHERO --> MABOUT
    MABOUT --> MINFO
    MINFO --> MINSTA
    MINSTA --> MFOOTER
```

### Detailed Section Wireframes

#### Hero Section (Desktop)
```
┌─────────────────────────────────────────────────────────┐
│  [Logo] Repair Café Etten-Leur  Home Over Ons Info Insta│
├─────────────────────────────────────────────────────────┤
│                                                           │
│     [Background: Green gradient with subtle patterns]    │
│                                                           │
│        Welkom bij Repair Café Etten-Leur [Large]        │
│                                                           │
│   Samen repareren, leren en duurzaam leven in Etten-Leur│
│                                                           │
│                  [Bezoek Ons Button]                     │
│                                                           │
│                      [Scroll Icon]                        │
│                                                           │
│  ┌─┐  ┌──┐  ┌─┐  ┌──┬─┐  ⌇  ⚙  ⌂  ⛪                   │
│  └─┘  └──┘  └─┘  └──┴─┘  │  │  │  ⛪ [Skyline]         │
│ Paulus Stadt Nobel Haven  Berg Molen Trouw Sint Petrus  │
└─────────────────────────────────────────────────────────┘

Legend:
- Top section: Clear text area with green gradient background
- Bottom section: Etten-Leur skyline silhouette (subtle, low opacity)
- Landmarks (left to right):
  * Paulushofje (low building)
  * Stadhuis (city hall)
  * Nobelaer (cultural center)
  * Leurse Haven + witte bruggetje (harbor with bridge)
  * Adriaan van Bergen beeld (statue)
  * Molen De Lelie (windmill)
  * Trouwkerkje Van Bergenplein (wedding church)
  * Sint Petruskerk (twin church spires)
```

#### About Section (Desktop)
```
┌─────────────────────────────────────────────────────────┐
│                     Over Ons                             │
│                                                           │
│  ┌──────────────────────┐  ┌──────────────────────┐    │
│  │ Repair Café Etten-   │  │  Wat Repareren We?   │    │
│  │ Leur is een gratis   │  │                      │    │
│  │ toegankelijke        │  │  ┌────┐  ┌────┐     │    │
│  │ ontmoetingsplek in   │  │  │ 🔌 │  │ 👕 │     │    │
│  │ het hart van Etten-  │  │  └────┘  └────┘     │    │
│  │ Leur...              │  │  Elektro  Kleding   │    │
│  │                      │  │                      │    │
│  │ [Description text    │  │  ┌────┐  ┌────┐     │    │
│  │  about local         │  │  │ 🪑 │  │ � │     │     │
│  │  community]          │  │  └────┘  └────┘     │    │
│  │                      │  │ Computers Meubels*  │    │
│  │                      │  │          *op aanvraag│    │
│  └──────────────────────┘  └──────────────────────┘    │
└─────────────────────────────────────────────────────────┘
```

#### Practical Info Section (Desktop)
```
┌─────────────────────────────────────────────────────────┐
│                  Praktische Informatie                   │
│                                                           │
│  ┌────────────┐    ┌────────────┐    ┌────────────┐    │
│  │     📍     │    │     🕐     │    │     ✉️     │    │
│  │            │    │            │    │            │    │
│  │  Locatie   │    │ Openings-  │    │  Contact   │    │
│  │            │    │   tijden   │    │            │    │
│  │ Straatnaam │    │            │    │ email@     │    │
│  │ 4870 AB    │    │ Woensdag   │    │ repair.nl  │    │
│  │Etten-Leur  │    │ 10:00-12:00│    │            │    │
│  │            │    │            │    │ 06-1234567 │    │
│  │            │    │ Laatste za.│    │            │    │
│  │            │    │ 12:00-16:00│    │            │    │
│  │            │    │ (dec: 2e   │    │            │    │
│  │            │    │  laatste)  │    │            │    │
│  └────────────┘    └────────────┘    └────────────┘    │
└─────────────────────────────────────────────────────────┘
```

#### Instagram Section
```
┌─────────────────────────────────────────────────────────┐
│                   Volg Ons Op Instagram                  │
│                                                           │
│              ┌─────────────────────────┐                 │
│              │                         │                 │
│              │   [Instagram Embed]     │                 │
│              │                         │                 │
│              │   Recent posts from     │                 │
│              │   @repaircafe          │                 │
│              │                         │                 │
│              └─────────────────────────┘                 │
│                                                           │
│              [Fallback: Link to Instagram]               │
└─────────────────────────────────────────────────────────┘
```

#### Mobile Hero Section
```
┌──────────────────────┐
│ ☰  RC Etten-Leur     │
├──────────────────────┤
│                      │
│ [Green gradient BG]  │
│                      │
│  Welkom bij          │
│  Repair Café         │
│  Etten-Leur          │
│                      │
│  Samen repareren     │
│  in Etten-Leur       │
│                      │
│  [Bezoek Ons]        │
│                      │
│       ↓              │
│                      │
│ ┌─┐ ┌┐ ⌇ ⚙ ⌂ ⛪     │
│ └─┘ └┘ │ │ │ ⛪     │
│ [Etten-Leur Skyline] │
└──────────────────────┘

Note: Skyline is simplified 
and scaled for mobile view,
maintaining recognizability
of key landmarks
```

### Color Scheme Wireframe

```
Primary Colors:
┌────────┐ ┌────────┐ ┌────────┐
│ #2c5f2d│ │ #97bc62│ │ #ffffff│
│ Green  │ │ Light  │ │ White  │
│ Primary│ │ Green  │ │ BG     │
└────────┘ └────────┘ └────────┘

Text Colors:
┌────────┐ ┌────────┐
│ #333333│ │ #666666│
│ Dark   │ │ Gray   │
│ Text   │ │ Text   │
└────────┘ └────────┘

Accent Colors (Etten-Leur inspired):
Consider incorporating subtle accent colors that reflect
Etten-Leur's local character while maintaining the 
sustainability-focused green palette
```

### Responsive Breakpoints

```
Mobile:     320px - 767px   (Single column, stacked)
Tablet:     768px - 1023px  (Two columns where appropriate)
Desktop:    1024px+         (Full multi-column layouts)
Max Width:  1200px          (Content container max-width)
```

## Components and Interfaces

### 1. Navigation Component

**Purpose**: Provides quick access to different sections of the page

**Structure**:
- Fixed or sticky header with logo/title
- Navigation links for each main section
- Mobile hamburger menu for small screens
- Active state indicator showing current section

**Behavior**:
- Smooth scroll to target sections on click
- Highlight active section based on scroll position
- Collapse mobile menu after navigation
- Sticky behavior on scroll (optional)

### 2. Hero Section

**Purpose**: Creates immediate visual impact and communicates the repair cafe concept

**Structure**:
- Full-viewport or large hero area
- Main headline in Dutch (e.g., "Welkom bij Repair Café Etten-Leur")
- Descriptive tagline
- Background SVG with Etten-Leur skyline silhouette integrated into the design
- Optional call-to-action button

**Behavior**:
- Fade-in animation on page load
- Parallax effect on background (optional)
- Smooth transition to next section

**Etten-Leur Skyline Integration**:
- The hero background SVG (`assets/images/hero-background.svg`) should incorporate the Etten-Leur skyline silhouette
- Skyline should be positioned in the lower portion of the hero section, creating a recognizable city profile
- Landmarks to include (left to right):
  - Paulushofje (historic almshouse)
  - Stadhuis (city hall with distinctive architecture)
  - Nobelaer (cultural center)
  - Leurse Haven + witte bruggetje (harbor with white bridge)
  - Adriaan van Bergen beeld (statue/monument)
  - Molen De Lelie (windmill)
  - Trouwkerkje Van Bergenplein (wedding church)
  - Sint Petruskerk (church with twin spires)
- Silhouette should be rendered in a subtle white or light color with low opacity (0.1-0.15) to maintain the green sustainability theme
- The skyline should complement, not compete with, the hero text content
- Text overlay area should remain clear and readable above the skyline

### 3. About Section

**Purpose**: Explains the repair cafe concept and benefits

**Structure**:
- Section heading
- Descriptive paragraphs about repair cafe
- List or grid of repairable items
- Benefits/values (community, sustainability, learning)
- Icons or illustrations to support content

**Behavior**:
- Fade-in or slide-in animation when scrolled into view
- Staggered animation for multiple elements

### 4. Practical Information Section

**Purpose**: Provides essential visit information

**Structure**:
- Section heading
- Location address with icon
- Opening hours/schedule with icon
- Contact information (email, phone) with icons
- Optional embedded map

**Behavior**:
- Animate into view on scroll
- Icons provide visual hierarchy
- Clickable contact information (tel: and mailto: links)

### 5. Instagram Embed Section

**Purpose**: Displays social media content and encourages engagement

**Structure**:
- Section heading
- Instagram embed container
- Fallback content if embed fails
- Link to Instagram profile

**Behavior**:
- Load Instagram embed script asynchronously
- Display loading state while embed loads
- Show fallback message if embed fails
- Responsive sizing for different viewports

### 6. Footer Component

**Purpose**: Provides closing information and additional links

**Structure**:
- Copyright information
- Additional contact details
- Social media links
- Optional credits

**Behavior**:
- Static display at bottom of page
- Links open in new tabs where appropriate

## Data Models

### Configuration Object

The website will use a JavaScript configuration object to store content that can be easily updated:

```javascript
const siteConfig = {
  hero: {
    title: "Welkom bij Repair Café Etten-Leur",
    tagline: "Samen repareren, leren en duurzaam leven"
  },
  about: {
    description: "...",
    repairableItems: [
      "Elektronica", 
      "Kleding", 
      "Computers",
      "Meubels (op aanvraag)"
    ],
    benefits: ["Duurzaamheid", "Gemeenschap", "Kennis delen"]
  },
  practical: {
    address: {
      street: "...",
      city: "Etten-Leur",
      postalCode: "4870 AB"
    },
    hours: "Elke woensdag 10:00-12:00 uur, Elke laatste zaterdag van de maand 12:00-16:00 uur (in december: voorlaatste zaterdag)",
    contact: {
      email: "...",
      phone: "..."
    }
  },
  social: {
    instagram: "..."
  }
};
```

### Scroll State

Track scroll position and section visibility:

```javascript
const scrollState = {
  currentSection: null,
  sectionsInView: new Set(),
  scrollDirection: 'down'
};
```

## 
Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

Property 1: Responsive layout adaptation
*For any* viewport width, the website should render all content sections without horizontal overflow and adjust layout appropriately based on defined breakpoints
**Validates: Requirements 4.1, 4.2**

Property 2: Image proportional scaling
*For any* image element on the page, when the viewport size changes, the image should scale while maintaining its original aspect ratio
**Validates: Requirements 4.5**

Property 3: Interactive element feedback
*For any* interactive element (button, link, clickable element), when a user hovers over or clicks the element, the element should provide visual feedback through CSS state changes
**Validates: Requirements 5.1, 5.3**

Property 4: Animation performance bounds
*For any* CSS animation or transition on the page, the animation duration should not exceed 1000ms to maintain perceived performance
**Validates: Requirements 5.4**

Property 5: Navigation smooth scroll behavior
*For any* navigation link, when clicked, the page should smoothly scroll to the corresponding section and the target section should become visible in the viewport
**Validates: Requirements 7.2**

## Error Handling

### Instagram Embed Failure

**Scenario**: Instagram embed script fails to load or account is unavailable

**Handling**:
- Detect embed load failure using timeout or error event
- Display fallback content with message in Dutch
- Provide direct link to Instagram profile
- Log error to console for debugging

### Image Loading Failure

**Scenario**: Background or content images fail to load

**Handling**:
- Use CSS fallback colors/gradients
- Implement alt text for content images
- Consider lazy loading with placeholder

### JavaScript Disabled

**Scenario**: Visitor has JavaScript disabled

**Handling**:
- Ensure core content is accessible via HTML/CSS only
- Navigation links use anchor tags with hash links
- Animations degrade gracefully (content still visible)
- Instagram section shows static link to profile

### Viewport Edge Cases

**Scenario**: Very small (<320px) or very large (>2000px) viewports

**Handling**:
- Set minimum width constraints where necessary
- Use max-width containers for very large screens
- Test at extreme viewport sizes
- Ensure text remains readable at all sizes

## Testing Strategy

### Unit Testing

Since this is a simple static website with minimal JavaScript logic, unit testing will focus on:

1. **Configuration validation**: Test that siteConfig object has all required fields
2. **Utility functions**: Test any helper functions (e.g., smooth scroll, animation triggers)
3. **DOM manipulation**: Test that JavaScript correctly adds/removes classes and attributes
4. **Event handlers**: Test that click and scroll handlers execute correctly

**Testing approach**:
- Use Jest or similar testing framework
- Mock DOM elements using jsdom
- Test individual functions in isolation
- Focus on JavaScript logic rather than visual appearance

### Property-Based Testing

Property-based testing will verify universal behaviors across different inputs and states:

**Testing framework**: fast-check (JavaScript property-based testing library)

**Test configuration**: Each property test should run a minimum of 100 iterations

**Property test requirements**:
- Each test must include a comment tag: `**Feature: repair-cafe-website, Property {number}: {property_text}**`
- Each correctness property must be implemented by a single property-based test
- Tests should generate random but valid inputs (viewport sizes, element counts, etc.)

**Properties to test**:

1. **Responsive layout** (Property 1): Generate random viewport widths, verify no horizontal overflow
2. **Image scaling** (Property 2): Generate random viewport sizes, verify image aspect ratios preserved
3. **Interactive feedback** (Property 3): Generate random interactive elements, verify state changes on interaction
4. **Animation duration** (Property 4): Verify all animations complete within 1000ms threshold
5. **Smooth scroll** (Property 5): Generate random section targets, verify scroll behavior and visibility

### Integration Testing

**Manual testing checklist**:
- Test on real devices (mobile, tablet, desktop)
- Test in multiple browsers (Chrome, Firefox, Safari, Edge)
- Verify Instagram embed loads correctly
- Test all navigation links
- Verify animations perform smoothly
- Check accessibility with screen reader
- Validate HTML and CSS

### Visual Regression Testing

**Approach**:
- Capture screenshots at key breakpoints
- Compare against baseline images
- Flag unexpected visual changes
- Focus on layout consistency

## Implementation Notes

### CSS Architecture

**Approach**: Use CSS custom properties for theming and consistency

```css
:root {
  --color-primary: #2c5f2d;
  --color-secondary: #97bc62;
  --color-text: #333;
  --color-background: #fff;
  --spacing-unit: 1rem;
  --transition-speed: 0.3s;
}
```

**Organization**:
1. CSS reset/normalize
2. Custom properties
3. Base styles (typography, colors)
4. Layout utilities
5. Component styles
6. Responsive media queries

### JavaScript Architecture

**Approach**: Module pattern for organization

```javascript
const RepairCafeApp = {
  init() {
    this.setupNavigation();
    this.setupScrollAnimations();
    this.setupInstagramEmbed();
  },
  
  setupNavigation() { /* ... */ },
  setupScrollAnimations() { /* ... */ },
  setupInstagramEmbed() { /* ... */ }
};

document.addEventListener('DOMContentLoaded', () => {
  RepairCafeApp.init();
});
```

### Performance Optimizations

1. **Critical CSS**: Inline above-the-fold CSS in `<head>`
2. **Async JavaScript**: Load scripts with `defer` attribute
3. **Image optimization**: Use WebP with JPEG fallback, appropriate sizes
4. **Lazy loading**: Load Instagram embed and below-fold images lazily
5. **Minification**: Minify CSS and JavaScript for production

### Accessibility Considerations

1. **Semantic HTML**: Use proper heading hierarchy, nav, section, article tags
2. **ARIA labels**: Add labels where needed for screen readers
3. **Keyboard navigation**: Ensure all interactive elements are keyboard accessible
4. **Focus indicators**: Visible focus states for keyboard users
5. **Color contrast**: Maintain WCAG AA contrast ratios
6. **Alt text**: Descriptive alt text for all images, including Etten-Leur specific imagery

### Etten-Leur Visual Integration

**Local Identity Elements**:
- **Hero Background SVG**: Integrate the Etten-Leur skyline silhouette directly into the hero background SVG
- **Skyline Silhouette**: Feature recognizable Etten-Leur landmarks as a subtle architectural profile
- **Subtle Patterns**: Incorporate subtle design patterns or motifs inspired by Etten-Leur architecture or local character
- **Community Photos**: Where appropriate, use photos from actual Repair Café Etten-Leur events showing local community members
- **Location Emphasis**: Prominently feature "Etten-Leur" in headlines and navigation to strengthen local connection

**Skyline SVG Implementation Details**:

The Etten-Leur skyline should be implemented as SVG paths within the hero background SVG file:

1. **Positioning**: Place the skyline silhouette in the lower third of the hero section (approximately y-coordinate 700-980 in a 1920x1080 viewBox)

2. **Styling**:
   - Fill color: White (#ffffff)
   - Opacity: 0.10-0.15 (subtle enough to not overwhelm the green theme)
   - Group the skyline elements in a `<g>` tag for easy manipulation

3. **Landmark Representation**:
   - Each landmark should be simplified to its most recognizable silhouette
   - Maintain relative proportions and heights between landmarks
   - Paulushofje: Low, horizontal building with characteristic almshouse architecture
   - Stadhuis: Prominent building with distinctive roof and windows
   - Nobelaer: Cultural center with recognizable profile
   - Leurse Haven + witte bruggetje: Harbor elements with bridge structure
   - Adriaan van Bergen beeld: Statue silhouette with human figure
   - Molen De Lelie: Traditional Dutch windmill with blades
   - Trouwkerkje Van Bergenplein: Church building with characteristic shape
   - Sint Petruskerk: Twin church spires as the most prominent vertical element

4. **Text Clearance**:
   - Ensure the text overlay area (y-coordinate 380-700) remains clear
   - The skyline should sit below the main hero text content
   - Maintain sufficient contrast between text and background

5. **Responsive Behavior**:
   - Use `preserveAspectRatio="xMidYMid slice"` to ensure proper scaling
   - The skyline should remain visible and recognizable at all viewport sizes
   - Consider adjusting opacity or scale for mobile viewports if needed

6. **Integration with Existing Elements**:
   - The skyline should layer harmoniously with existing background gradients and patterns
   - Maintain the green sustainability color scheme as the dominant visual theme
   - The skyline adds local identity without competing with the repair cafe message

**Implementation Approach**:
- Balance local identity with universal repair cafe messaging
- Ensure Etten-Leur elements enhance rather than distract from core message
- The skyline should feel like a natural part of the background, not a separate overlay
- Test visibility and recognizability at different screen sizes
- Consider seasonal variations (e.g., local events, seasonal community activities)

### Browser Support

**Target browsers**:
- Chrome/Edge (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Mobile Safari iOS (last 2 versions)
- Chrome Android (last 2 versions)

**Fallbacks**:
- CSS Grid with Flexbox fallback
- CSS custom properties with fallback values
- Intersection Observer with scroll event fallback

## Future Enhancements

Potential features for future iterations:

1. **Multi-language support**: Add English translation toggle
2. **Event calendar**: Interactive calendar showing upcoming repair cafe dates
3. **Volunteer registration**: Form for people to sign up as repair experts
4. **Photo gallery**: Showcase repair cafe activities and success stories
5. **Blog/news section**: Share updates and repair tips
6. **Dark mode**: Toggle for dark color scheme
7. **Accessibility widget**: Font size adjustment, high contrast mode

## Deployment

**Hosting options**:
- Static hosting (Netlify, Vercel, GitHub Pages)
- Traditional web hosting (shared hosting, VPS)

**Deployment process**:
1. Optimize and minify assets
2. Test in production-like environment
3. Upload files via FTP/SFTP or Git deployment
4. Configure custom domain if needed
5. Set up SSL certificate
6. Test live site across devices

**Maintenance**:
- Update content in siteConfig object
- Replace images in assets folder
- Monitor Instagram embed functionality
- Regular browser compatibility testing
