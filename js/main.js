// Repair Café Etten-Leur JavaScript

// Site Configuration
const siteConfig = {
  hero: {
    title: "Welkom bij Repair Café Etten-Leur",
    tagline: "Samen repareren, leren en duurzaam leven in Etten-Leur"
  },
  about: {
    description: "Repair Café Etten-Leur is een gratis toegankelijke ontmoetingsplek in het hart van Etten-Leur waar mensen samen met vrijwillige experts hun kapotte spullen repareren. Of het nu gaat om een defecte lamp, een gescheurde broek of een trage computer - bij ons krijg je hulp van ervaren vrijwilligers die graag hun kennis delen.",
    repairableItems: [
      "Elektronica - Kleine huishoudelijke apparaten",
      "Kleding - Textiel en kledingstukken",
      "Computers - Laptops, Desktop, Mobiel",
      "Meubels - Op aanvraag"
    ],
    benefits: [
      "Duurzaamheid - Minder afval, meer hergebruik en een kleinere ecologische voetafdruk",
      "Gemeenschap - Ontmoet je buren, maak nieuwe vrienden en versterk de sociale cohesie in Etten-Leur",
      "Kennis delen - Leer repareren van ervaren vrijwilligers en ontdek nieuwe vaardigheden",
      "Besparen - Repareren is vaak goedkoper dan nieuw kopen"
    ]
  },
  practical: {
    address: {
      venue: "Bibliotheek Etten-Leur",
      street: "Markt 1",
      city: "Etten-Leur",
      postalCode: "4870 AB",
      note: "Toegang via hoofdingang"
    },
    hours: "Elke woensdag 10:00-12:00 uur, Elke laatste zaterdag van de maand 12:00-16:00 uur (in december: voorlaatste zaterdag)",
    contact: {
      email: "info@repaircafeetten-leur.nl",
      phone: "06-28358050"
    }
  },
  social: {
    instagram: "repaircafeettenleur"
  }
};

// Scroll state tracking
const scrollState = {
  currentSection: null,
  sectionsInView: new Set(),
  scrollDirection: 'down'
};

// Smooth scroll navigation
function setupSmoothScroll() {
  const navLinks = document.querySelectorAll('.nav-menu a, .cta-button');
  
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      
      // Only handle internal anchor links
      if (href && href.startsWith('#')) {
        e.preventDefault();
        
        const targetId = href.substring(1);
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
          // Smooth scroll to target
          targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
          
          // Close mobile menu if open
          const navMenu = document.querySelector('.nav-menu');
          const navToggle = document.querySelector('.nav-toggle');
          if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
          }
          
          // Update URL hash without jumping
          history.pushState(null, null, href);
        }
      }
    });
  });
  
  // Setup scroll indicator click handler
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
      const aboutSection = document.getElementById('over-ons');
      if (aboutSection) {
        // Get the navigation height to offset the scroll
        const navHeight = document.querySelector('.navigation')?.offsetHeight || 70;
        const targetPosition = aboutSection.offsetTop - navHeight;
        
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  }
}

// Performance optimizations - Lazy loading for images
function setupLazyLoading() {
  // Check if browser supports native lazy loading
  if ('loading' in HTMLImageElement.prototype) {
    // Native lazy loading is supported
    const images = document.querySelectorAll('img[data-src]');
    images.forEach(img => {
      img.src = img.dataset.src;
      img.removeAttribute('data-src');
    });
  } else {
    // Fallback to Intersection Observer for older browsers
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          observer.unobserve(img);
        }
      });
    });
    
    const images = document.querySelectorAll('img[data-src]');
    images.forEach(img => imageObserver.observe(img));
  }
  
  // Lazy load background images
  const bgImageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const element = entry.target;
        if (element.dataset.bgImage) {
          element.style.backgroundImage = `url(${element.dataset.bgImage})`;
          element.removeAttribute('data-bg-image');
        }
        observer.unobserve(element);
      }
    });
  });
  
  const bgImages = document.querySelectorAll('[data-bg-image]');
  bgImages.forEach(element => bgImageObserver.observe(element));
}

