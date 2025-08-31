/**
 * Adana Ocakbaşı - Premium Restaurant Website
 * Main JavaScript File
 */

// Global variables
let currentLang = localStorage.getItem('selectedLanguage') || 'de';
let translations = {};

// Load translations
async function loadTranslations() {
    try {
        const response = await fetch('/data/translations.json');
        translations = await response.json();
        applyTranslations();
    } catch (error) {
        console.error('Error loading translations:', error);
    }
}

// Apply translations to the page
function applyTranslations() {
    if (!translations[currentLang]) return;
    
    const t = translations[currentLang];
    
    // Update navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href) {
            const page = href.replace('.html', '');
            if (page === 'index') {
                link.textContent = t.nav.home;
            } else if (t.nav[page]) {
                link.textContent = t.nav[page];
            }
        }
    });
    
    // Update page-specific content based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    updatePageContent(currentPage, t);
}

// Update page-specific content
function updatePageContent(page, t) {
    switch(page) {
        case 'index.html':
        case '':
            updateHomePage(t);
            break;
        case 'about.html':
            updateAboutPage(t);
            break;
        case 'menu.html':
            updateMenuPage(t);
            break;
        case 'gallery.html':
            updateGalleryPage(t);
            break;
        case 'contact.html':
            updateContactPage(t);
            break;
    }
}

