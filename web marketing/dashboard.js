 // Mobile Toggle
        const mobileToggle = document.getElementById('mobileToggle');
        const mobileMenu = document.getElementById('mobileMenu');

        mobileToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
        });

        // Mobile Dropdown Toggle
        function toggleMobileDropdown(event, id) {
            event.preventDefault();
            const dropdown = document.getElementById(id);
            dropdown.classList.toggle('active');
        }

        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.nav-item') && !e.target.closest('.mobile-nav-item')) {
                document.querySelectorAll('.mobile-dropdown').forEach(dropdown => {
                    dropdown.classList.remove('active');
                });
            }
        });

        // Active state on click
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            });
        });

const cardsContainer = document.getElementById('cardsContainer');
        const cards = document.querySelectorAll('.card');
        const mediaItems = document.querySelectorAll('.media-item');

        // Function to activate card and media
        function activateCard(card) {
            // Remove active class from all cards
            cards.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked card
            card.classList.add('active');
            
            // Get media id from card
            const mediaId = card.getAttribute('data-media');
            
            // Hide all media items
            mediaItems.forEach(item => item.classList.remove('active'));
            
            // Show corresponding media item
            const targetMedia = document.querySelector(`.media-item[data-id="${mediaId}"]`);
            if (targetMedia) {
                targetMedia.classList.add('active');
            }
        }

        // Click event for cards
        cards.forEach(card => {
            card.addEventListener('click', () => {
                activateCard(card);
                
                // Scroll card into view smoothly
                card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            });
        });

        // Intersection Observer for scroll detection
        const observerOptions = {
            root: cardsContainer,
            rootMargin: '-50% 0px -50% 0px',
            threshold: 0
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    activateCard(entry.target);
                }
            });
        }, observerOptions);

        // Observe all cards
        cards.forEach(card => {
            observer.observe(card);
        });

        // ============================================