// Instagram embed integration - embed full profile feed
function setupInstagramEmbed() {
  const embedContainer = document.getElementById('instagram-embed');
  const fallbackContainer = document.getElementById('instagram-fallback');
  
  if (!embedContainer || !fallbackContainer) return;
  
  const instagramUsername = siteConfig.social.instagram;
  
  // Show loading state
  embedContainer.innerHTML = '<p class="instagram-loading">Instagram feed wordt geladen...</p>';
  embedContainer.style.display = 'block';
  fallbackContainer.style.display = 'none';
  
  // Use Elfsight or similar widget approach - create iframe embed
  // This embeds the full Instagram profile feed
  const embedHTML = `
    <iframe 
      src="https://www.instagram.com/${instagramUsername}/embed/" 
      width="100%" 
      height="600" 
      frameborder="0" 
      scrolling="no" 
      allowtransparency="true"
      style="border: none; overflow: hidden; max-width: 540px; margin: 0 auto; display: block;">
    </iframe>
  `;
  
  // Alternative: Use Instagram's blockquote method for better compatibility
  const blockquote = document.createElement('blockquote');
  blockquote.className = 'instagram-media';
  blockquote.setAttribute('data-instgrm-permalink', `https://www.instagram.com/${instagramUsername}/`);
  blockquote.setAttribute('data-instgrm-version', '14');
  blockquote.style.background = '#FFF';
  blockquote.style.border = '0';
  blockquote.style.borderRadius = '3px';
  blockquote.style.boxShadow = '0 0 1px 0 rgba(0,0,0,0.5),0 1px 10px 0 rgba(0,0,0,0.15)';
  blockquote.style.margin = '1px auto';
  blockquote.style.maxWidth = '540px';
  blockquote.style.minWidth = '326px';
  blockquote.style.padding = '0';
  blockquote.style.width = 'calc(100% - 2px)';
  
  // Add link inside blockquote (required by Instagram)
  const link = document.createElement('a');
  link.href = `https://www.instagram.com/${instagramUsername}/`;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.innerHTML = `
    <div style="padding: 16px;">
      <div style="display: flex; flex-direction: row; align-items: center;">
        <div style="background-color: #F4F4F4; border-radius: 50%; flex-grow: 0; height: 40px; margin-right: 14px; width: 40px;"></div>
        <div style="display: flex; flex-direction: column; flex-grow: 1; justify-content: center;">
          <div style="background-color: #F4F4F4; border-radius: 4px; flex-grow: 0; height: 14px; margin-bottom: 6px; width: 100px;"></div>
          <div style="background-color: #F4F4F4; border-radius: 4px; flex-grow: 0; height: 14px; width: 60px;"></div>
        </div>
      </div>
      <div style="padding: 19% 0;"></div>
      <div style="display: block; height: 50px; margin: 0 auto 12px; width: 50px;">
        <svg width="50px" height="50px" viewBox="0 0 60 60" version="1.1" xmlns="http://www.w3.org/2000/svg">
          <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
            <g transform="translate(-511.000000, -20.000000)" fill="#000000">
              <g><path d="M556.869,30.41 C554.814,30.41 553.148,32.076 553.148,34.131 C553.148,36.186 554.814,37.852 556.869,37.852 C558.924,37.852 560.59,36.186 560.59,34.131 C560.59,32.076 558.924,30.41 556.869,30.41 M541,60.657 C535.114,60.657 530.342,55.887 530.342,50 C530.342,44.114 535.114,39.342 541,39.342 C546.887,39.342 551.658,44.114 551.658,50 C551.658,55.887 546.887,60.657 541,60.657 M541,33.886 C532.1,33.886 524.886,41.1 524.886,50 C524.886,58.899 532.1,66.113 541,66.113 C549.9,66.113 557.115,58.899 557.115,50 C557.115,41.1 549.9,33.886 541,33.886 M565.378,62.101 C565.244,65.022 564.756,66.606 564.346,67.663 C563.803,69.06 563.154,70.057 562.106,71.106 C561.058,72.155 560.06,72.803 558.662,73.347 C557.607,73.757 556.021,74.244 553.102,74.378 C549.944,74.521 548.997,74.552 541,74.552 C533.003,74.552 532.056,74.521 528.898,74.378 C525.979,74.244 524.393,73.757 523.338,73.347 C521.94,72.803 520.942,72.155 519.894,71.106 C518.846,70.057 518.197,69.06 517.654,67.663 C517.244,66.606 516.755,65.022 516.623,62.101 C516.479,58.943 516.448,57.996 516.448,50 C516.448,42.003 516.479,41.056 516.623,37.899 C516.755,34.978 517.244,33.391 517.654,32.338 C518.197,30.938 518.846,29.942 519.894,28.894 C520.942,27.846 521.94,27.196 523.338,26.654 C524.393,26.244 525.979,25.756 528.898,25.623 C532.057,25.479 533.004,25.448 541,25.448 C548.997,25.448 549.943,25.479 553.102,25.623 C556.021,25.756 557.607,26.244 558.662,26.654 C560.06,27.196 561.058,27.846 562.106,28.894 C563.154,29.942 563.803,30.938 564.346,32.338 C564.756,33.391 565.244,34.978 565.378,37.899 C565.522,41.056 565.552,42.003 565.552,50 C565.552,57.996 565.522,58.943 565.378,62.101 M570.82,37.631 C570.674,34.438 570.167,32.258 569.425,30.349 C568.659,28.377 567.633,26.702 565.965,25.035 C564.297,23.368 562.623,22.342 560.652,21.575 C558.743,20.834 556.562,20.326 553.369,20.18 C550.169,20.033 549.148,20 541,20 C532.853,20 531.831,20.033 528.631,20.18 C525.438,20.326 523.257,20.834 521.349,21.575 C519.376,22.342 517.703,23.368 516.035,25.035 C514.368,26.702 513.342,28.377 512.574,30.349 C511.834,32.258 511.326,34.438 511.181,37.631 C511.035,40.831 511,41.851 511,50 C511,58.147 511.035,59.17 511.181,62.369 C511.326,65.562 511.834,67.743 512.574,69.651 C513.342,71.625 514.368,73.296 516.035,74.965 C517.703,76.634 519.376,77.658 521.349,78.425 C523.257,79.167 525.438,79.673 528.631,79.82 C531.831,79.965 532.853,80.001 541,80.001 C549.148,80.001 550.169,79.965 553.369,79.82 C556.562,79.673 558.743,79.167 560.652,78.425 C562.623,77.658 564.297,76.634 565.965,74.965 C567.633,73.296 568.659,71.625 569.425,69.651 C570.167,67.743 570.674,65.562 570.82,62.369 C570.966,59.17 571,58.147 571,50 C571,41.851 570.966,40.831 570.82,37.631"></path></g>
            </g>
          </g>
        </svg>
      </div>
      <div style="padding-top: 8px;">
        <div style="color: #3897f0; font-family: Arial,sans-serif; font-size: 14px; font-style: normal; font-weight: 550; line-height: 18px;">Bekijk dit profiel op Instagram</div>
      </div>
    </div>
  `;
  blockquote.appendChild(link);
  
  // Clear container and add blockquote
  embedContainer.innerHTML = '';
  embedContainer.appendChild(blockquote);
  
  // Check if Instagram script already exists
  let instagramScript = document.querySelector('script[src*="instagram.com/embed.js"]');
  
  if (!instagramScript) {
    // Load Instagram embed script
    instagramScript = document.createElement('script');
    instagramScript.src = 'https://www.instagram.com/embed.js';
    instagramScript.async = true;
    
    instagramScript.onload = () => {
      // Process Instagram embeds
      if (window.instgrm) {
        window.instgrm.Embeds.process();
      }
    };
    
    instagramScript.onerror = () => {
      // If Instagram script fails, show fallback
      embedContainer.style.display = 'none';
      fallbackContainer.style.display = 'block';
    };
    
    document.body.appendChild(instagramScript);
  } else {
    // Script already loaded, just process embeds
    if (window.instgrm) {
      window.instgrm.Embeds.process();
    }
  }
  
  // Set a timeout to show fallback if embed takes too long
  setTimeout(() => {
    // Check if embed loaded successfully
    const iframe = embedContainer.querySelector('iframe');
    if (!iframe) {
      embedContainer.style.display = 'none';
      fallbackContainer.style.display = 'block';
    }
  }, 10000); // 10 second timeout
}