// Update home page translations
function updateHomePage(t) {
    // Hero section
    const heroTitle = document.querySelector('.hero-title');
    const heroSubtitle = document.querySelector('.hero-subtitle');
    const ctaButton = document.querySelector('.cta-button');
    
    if (heroTitle && t.hero) heroTitle.textContent = t.hero.title;
    if (heroSubtitle && t.hero) heroSubtitle.textContent = t.hero.subtitle;
    if (ctaButton && t.hero) ctaButton.textContent = t.hero.cta;
    
    // Features section
    if (t.features) {
        const featuresTitle = document.querySelector('.features-section .section-title');
        const featuresSubtitle = document.querySelector('.features-section .section-subtitle');
        if (featuresTitle) featuresTitle.textContent = t.features.title;
        if (featuresSubtitle) featuresSubtitle.textContent = t.features.subtitle;
        
        // Feature cards
        const featureCards = document.querySelectorAll('.feature-card');
        if (featureCards.length >= 4) {
            // Charcoal grill
            const grillTitle = featureCards[0].querySelector('.feature-title');
            const grillDesc = featureCards[0].querySelector('.feature-description');
            if (grillTitle) grillTitle.textContent = t.features.charcoal_grill;
            if (grillDesc) grillDesc.textContent = t.features.charcoal_desc;
            
            // Fresh ingredients
            const freshTitle = featureCards[1].querySelector('.feature-title');
            const freshDesc = featureCards[1].querySelector('.feature-description');
            if (freshTitle) freshTitle.textContent = t.features.fresh_ingredients;
            if (freshDesc) freshDesc.textContent = t.features.fresh_desc;
            
            // Premium quality
            const qualityTitle = featureCards[2].querySelector('.feature-title');
            const qualityDesc = featureCards[2].querySelector('.feature-description');
            if (qualityTitle) qualityTitle.textContent = t.features.premium_quality;
            if (qualityDesc) qualityDesc.textContent = t.features.quality_desc;
            
            // Warm service
            const serviceTitle = featureCards[3].querySelector('.feature-title');
            const serviceDesc = featureCards[3].querySelector('.feature-description');
            if (serviceTitle) serviceTitle.textContent = t.features.warm_service;
            if (serviceDesc) serviceDesc.textContent = t.features.service_desc;
        }
    }
    
    // Menu preview section
    if (t.menu_preview) {
        const menuTitle = document.querySelector('#menu-preview .section-title');
        const menuSubtitle = document.querySelector('#menu-preview .section-subtitle');
        if (menuTitle) menuTitle.textContent = t.menu_preview.title;
        if (menuSubtitle) menuSubtitle.textContent = t.menu_preview.subtitle;
        
        // Menu cards
        const menuCards = document.querySelectorAll('#menu-preview .premium-card');
        if (menuCards.length >= 3) {
            // Adana Kebab
            const adanaTitle = menuCards[0].querySelector('.card-title');
            const adanaDesc = menuCards[0].querySelector('.card-description');
            if (adanaTitle) adanaTitle.textContent = t.menu_preview.adana_kebab;
            if (adanaDesc) adanaDesc.textContent = t.menu_preview.adana_desc;
            
            // Urfa Kebab
            const urfaTitle = menuCards[1].querySelector('.card-title');
            const urfaDesc = menuCards[1].querySelector('.card-description');
            if (urfaTitle) urfaTitle.textContent = t.menu_preview.urfa_kebab;
            if (urfaDesc) urfaDesc.textContent = t.menu_preview.urfa_desc;
            
            // Mix Grill
            const mixTitle = menuCards[2].querySelector('.card-title');
            const mixDesc = menuCards[2].querySelector('.card-description');
            if (mixTitle) mixTitle.textContent = t.menu_preview.mix_grill;
            if (mixDesc) mixDesc.textContent = t.menu_preview.mix_desc;
        }
        
        // Full menu button
        const fullMenuBtn = document.querySelector('#menu-preview .cta-button');
        if (fullMenuBtn) fullMenuBtn.textContent = t.menu_preview.full_menu;
    }
    
    // About preview section
    if (t.about_preview) {
        const aboutTitle = document.querySelector('.about-section .section-title, .about-preview .section-title');
        if (aboutTitle) aboutTitle.textContent = t.about_preview.title;
        
        const aboutTexts = document.querySelectorAll('.about-section p, .about-preview p');
        if (aboutTexts.length >= 3) {
            if (aboutTexts[0]) aboutTexts[0].textContent = t.about_preview.text1;
            if (aboutTexts[1]) aboutTexts[1].textContent = t.about_preview.text2;
            if (aboutTexts[2]) aboutTexts[2].textContent = t.about_preview.text3;
        } else if (aboutTexts.length >= 2) {
            if (aboutTexts[0]) aboutTexts[0].textContent = t.about_preview.text1;
            if (aboutTexts[1]) aboutTexts[1].textContent = t.about_preview.text2;
        }
        
        const learnMoreBtn = document.querySelector('.about-section .cta-button, .about-preview .cta-button');
        if (learnMoreBtn) learnMoreBtn.textContent = t.about_preview.learn_more;
    }
    
    // Gallery preview section
    if (t.gallery_preview) {
        const galleryTitle = document.querySelector('.gallery-preview .section-title');
        const gallerySubtitle = document.querySelector('.gallery-preview .section-subtitle');
        const viewAllBtn = document.querySelector('.gallery-preview .cta-button');
        
        if (galleryTitle) galleryTitle.textContent = t.gallery_preview.title;
        if (gallerySubtitle) gallerySubtitle.textContent = t.gallery_preview.subtitle;
        if (viewAllBtn) viewAllBtn.textContent = t.gallery_preview.view_all;
    }
    
    // Footer section
    if (t.footer) {
        const footerDescription = document.querySelector('.footer-section p');
        const quickLinksTitle = document.querySelector('.footer-section h3');
        const copyrightText = document.querySelector('.footer-bottom p');
        
        if (footerDescription) footerDescription.textContent = t.footer.premium_turkish;
        if (copyrightText) {
            copyrightText.innerHTML = `&copy; 2025 Adana Ocakbaşı. ${t.footer.rights}.`;
        }
    }
}

