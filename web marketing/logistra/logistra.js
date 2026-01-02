// ============================================
// logistra STYLE TEMPLATE - MAIN JAVASCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    
    // ============================================
    // DESKTOP DROPDOWN NAVIGATION
    // ============================================
    const navItems = document.querySelectorAll('.nav-item[data-dropdown]');
    
    navItems.forEach(item => {
        const button = item.querySelector('.nav-button');
        
        button.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = item.classList.contains('open');
            
            // Close all dropdowns
            navItems.forEach(i => i.classList.remove('open'));
            
            // Toggle current dropdown
            if (!isOpen) {
                item.classList.add('open');
            }
        });
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-item')) {
            navItems.forEach(item => item.classList.remove('open'));
        }
    });

    // Prevent dropdown from closing when clicking inside
    document.querySelectorAll('.dropdown').forEach(dropdown => {
        dropdown.addEventListener('click', (e) => {
            e.stopPropagation();
        });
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
    // MOBILE MENU TOGGLE
    // ============================================
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileNav = document.getElementById('mobileNav');

    if (mobileToggle && mobileNav) {
        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            mobileNav.classList.toggle('active');
            
            // Change icon
            const icon = mobileToggle.querySelector('svg path');
            if (mobileNav.classList.contains('active')) {
                icon.setAttribute('d', 'M6 18L18 6M6 6l12 12');
            } else {
                icon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
            }
        });
    }

    // ============================================
    // MOBILE DROPDOWN TOGGLE
    // ============================================
    window.toggleMobileDropdown = function(id) {
        const dropdown = document.getElementById(id);
        const button = event.currentTarget;
        const chevron = button.querySelector('.chevron-icon');
        
        // Close other dropdowns
        document.querySelectorAll('.mobile-dropdown').forEach(dd => {
            if (dd.id !== id) {
                dd.classList.remove('active');
            }
        });
        
        // Toggle current dropdown
        dropdown.classList.toggle('active');
        
        // Rotate chevron
        if (dropdown.classList.contains('active')) {
            chevron.style.transform = 'rotate(180deg)';
        } else {
            chevron.style.transform = 'rotate(0)';
        }
    };

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.main-nav')) {
            if (mobileNav) {
                mobileNav.classList.remove('active');
            }
        }
    });

    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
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
                    
                    // Close mobile menu if open
                    if (mobileNav && mobileNav.classList.contains('active')) {
                        mobileNav.classList.remove('active');
                    }
                }
            }
        });
    });

    // ============================================
    // SCROLL ANIMATIONS
    // ============================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const animateOnScroll = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);

    // Add animation class to elements
    const animatedElements = document.querySelectorAll(
        '.feature-card, .integration-card, .testimonial-content'
    );
    
    animatedElements.forEach(element => {
        element.classList.add('fade-in-up');
        animateOnScroll.observe(element);
    });

    // ============================================
    // FEATURE CARD HOVER EFFECT
    // ============================================
    const featureCards = document.querySelectorAll('.feature-card');
    
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });

    // ============================================
    // BUTTON RIPPLE EFFECT
    // ============================================
    const buttons = document.querySelectorAll('.btn-primary, .btn-primary-large, .btn-secondary, .btn-secondary-large');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });

    // Add ripple CSS
    const style = document.createElement('style');
    style.textContent = `
        .btn-primary, .btn-primary-large, .btn-secondary, .btn-secondary-large {
            position: relative;
            overflow: hidden;
        }
        
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.6);
            transform: scale(0);
            animation: ripple-animation 0.6s ease-out;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }

        .fade-in-up {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease-out;
        }

        .fade-in-up.animated {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);

    // ============================================
    // ACTIVE NAV LINK
    // ============================================
    const navButtons = document.querySelectorAll('.nav-button');
    
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all
            navButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active to clicked (if it's not a dropdown trigger)
            if (!this.parentElement.hasAttribute('data-dropdown')) {
                this.classList.add('active');
            }
        });
    });

    // ============================================
    // LAZY LOAD IMAGES
    // ============================================
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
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

        // Observe images with data-src attribute
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // ============================================
    // HANDLE WINDOW RESIZE
    // ============================================
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            // Close mobile menu on desktop
            if (window.innerWidth > 768 && mobileNav) {
                mobileNav.classList.remove('active');
            }
            
            // Close all dropdowns on resize
            navItems.forEach(item => item.classList.remove('open'));
        }, 250);
    });

    // ============================================
    // SCROLL TO TOP FUNCTIONALITY
    // ============================================
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(function() {
            // You can add scroll-based animations here
            const scrolled = window.pageYOffset;
            
            // Add shadow to navbar on scroll
            const nav = document.querySelector('.main-nav');
            if (scrolled > 10) {
                nav.style.boxShadow = '0 2px 8px rgba(9, 30, 66, 0.08)';
            } else {
                nav.style.boxShadow = 'none';
            }
        }, 100);
    });

    // ============================================
    // PREVENT DROPDOWN LINK DEFAULT IF NEEDED
    // ============================================
    document.querySelectorAll('.dropdown-link, .feature-link').forEach(link => {
        link.addEventListener('click', function(e) {
            // Prevent default only if href is '#'
            if (this.getAttribute('href') === '#') {
                e.preventDefault();
            }
        });
    });

    // ============================================
    // CONSOLE BRANDING
    // ============================================
    console.log('%c🐝 HIVE ', 'background: #0052CC; color: white; font-size: 20px; padding: 10px; border-radius: 3px; font-weight: bold;');
    console.log('%cProject Management Software', 'color: #42526E; font-size: 12px; padding: 5px 0;');
    console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #EBECF0;');
    console.log('%cTemplate loaded successfully! ✓', 'color: #36B37E; font-size: 14px; font-weight: bold;');

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================
    
    // Debounce function
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Check if element is in viewport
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
    // INIT MESSAGE
    // ============================================
    console.log('%cReady to customize! 🎨', 'color: #0052CC; font-size: 12px;');
    console.log('%cReplace image placeholders with your images', 'color: #6B778C; font-size: 11px;');
    console.log('%cUpdate logo placeholders with your logos', 'color: #6B778C; font-size: 11px;');

});