// HIVE Additional Sections - Main JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // SCROLL ANIMATIONS
    // ============================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const animateOnScroll = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);

    // Add animation class to cards and sections
    const animatedElements = document.querySelectorAll(
        '.ai-feature-card, .testimonial-card, .product-card, .resource-card, .stat-item'
    );
    
    animatedElements.forEach(function(element) {
        element.classList.add('animate-on-scroll');
        animateOnScroll.observe(element);
    });

    // ============================================
    // STATS COUNTER ANIMATION
    // ============================================
    function animateCounter(element, target, duration) {
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;

        const timer = setInterval(function() {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            // Format number with commas
            const formatted = Math.floor(current).toLocaleString();
            element.textContent = formatted;
        }, 16);
    }

    // Observe stats section
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                const target = parseInt(entry.target.getAttribute('data-count'));
                animateCounter(entry.target, target, 2000);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(function(stat) {
        statsObserver.observe(stat);
    });

    // ============================================
    // SCROLL PROGRESS INDICATOR
    // ============================================
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 3px;
        background: linear-gradient(90deg, #0052CC 0%, #0065FF 100%);
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollProgress = (scrollTop / scrollHeight) * 100;
        progressBar.style.width = scrollProgress + '%';
    });

    // ============================================
    // FEATURE CARDS HOVER EFFECT
    // ============================================
    const featureCards = document.querySelectorAll('.ai-feature-card');
    
    featureCards.forEach(function(card) {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.visual-icon svg');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
            }
        });

        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.visual-icon svg');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });

    // ============================================
    // PRODUCT CARDS INTERACTION
    // ============================================
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(function(card) {
        card.addEventListener('click', function() {
            // Remove active from all
            productCards.forEach(function(c) {
                c.style.borderColor = '#DFE1E6';
            });
            
            // Add active to clicked
            this.style.borderColor = '#0052CC';
            
            // Log or handle click
            const productName = this.querySelector('.product-name').textContent;
            console.log('Product clicked:', productName);
        });
    });

    // ============================================
    // TESTIMONIAL CARDS ANIMATION
    // ============================================
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    
    testimonialCards.forEach(function(card, index) {
        card.style.animationDelay = (index * 0.1) + 's';
    });

    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#' && href.length > 1) {
                const target = document.querySelector(href);
                
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // ============================================
    // BUTTON RIPPLE EFFECT
    // ============================================
    const buttons = document.querySelectorAll('.btn-primary-large, .btn-secondary-large');
    
    buttons.forEach(function(button) {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.position = 'absolute';
            ripple.style.borderRadius = '50%';
            ripple.style.background = 'rgba(255, 255, 255, 0.6)';
            ripple.style.transform = 'scale(0)';
            ripple.style.animation = 'ripple 0.6s ease-out';
            ripple.style.pointerEvents = 'none';
            
            this.style.position = 'relative';
            this.style.overflow = 'hidden';
            this.appendChild(ripple);
            
            setTimeout(function() {
                ripple.remove();
            }, 600);
        });
    });

    // Add ripple animation CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // ============================================
    // RESOURCE CARDS HOVER PARALLAX
    // ============================================
    const resourceCards = document.querySelectorAll('.resource-card');
    
    resourceCards.forEach(function(card) {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const deltaX = (x - centerX) / centerX;
            const deltaY = (y - centerY) / centerY;
            
            const image = this.querySelector('.resource-image img');
            if (image) {
                image.style.transform = `scale(1.05) translate(${deltaX * 10}px, ${deltaY * 10}px)`;
            }
        });

        card.addEventListener('mouseleave', function() {
            const image = this.querySelector('.resource-image img');
            if (image) {
                image.style.transform = 'scale(1) translate(0, 0)';
            }
        });
    });

    // ============================================
    // LANGUAGE SELECTOR (MOCK)
    // ============================================
    const languageSelector = document.querySelector('.language-selector');
    
    if (languageSelector) {
        languageSelector.addEventListener('click', function() {
            // Mock language selection
            const languages = ['English', 'Español', 'Français', 'Deutsch', '日本語'];
            const currentIndex = languages.indexOf(this.textContent.trim());
            const nextIndex = (currentIndex + 1) % languages.length;
            
            this.textContent = languages[nextIndex];
            
            console.log('Language changed to:', languages[nextIndex]);
        });
    }

    // ============================================
    // SCROLL PROGRESS INDICATOR
    // ============================================
    function updateScrollProgress() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollProgress = (scrollTop / scrollHeight) * 100;
        
        // You can use this to show a progress bar
        // Example: document.querySelector('.progress-bar').style.width = scrollProgress + '%';
    }

    window.addEventListener('scroll', function() {
        updateScrollProgress();
    });

    // ============================================
    // PARALLAX EFFECT ON SCROLL
    // ============================================
    function handleParallax() {
        const scrolled = window.pageYOffset;
        
        // Parallax for hero section elements
        const parallaxElements = document.querySelectorAll('[data-parallax]');
        
        parallaxElements.forEach(function(element) {
            const speed = element.getAttribute('data-parallax') || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }

    let parallaxTicking = false;
    
    window.addEventListener('scroll', function() {
        if (!parallaxTicking) {
            window.requestAnimationFrame(function() {
                handleParallax();
                parallaxTicking = false;
            });
            parallaxTicking = true;
        }
    });

    // ============================================
    // LAZY LOAD IMAGES
    // ============================================
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(function(entry) {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                        imageObserver.unobserve(img);
                    }
                }
            });
        });

        document.querySelectorAll('img[data-src]').forEach(function(img) {
            imageObserver.observe(img);
        });
    }

    // ============================================
    // COPY TO CLIPBOARD (For code examples if any)
    // ============================================
    function copyToClipboard(text) {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(function() {
                console.log('Copied to clipboard');
            });
        }
    }

    // ============================================
    // KEYBOARD NAVIGATION
    // ============================================
    document.addEventListener('keydown', function(e) {
        // ESC key to close modals or overlays
        if (e.key === 'Escape') {
            const modals = document.querySelectorAll('.modal.active');
            modals.forEach(function(modal) {
                modal.classList.remove('active');
            });
        }
    });

    // ============================================
    // FORM VALIDATION (If forms exist)
    // ============================================
    const forms = document.querySelectorAll('form');
    
    forms.forEach(function(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic validation
            const inputs = form.querySelectorAll('input[required], textarea[required]');
            let isValid = true;
            
            inputs.forEach(function(input) {
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('error');
                } else {
                    input.classList.remove('error');
                }
            });
            
            if (isValid) {
                console.log('Form is valid, submitting...');
                // Handle form submission
            } else {
                console.log('Form has errors');
            }
        });
    });

    // ============================================
    // SOCIAL SHARE FUNCTIONALITY
    // ============================================
    function shareOnSocial(platform, url, text) {
        const shareUrls = {
            twitter: `https://twitter.com/intent/tweet?url=${url}&text=${text}`,
            linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`
        };
        
        if (shareUrls[platform]) {
            window.open(shareUrls[platform], '_blank', 'width=600,height=400');
        }
    }

    // ============================================
    // INIT ON PAGE LOAD
    // ============================================
    window.addEventListener('load', function() {
        // Trigger initial calculations
        updateScrollProgress();
        handleParallax();
        
        // Add loaded class
        document.body.classList.add('page-loaded');
        
        console.log('✅ All sections loaded successfully!');
    });

    // ============================================
    // RESIZE HANDLER
    // ============================================
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            console.log('Window resized');
            // Recalculate any dynamic elements
        }, 250);
    });

    // ============================================
    // PERFORMANCE MONITORING
    // ============================================
    if ('PerformanceObserver' in window) {
        try {
            const perfObserver = new PerformanceObserver(function(list) {
                for (const entry of list.getEntries()) {
                    if (entry.duration > 50) {
                        console.warn('⚠️ Long task detected:', entry.name, entry.duration + 'ms');
                    }
                }
            });
            perfObserver.observe({ entryTypes: ['longtask'] });
        } catch (e) {
            // PerformanceObserver not supported
        }
    }

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================
    
    // Debounce
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = function() {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Throttle
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(function() {
                    inThrottle = false;
                }, limit);
            }
        };
    }

    // Check if in viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    // ============================================
    // CONSOLE BRANDING
    // ============================================
    console.log('%c🚀 HIVE Platform ', 'background: linear-gradient(135deg, #0052CC 0%, #0065FF 100%); color: white; font-size: 20px; padding: 10px 20px; border-radius: 8px;');
    console.log('%cTransform teamwork with human-AI collaboration', 'color: #5E6C84; font-size: 14px; padding: 5px 0;');
    console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #DFE1E6;');
    console.log('%cInterested in joining our team? Visit hive.com/careers', 'color: #0052CC; font-size: 12px;');

});