// Update about page translations
function updateAboutPage(t) {
    if (!t.about) return;
    
    // Hero section
    const pageTitle = document.querySelector('.about-hero .hero-title');
    const pageSubtitle = document.querySelector('.about-hero .hero-subtitle');
    
    if (pageTitle) pageTitle.textContent = t.about.title;
    if (pageSubtitle) pageSubtitle.textContent = t.about.subtitle;
    
    // Main about content section
    const storyTitle = document.querySelector('.story-content h2');
    const storyParagraphs = document.querySelectorAll('.story-content p');
    
    if (storyTitle) storyTitle.textContent = t.about.since;
    if (storyParagraphs.length >= 1) {
        // Replace the first paragraph with the main authentic text
        storyParagraphs[0].textContent = t.about.main_text;
        // If there's a second paragraph, use it for the closing
        if (storyParagraphs.length >= 2 && t.about.closing) {
            storyParagraphs[1].textContent = t.about.closing;
        }
    }
    
    // Values section
    const valuesTitle = document.querySelector('.values-section .section-title');
    const valuesSubtitle = document.querySelector('.values-section .section-subtitle');
    
    if (valuesTitle) valuesTitle.textContent = t.about.values;
    if (valuesSubtitle) valuesSubtitle.textContent = t.about.values_subtitle;
    
    // Value cards
    const valueCards = document.querySelectorAll('.value-card');
    const valueKeys = ['authenticity', 'passion', 'quality', 'hospitality', 'excellence', 'tradition'];
    
    valueCards.forEach((card, index) => {
        if (index < valueKeys.length) {
            const key = valueKeys[index];
            const title = card.querySelector('.value-title');
            const desc = card.querySelector('.value-description');
            
            if (title && t.about[key]) title.textContent = t.about[key];
            if (desc && t.about[key + '_desc']) desc.textContent = t.about[key + '_desc'];
        }
    });
    
    // Team section
    const teamTitle = document.querySelector('.team-section .section-title');
    const teamIntro = document.querySelector('.team-intro p');
    const masterfulTitle = document.querySelector('.team-section .story-content h2');
    const masterfulParagraphs = document.querySelectorAll('.team-section .story-content p');
    
    if (teamTitle) teamTitle.textContent = t.about.team;
    if (teamIntro) teamIntro.textContent = t.about.team_intro;
    if (masterfulTitle) masterfulTitle.textContent = t.about.masterful;
    if (masterfulParagraphs.length >= 2) {
        masterfulParagraphs[0].textContent = t.about.masterful_p1;
        masterfulParagraphs[1].textContent = t.about.masterful_p2;
    }
    
    // CTA section
    const ctaTitle = document.querySelector('.cta-title');
    const ctaSubtitle = document.querySelector('.cta-subtitle');
    const viewMenuBtn = document.querySelector('.btn-fire');
    const reserveBtn = document.querySelector('.btn-outline');
    
    if (ctaTitle) ctaTitle.textContent = t.about.experience;
    if (ctaSubtitle) ctaSubtitle.textContent = t.about.reserve_today;
    if (viewMenuBtn) viewMenuBtn.textContent = t.about.view_menu;
    if (reserveBtn) reserveBtn.textContent = t.about.make_reservation;
}

// Update menu page translations
function updateMenuPage(t) {
    const pageTitle = document.querySelector('.menu-hero .hero-title');
    const pageSubtitle = document.querySelector('.menu-hero .hero-subtitle');
    
    if (pageTitle && t.menu) pageTitle.textContent = t.menu.title;
    if (pageSubtitle && t.menu) pageSubtitle.textContent = t.menu.subtitle;
}

// Update gallery page translations
function updateGalleryPage(t) {
    const pageTitle = document.querySelector('.gallery-hero .hero-title');
    const pageSubtitle = document.querySelector('.gallery-hero .hero-subtitle');
    
    if (pageTitle && t.gallery) pageTitle.textContent = t.gallery.title;
    if (pageSubtitle && t.gallery) pageSubtitle.textContent = t.gallery.subtitle;
    
    // Update filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        const filter = btn.getAttribute('data-filter');
        if (filter && t.gallery) {
            const key = `filter_${filter}`;
            if (t.gallery[key]) {
                btn.textContent = t.gallery[key];
            }
        }
    });
}

// Update contact page translations
function updateContactPage(t) {
    const pageTitle = document.querySelector('.contact-hero .hero-title');
    const pageSubtitle = document.querySelector('.contact-hero .hero-subtitle');
    
    if (pageTitle && t.contact) pageTitle.textContent = t.contact.title;
    if (pageSubtitle && t.contact) pageSubtitle.textContent = t.contact.subtitle;
}