// Mobile navigation toggle
function setupMobileNavigation() {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  
  if (!navToggle || !navMenu) return;
  
  // Toggle menu on button click
  navToggle.addEventListener('click', () => {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    
    navToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', !isExpanded);
    
    // Update aria-label
    navToggle.setAttribute('aria-label', isExpanded ? 'Menu openen' : 'Menu sluiten');
  });
  
  // Close menu when clicking outside
  document.addEventListener('click', (e) => {
    const isClickInsideNav = navToggle.contains(e.target) || navMenu.contains(e.target);
    
    if (!isClickInsideNav && navMenu.classList.contains('active')) {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Menu openen');
    }
  });
  
  // Close menu on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Menu openen');
      navToggle.focus(); // Return focus to toggle button
    }
  });
}

// Scroll-triggered animations using Intersection Observer
function setupScrollAnimations() {
  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1 // Trigger when 10% of element is visible
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        scrollState.sectionsInView.add(entry.target.id);
        
        // Handle staggered animations for child elements
        const staggeredElements = entry.target.querySelectorAll('.item-card, .info-card');
        staggeredElements.forEach((element, index) => {
          setTimeout(() => {
            element.classList.add('animate-in');
          }, index * 100); // 100ms delay between each element
        });
      }
    });
  }, observerOptions);
  
  // Observe all sections
  const sections = document.querySelectorAll('section');
  sections.forEach(section => {
    observer.observe(section);
  });
  
  // Observe individual animated elements
  const animatedElements = document.querySelectorAll('.about-description, .repairable-items');
  animatedElements.forEach(element => {
    observer.observe(element);
  });
}

