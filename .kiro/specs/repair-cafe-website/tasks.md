# Implementation Plan

- [x] 1. Set up project structure and base HTML





- [x] 1.1 Create project directory structure with folders for css, js, and assets/images


  - Create index.html, css/styles.css, and js/main.js files
  - _Requirements: All requirements - foundational structure_


- [x] 1.2 Write semantic HTML structure for all sections

  - Implement navigation header with logo and menu links
  - Create hero section with headline, tagline, and CTA button
  - Build about section with description and repairable items grid
  - Add practical information section with location, hours, and contact cards
  - Include Instagram embed section with fallback
  - Add footer with copyright and social links
  - _Requirements: 1.1, 1.2, 2.1, 2.2, 3.1, 3.2, 3.3, 7.1, 8.1, 9.1_

- [x] 1.3 Add meta tags, favicon, and accessibility attributes


  - Include viewport meta tag for responsive design
  - Add semantic HTML5 elements (nav, section, article, footer)
  - Include ARIA labels where needed
  - Set up proper heading hierarchy (h1, h2, h3)
  - _Requirements: 4.1, 6.2_

- [x] 2. Implement CSS styling and responsive design







- [x] 2.1 Create CSS custom properties and base styles


  - Define color palette (primary green #2c5f2d, secondary #97bc62, text colors)
  - Set up typography system with font families and sizes
  - Create spacing and layout variables
  - Add CSS reset/normalize
  - _Requirements: 9.3_


- [x] 2.2 Style navigation component

  - Implement desktop navigation with horizontal menu
  - Create mobile hamburger menu with toggle functionality
  - Add sticky/fixed positioning
  - Style active state indicators
  - _Requirements: 7.1, 7.4_



- [x] 2.3 Style hero section with Etten-Leur visual elements

  - Create full-viewport hero with background gradient
  - Add placeholder for Etten-Leur background imagery
  - Style headline and tagline typography
  - Design CTA button with hover states
  - Implement fade-in animation

  - _Requirements: 1.1, 1.2, 1.3, 1.4, 9.1, 9.2, 9.4_



- [x] 2.4 Style about section

  - Create two-column layout for desktop (description | repairable items)
  - Design repairable items grid with icons
  - Add note for "Meubels (op aanvraag)"
  - Implement single-column mobile layout

  - Add scroll-triggered animations
  - _Requirements: 2.1, 2.2, 2.3, 2.4, 4.3, 4.4_




- [x] 2.5 Style practical information section

  - Create three-column card layout for desktop
  - Design icon-based information cards (location, hours, contact)
  - Format opening hours (Wednesday 10:00-12:00, Last Saturday 12:00-16:00)
  - Add December exception note

  - Implement stacked mobile layout
  - Style clickable contact links (tel:, mailto:)
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 4.3, 4.4_

- [x] 2.6 Style Instagram embed section

  - Create centered container for Instagram embed
  - Design fallback message styling
  - Add loading state styles
  - _Requirements: 8.1, 8.4_




- [x] 2.7 Style footer component

  - Design footer layout with copyright and social links
  - Add responsive stacking for mobile
  - _Requirements: All - closing section_

- [x] 2.8 Implement responsive breakpoints and media queries

  - Add mobile styles (320px - 767px)
  - Add tablet styles (768px - 1023px)
  - Add desktop styles (1024px+)
  - Set max-width container (1200px)
  - Ensure no horizontal overflow at any viewport
  - _Requirements: 4.1, 4.2, 4.3, 4.4_


- [x] 2.9 Add interactive element styles

  - Implement hover states for all buttons and links
  - Add focus indicators for keyboard navigation
  - Create active/pressed states for clickable elements
  - Ensure all transitions are under 1000ms
  - _Requirements: 5.1, 5.3, 5.4_

- [ ]* 2.10 Write property test for responsive layout
  - **Property 1: Responsive layout adaptation**
  - **Validates: Requirements 4.1, 4.2**

- [ ]* 2.11 Write property test for image scaling
  - **Property 2: Image proportional scaling**

  - **Validates: Requirements 4.5**


- [ ]* 2.12 Write property test for interactive feedback
  - **Property 3: Interactive element feedback**
  - **Validates: Requirements 5.1, 5.3**

- [x]* 2.13 Write property test for animation performance


  - **Property 4: Animation performance bounds**
  - **Validates: Requirements 5.4**

- [x] 3. Implement JavaScript functionality



- [x] 3.1 Create site configuration object

  - Define siteConfig with hero, about, practical, and social data
  - Include all Dutch content (Etten-Leur specific)
  - Add repairable items array

  - Include opening hours with December exception
  - _Requirements: 1.1, 1.2, 2.1, 2.2, 3.1, 3.2, 3.3_

- [x] 3.2 Implement smooth scroll navigation

  - Add click handlers to navigation links
  - Implement smooth scroll behavior to target sections
  - Update active navigation state based on scroll position
  - Handle mobile menu collapse after navigation
  - _Requirements: 7.2, 7.3_

- [ ]* 3.3 Write property test for smooth scroll behavior
  - **Property 5: Navigation smooth scroll behavior**
  - **Validates: Requirements 7.2**

- [x] 3.4 Implement scroll-triggered animations

  - Use Intersection Observer API to detect section visibility
  - Add animation classes when sections enter viewport
  - Implement staggered animations for multiple elements
  - Ensure animations work smoothly during scroll
  - _Requirements: 2.4, 5.2_

- [x] 3.5 Implement mobile navigation toggle


  - Add hamburger menu click handler
  - Toggle mobile menu visibility
  - Close menu when clicking outside or on link
  - Add appropriate ARIA attributes for accessibility
  - _Requirements: 7.4_

- [x] 3.6 Implement Instagram embed integration


  - Load Instagram embed script asynchronously
  - Configure embed with Repair Café Etten-Leur account
  - Implement loading state
  - Add error handling with fallback message
  - Display direct link to Instagram profile on failure
  - _Requirements: 8.1, 8.2, 8.3, 8.4_

- [x] 3.7 Add performance optimizations


  - Use defer attribute on script tag
  - Implement lazy loading for below-fold images
  - Ensure JavaScript doesn't block initial rendering
  - _Requirements: 6.2, 6.3_

- [ ]* 3.8 Write unit tests for JavaScript functions
  - Test siteConfig validation
  - Test smooth scroll utility functions
  - Test animation trigger logic
  - Test Instagram embed error handling
  - _Requirements: All JavaScript functionality_

- [x] 4. Add content and assets





- [x] 4.1 Gather and optimize Etten-Leur imagery


  - Source images of Etten-Leur landmarks or community
  - Optimize images for web (compress, resize)
  - Create WebP versions with JPEG fallbacks
  - Add images to assets/images folder
  - _Requirements: 1.3, 9.1, 9.2, 9.4_

- [x] 4.2 Add placeholder images and icons


  - Add repairable item icons (electronics, clothing, computers, furniture)
  - Add information card icons (location, hours, contact)
  - Ensure all images have descriptive alt text
  - _Requirements: 2.2, 3.4, 6.4_

- [x] 4.3 Finalize Dutch content


  - Write complete about section description
  - Add actual contact information (email, phone, address)
  - Verify all text is in Dutch
  - Ensure Etten-Leur is prominently featured
  - _Requirements: 1.1, 1.2, 2.1, 2.3, 3.1, 3.2, 3.3, 9.1_

- [x] 4.4 Configure Instagram account details


  - Add actual Instagram handle/URL
  - Test Instagram embed with real account
  - Write fallback message in Dutch
  - _Requirements: 8.1, 8.2, 8.4_

- [x] 5. Bug fixes and improvements









- [x] 5.1 Fix Instagram embed flickering issue


  - Remove iframe-based Instagram embed approach
  - Implement simpler direct link approach with Instagram profile preview
  - Remove timeout logic that causes flickering
  - Update setupInstagramEmbed() function to show static fallback by default
  - _Requirements: 8.1, 8.2, 8.4_

- [x] 5.2 Debug and fix about section rendering


  - Investigate CSS visibility issues for about section
  - Check if scroll animations are preventing initial display
  - Verify CSS styles are properly applied to .about-description and .repairable-items
  - Test section visibility on page load
  - _Requirements: 2.1, 2.2, 2.3, 2.4_

- [x] 5.3 Add Etten-Leur specific visual elements


  - Replace placeholder hero-background.svg with Etten-Leur imagery or themed design
  - Add visual references to Etten-Leur landmarks or community
  - Consider adding subtle Etten-Leur branding elements (colors, patterns)
  - Update CSS to incorporate local visual identity
  - Ensure visuals reflect the local community character
  - _Requirements: 1.3, 9.1, 9.2, 9.4_

- [x] 5.4 Integrate Etten-Leur skyline silhouette into hero background SVG





  - Update assets/images/hero-background.svg to include the Etten-Leur skyline
  - Position skyline in the lower third of the hero section (y-coordinate 700-980)
  - Create SVG paths for each landmark in order from left to right:
    * Paulushofje (historic almshouse - low horizontal building)
    * Stadhuis (city hall with distinctive architecture)
    * Nobelaer (cultural center)
    * Leurse Haven + witte bruggetje (harbor with white bridge)
    * Adriaan van Bergen beeld (statue silhouette)
    * Molen De Lelie (windmill with blades)
    * Trouwkerkje Van Bergenplein (wedding church)
    * Sint Petruskerk (twin church spires - most prominent vertical element)
  - Style skyline with white fill (#ffffff) and opacity 0.10-0.15
  - Group skyline elements in a `<g>` tag for easy manipulation
  - Ensure text overlay area (y-coordinate 380-700) remains clear
  - Maintain green sustainability theme as dominant visual
  - Test skyline visibility and recognizability at different viewport sizes
  - Verify skyline integrates harmoniously with existing gradients and patterns
  - _Requirements: 1.3, 9.1, 9.2, 9.4, 9.5_

- [ ] 6. Testing and optimization

- [ ] 6.1 Test responsive design across devices
  - Test on mobile devices (320px - 767px)
  - Test on tablets (768px - 1023px)
  - Test on desktop (1024px+)
  - Verify no horizontal overflow
  - Check image scaling maintains aspect ratios
  - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_

- [ ] 6.2 Test cross-browser compatibility
  - Test in Chrome/Edge
  - Test in Firefox
  - Test in Safari
  - Test in mobile browsers (iOS Safari, Chrome Android)
  - _Requirements: All requirements_

- [ ] 6.3 Test accessibility
  - Verify keyboard navigation works
  - Test with screen reader
  - Check color contrast ratios (WCAG AA)
  - Verify all images have alt text
  - Ensure focus indicators are visible
  - _Requirements: All requirements_

- [ ] 6.4 Optimize performance
  - Minify CSS and JavaScript
  - Optimize and compress images
  - Test page load time (target < 2 seconds)
  - Verify critical CSS loads first
  - _Requirements: 6.1, 6.2, 6.3, 6.4_

- [ ] 6.5 Validate HTML and CSS
  - Run HTML validator
  - Run CSS validator
  - Fix any validation errors
  - _Requirements: All requirements_

- [ ] 7. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.