// DOMContentLoaded Event
document.addEventListener('DOMContentLoaded', () => {
    // Load translations on page load
    loadTranslations();
    
    // Language switcher
    const langButtons = document.querySelectorAll('.lang-btn');
    langButtons.forEach(btn => {
        // Set active state based on saved language
        if (btn.getAttribute('data-lang') === currentLang) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
        
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            langButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            // Update current language
            currentLang = btn.getAttribute('data-lang');
            // Save to localStorage
            localStorage.setItem('selectedLanguage', currentLang);
            // Apply translations
            applyTranslations();
        });
    });
    
    // Mobile menu toggle
    const mobileToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navBar = document.querySelector('.premium-nav');
    const navContainer = document.querySelector('.nav-container');
    const languageSwitcher = document.querySelector('.language-switcher');
    
    // Dynamically position mobile nav based on actual nav height
    function updateNavMenuPosition() {
        if (!navMenu || !navBar) return;

        // Match CSS breakpoint used for mobile nav styles
        const isMobile = window.matchMedia('(max-width: 768px)').matches;
        if (isMobile) {
            const navHeight = navBar.getBoundingClientRect().height;
            navMenu.style.position = 'fixed';
            navMenu.style.top = `${navHeight}px`;
            navMenu.style.height = `calc(100vh - ${navHeight}px)`;
        } else {
            // On desktop, ensure inline mobile styles are cleared so the header doesn't stretch
            navMenu.style.position = '';
            navMenu.style.top = '';
            navMenu.style.height = '';
            navMenu.classList.remove('active');
        }
    }

    // Move language switcher into the slide-out menu on mobile to free space for the hamburger
    function relocateLanguageSwitcher() {
        if (!languageSwitcher || !navMenu || !navContainer) return;
        const isMobile = window.matchMedia('(max-width: 768px)').matches;
        if (isMobile) {
            if (!navMenu.contains(languageSwitcher)) {
                navMenu.appendChild(languageSwitcher);
            }
        } else {
            if (!navContainer.contains(languageSwitcher)) {
                // Place it just before the hamburger button so layout stays tidy
                navContainer.insertBefore(languageSwitcher, mobileToggle || null);
            }
        }
    }
    
    console.log('Mobile toggle element:', mobileToggle);
    console.log('Nav menu element:', navMenu);
    
    if (mobileToggle && navMenu) {
        console.log('Mobile menu elements found, adding event listeners');
        
        // Initial position and on resize
        updateNavMenuPosition();
        relocateLanguageSwitcher();
        window.addEventListener('resize', () => { 
            updateNavMenuPosition();
            relocateLanguageSwitcher();
        });
        window.addEventListener('orientationchange', () => { 
            updateNavMenuPosition();
            relocateLanguageSwitcher();
        });

        // Also run after fonts load which can affect nav height
        if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => {
                updateNavMenuPosition();
                relocateLanguageSwitcher();
            }).catch(() => {});
        }
        
        mobileToggle.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            console.log('Mobile toggle clicked');
            
            // Ensure position is up-to-date before toggling
            updateNavMenuPosition();
            
            navMenu.classList.toggle('active');
            mobileToggle.classList.toggle('active');
            
            // Prevent body scroll when menu is open
            if (navMenu.classList.contains('active')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
            
            console.log('Nav menu active state:', navMenu.classList.contains('active'));
        });
        
        // Close menu when clicking nav links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                mobileToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    } else {
        console.error('Mobile menu elements not found!');
        console.error('Mobile toggle:', mobileToggle);
        console.error('Nav menu:', navMenu);
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Scroll to top button
    const scrollTopBtn = document.getElementById('scrollTop');
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });
        
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                // Optional: Stop observing after animation
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all elements with animate-on-scroll class
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
    
    // Loading screen
    window.addEventListener('load', () => {
        const loader = document.getElementById('loader');
        if (loader) {
            setTimeout(() => {
                loader.classList.add('hidden');
                setTimeout(() => {
                    loader.style.display = 'none';
                }, 500);
            }, 500);
        }
    });
    
    // Load homepage specials
    loadHomepageSpecials();
});