// Update active navigation state based on scroll position
function updateActiveNavigation() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-menu a');
  
  let currentSection = '';
  const scrollPosition = window.scrollY + 100; // Offset for better UX
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      currentSection = section.getAttribute('id');
    }
  });
  
  // Update active state on nav links
  navLinks.forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href');
    if (href === `#${currentSection}`) {
      link.classList.add('active');
    }
  });
  
  scrollState.currentSection = currentSection;
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Add js-enabled class for progressive enhancement
  document.documentElement.classList.add('js-enabled');
  
  // Performance optimization: Initialize in order of priority
  setupSmoothScroll();
  setupMobileNavigation();
  updateActiveNavigation();
  
  // Defer non-critical functionality
  requestIdleCallback(() => {
    setupScrollAnimations();
    setupLazyLoading();
    setupInstagramEmbed();
  }, { timeout: 2000 });
  
  // Update active nav on scroll with throttling
  let scrollTimeout;
  window.addEventListener('scroll', () => {
    if (scrollTimeout) {
      window.cancelAnimationFrame(scrollTimeout);
    }
    scrollTimeout = window.requestAnimationFrame(() => {
      updateActiveNavigation();
    });
  }, { passive: true });
  
  console.log('Repair Café Etten-Leur website loaded');
});

// Fallback for browsers that don't support requestIdleCallback
if (!window.requestIdleCallback) {
  window.requestIdleCallback = function(callback, options) {
    const timeout = options && options.timeout ? options.timeout : 1;
    return setTimeout(callback, timeout);
  };
}