// Homepage Specials Dynamic Loading
function loadHomepageSpecials() {
    const container = document.getElementById('specials-container');
    if (!container) {
        console.log('Specials container not found, not on homepage');
        return; // Only run on homepage
    }
    
    console.log('Loading homepage specials...');
    const imageBasePath = 'assets/images/optimized/';
    
    // Since we confirmed the JSON is accessible, let's use the simplest path
    fetch('data/homepage_specials.json')
        .then(response => {
            console.log('Fetch response status:', response.status, response.statusText);
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            console.log('Successfully loaded specials data:', data);
            
            if (!data.specials || !Array.isArray(data.specials)) {
                console.error('Invalid data format:', data);
                showFallbackContent();
                return;
            }
            
            let specialsHTML = '';
            const lang = currentLang || 'de';
            console.log(`Rendering in language: ${lang}`);
            
            data.specials.forEach((special, index) => {
                const imageName = special.image_base_name;
                const name = special.name[lang] || special.name['de'] || 'N/A';
                const description = special.description[lang] || special.description['de'] || '';
                const price = special.price.toString().replace('.', ','); // German price format
                
                specialsHTML += `
                    <div class="premium-card animate-on-scroll" style="animation-delay: ${index * 0.2}s;">
                        <img 
                            src="${imageBasePath}${imageName}_1280w.jpg"
                            alt="${name}"
                            class="card-image"
                            loading="lazy"
                            onerror="this.src='${imageBasePath}${imageName}.jpg'"
                        >
                        <div class="card-content">
                            <h3 class="card-title">${name}</h3>
                            <p class="card-description">${description}</p>
                            <span class="card-price">€${price}</span>
                        </div>
                    </div>
                `;
            });
            
            container.innerHTML = specialsHTML;
            console.log(`Successfully rendered ${data.specials.length} specials`);
            
            // Re-observe new elements for animations
            setTimeout(() => {
                const newCards = container.querySelectorAll('.animate-on-scroll');
                console.log(`Re-observing ${newCards.length} new cards for animations`);
                newCards.forEach(card => {
                    if (typeof observer !== 'undefined' && observer.observe) {
                        observer.observe(card);
                    }
                });
            }, 100);
        })
        .catch(error => {
            console.error('Error loading homepage specials:', error);
            showFallbackContent();
        });
    
    function showFallbackContent() {
        console.log('Showing fallback content');
        // Show static content as backup
        container.innerHTML = `
            <div class="premium-card animate-on-scroll">
                <img 
                    src="${imageBasePath}1_1280w.jpg"
                    alt="Adana Kebap"
                    class="card-image"
                    loading="lazy"
                >
                <div class="card-content">
                    <h3 class="card-title">Adana Kebap</h3>
                    <p class="card-description">Handgemachtes Hackfleischspieß mit orientalischen Gewürzen, scharf gewürzt.</p>
                    <span class="card-price">€18,50</span>
                </div>
            </div>
            <div class="premium-card animate-on-scroll">
                <img 
                    src="${imageBasePath}2_1280w.jpg"
                    alt="İçli Köfte"
                    class="card-image"
                    loading="lazy"
                >
                <div class="card-content">
                    <h3 class="card-title">İçli Köfte</h3>
                    <p class="card-description">Gefüllte Bulgurtaschen mit Rinderhackfleisch, Zwiebeln und Gewürzen.</p>
                    <span class="card-price">€9,00</span>
                </div>
            </div>
            <div class="premium-card animate-on-scroll">
                <img 
                    src="${imageBasePath}3_1280w.jpg"
                    alt="Fırında Peynir"
                    class="card-image"
                    loading="lazy"
                >
                <div class="card-content">
                    <h3 class="card-title">Fırında Peynir</h3>
                    <p class="card-description">Gebackener Schafskäse mit Tomaten, Peperoni und frischen Kräutern.</p>
                    <span class="card-price">€12,50</span>
                </div>
            </div>
        `;
        
        // Re-observe fallback cards
        setTimeout(() => {
            const newCards = container.querySelectorAll('.animate-on-scroll');
            console.log(`Re-observing ${newCards.length} fallback cards for animations`);
            newCards.forEach(card => {
                if (typeof observer !== 'undefined' && observer.observe) {
                    observer.observe(card);
                }
            });
        }, 100);
    }
}

