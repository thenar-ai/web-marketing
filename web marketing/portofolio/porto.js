// ============================================
// PORTFOLIO-PAGE.JS
// Portfolio Page Functionality
// ============================================

document.addEventListener('DOMContentLoaded', function() {

    // ============================================
    // FILTER FUNCTIONALITY
    // ============================================
    const filterTabs = document.querySelectorAll('.filter-tab');
    const projectCards = document.querySelectorAll('.project-card');

    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active tab
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Filter projects
            projectCards.forEach((card, index) => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, index * 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // ============================================
    // SEARCH FUNCTIONALITY
    // ============================================
    const searchInput = document.getElementById('searchInput');
    
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            
            projectCards.forEach(card => {
                const projectName = card.getAttribute('data-name').toLowerCase();
                const projectTitle = card.querySelector('.project-title').textContent.toLowerCase();
                const projectDesc = card.querySelector('.project-description').textContent.toLowerCase();
                
                if (projectName.includes(searchTerm) || 
                    projectTitle.includes(searchTerm) || 
                    projectDesc.includes(searchTerm)) {
                    card.style.display = 'block';
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    }

    // ============================================
    // SORT FUNCTIONALITY
    // ============================================
    const sortSelect = document.getElementById('sortSelect');
    const portfolioGrid = document.getElementById('portfolioGrid');
    
    if (sortSelect && portfolioGrid) {
        sortSelect.addEventListener('change', function() {
            const sortValue = this.value;
            const cardsArray = Array.from(projectCards);
            
            cardsArray.sort((a, b) => {
                if (sortValue === 'name') {
                    const nameA = a.getAttribute('data-name').toLowerCase();
                    const nameB = b.getAttribute('data-name').toLowerCase();
                    return nameA.localeCompare(nameB);
                } else if (sortValue === 'latest') {
                    // Assuming cards are ordered by default (latest first)
                    return 0;
                } else if (sortValue === 'oldest') {
                    return 0; // Would reverse the default order
                }
            });
            
            // Re-append cards in sorted order
            cardsArray.forEach(card => {
                portfolioGrid.appendChild(card);
            });
            
            // Re-animate cards
            cardsArray.forEach((card, index) => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    card.style.transition = 'all 0.3s ease';
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, index * 50);
            });
        });
    }

    // ============================================
    // COUNTER ANIMATION FOR STATS
    // ============================================
    function animateCounter(element, target, duration) {
        let start = 0;
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target + '+';
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start);
            }
        }, 16);
    }

    // Observe stats section
    const statNumbers = document.querySelectorAll('.stat-number[data-count]');
    const statsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                entry.target.classList.add('counted');
                const target = parseInt(entry.target.getAttribute('data-count'));
                animateCounter(entry.target, target, 2000);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => {
        statsObserver.observe(stat);
    });

    // ============================================
    // LIKE BUTTON FUNCTIONALITY
    // ============================================
    const likeButtons = document.querySelectorAll('.btn-icon');
    
    likeButtons.forEach(button => {
        button.addEventListener('click', function() {
            this.classList.toggle('liked');
            const svg = this.querySelector('svg');
            
            if (this.classList.contains('liked')) {
                svg.style.fill = '#FF0000';
                svg.style.stroke = '#FF0000';
                // Add animation
                this.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 200);
            } else {
                svg.style.fill = 'none';
                svg.style.stroke = '#42526E';
            }
        });
    });

    // ============================================
    // LOAD MORE FUNCTIONALITY
    // ============================================
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', function() {
            // Simulate loading more projects
            this.textContent = 'Loading...';
            this.disabled = true;
            
            setTimeout(() => {
                // In real scenario, you would fetch more projects here
                alert('More projects loaded! (This is a demo)');
                this.textContent = 'Load More Projects';
                this.disabled = false;
            }, 1500);
        });
    }

    // ============================================
    // SCROLL REVEAL ANIMATION
    // ============================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Observe project cards
    projectCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        card.style.transitionDelay = `${index * 0.1}s`;
        revealObserver.observe(card);
    });

    // ============================================
    // MOBILE MENU TOGGLE
    // ============================================
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileMenu = document.getElementById('mobileMenu');

    if (mobileToggle && mobileMenu) {
        mobileToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            mobileMenu.classList.toggle('active');

            // Change icon
            const icon = mobileToggle.querySelector('svg path');
            if (mobileMenu.classList.contains('active')) {
                icon.setAttribute('d', 'M6 18L18 6M6 6l12 12');
            } else {
                icon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
            }
        });
    }

    // ============================================
    // MOBILE DROPDOWN TOGGLE
    // ============================================
    window.toggleMobileDropdown = function(event, id) {
        event.preventDefault();
        const dropdown = document.getElementById(id);
        const button = event.currentTarget;
        const chevron = button.querySelector('.chevron');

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

    // ============================================
    // DESKTOP DROPDOWN TOGGLE
    // ============================================
    window.toggleDesktopDropdown = function(event) {
        event.preventDefault();
        const navItem = event.currentTarget.closest('.nav-item');
        const dropdown = navItem.querySelector('.dropdown-menu');
        const chevron = event.currentTarget.querySelector('.chevron');

        // Close other dropdowns
        document.querySelectorAll('.dropdown-menu').forEach(dd => {
            if (dd !== dropdown) {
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
            if (mobileMenu) {
                mobileMenu.classList.remove('active');
            }
        }
    });
    

    // ============================================
    // PROJECT CARD HOVER EFFECT
    // ============================================
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const badges = this.querySelectorAll('.badge');
            badges.forEach((badge, index) => {
                setTimeout(() => {
                    badge.style.transform = 'scale(1.1)';
                }, index * 100);
            });
        });
        
        card.addEventListener('mouseleave', function() {
            const badges = this.querySelectorAll('.badge');
            badges.forEach(badge => {
                badge.style.transform = 'scale(1)';
            });
        });
    });

    // ============================================
    // VIEW DETAILS BUTTON
    // ============================================
    const viewButtons = document.querySelectorAll('.btn-view');
    
    viewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const projectCard = this.closest('.project-card');
            const projectName = projectCard.querySelector('.project-title').textContent;
            
            // In real scenario, navigate to project detail page
            console.log('Viewing project:', projectName);
            alert(`Viewing project: ${projectName}\n(This would navigate to detail page)`);
        });
    });

    // ============================================
    // SMOOTH SCROLL
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // ============================================
    // KEYBOARD NAVIGATION
    // ============================================
    document.addEventListener('keydown', function(e) {
        // ESC to clear search
        if (e.key === 'Escape' && searchInput) {
            searchInput.value = '';
            searchInput.dispatchEvent(new Event('input'));
        }
        
        // Ctrl/Cmd + K to focus search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            if (searchInput) {
                searchInput.focus();
            }
        }
    });

    // ============================================
    // BADGE TRANSITION
    // ============================================
    const badges = document.querySelectorAll('.badge');
    badges.forEach(badge => {
        badge.style.transition = 'transform 0.3s ease';
    });

    // ============================================
    // SCROLL TO TOP
    // ============================================
    const scrollToTop = document.createElement('button');
    scrollToTop.innerHTML = '↑';
    scrollToTop.className = 'scroll-to-top';
    scrollToTop.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: #0052CC;
        color: white;
        border: none;
        border-radius: 50%;
        font-size: 20px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 4px 12px rgba(0, 82, 204, 0.3);
    `;
    
    document.body.appendChild(scrollToTop);
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 500) {
            scrollToTop.style.opacity = '1';
            scrollToTop.style.visibility = 'visible';
        } else {
            scrollToTop.style.opacity = '0';
            scrollToTop.style.visibility = 'hidden';
        }
    });
    
    scrollToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ============================================
    // RESIZE HANDLER
    // ============================================
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            // Recalculate layout if needed
            console.log('Window resized');
        }, 250);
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

        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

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
    // TAG CLICK FUNCTIONALITY
    // ============================================
    const tags = document.querySelectorAll('.tag');
    
    tags.forEach(tag => {
        tag.addEventListener('click', function() {
            const tagText = this.textContent;
            if (searchInput) {
                searchInput.value = tagText;
                searchInput.dispatchEvent(new Event('input'));
                searchInput.focus();
            }
        });
        
        // Add hover effect
        tag.style.cursor = 'pointer';
        tag.style.transition = 'all 0.2s ease';
        
        tag.addEventListener('mouseenter', function() {
            this.style.background = '#E9F2FF';
            this.style.color = '#0052CC';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.background = '#F4F5F7';
            this.style.color = '#42526E';
        });
    });

    // ============================================
    // INITIALIZE TOOLTIPS (OPTIONAL)
    // ============================================
    const elementsWithTitle = document.querySelectorAll('[title]');
    elementsWithTitle.forEach(element => {
        element.addEventListener('mouseenter', function() {
            const title = this.getAttribute('title');
            const tooltip = document.createElement('div');
            tooltip.className = 'tooltip';
            tooltip.textContent = title;
            tooltip.style.cssText = `
                position: absolute;
                background: #172B4D;
                color: white;
                padding: 6px 12px;
                border-radius: 3px;
                font-size: 12px;
                white-space: nowrap;
                pointer-events: none;
                z-index: 9999;
            `;
            document.body.appendChild(tooltip);
            
            const rect = this.getBoundingClientRect();
            tooltip.style.top = (rect.top - tooltip.offsetHeight - 8) + 'px';
            tooltip.style.left = (rect.left + rect.width / 2 - tooltip.offsetWidth / 2) + 'px';
            
            this._tooltip = tooltip;
        });
        
        element.addEventListener('mouseleave', function() {
            if (this._tooltip) {
                this._tooltip.remove();
                this._tooltip = null;
            }
        });
    });

    // ============================================
    // CONSOLE BRANDING
    // ============================================
    console.log('%c🎨 HIVE Portfolio ', 'background: #0052CC; color: white; font-size: 20px; padding: 10px; border-radius: 3px; font-weight: bold;');
    console.log('%cProject Showcase Page', 'color: #42526E; font-size: 12px; padding: 5px 0;');
    console.log('%c━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'color: #EBECF0;');
    console.log('%cPage loaded successfully! ✓', 'color: #36B37E; font-size: 14px; font-weight: bold;');
    console.log('%cKeyboard shortcuts:', 'color: #0052CC; font-size: 12px; font-weight: bold;');
    console.log('%c• Ctrl/Cmd + K: Focus search', 'color: #6B778C; font-size: 11px;');
    console.log('%c• ESC: Clear search', 'color: #6B778C; font-size: 11px;');

    // ============================================
    // ANALYTICS TRACKING (OPTIONAL)
    // ============================================
    function trackEvent(category, action, label) {
        console.log('Analytics:', category, action, label);
        // Add your analytics code here (Google Analytics, etc.)
    }

    // Track filter usage
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            trackEvent('Portfolio', 'Filter', this.getAttribute('data-filter'));
        });
    });

    // Track project views
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            const projectName = this.closest('.project-card').querySelector('.project-title').textContent;
            trackEvent('Portfolio', 'View Project', projectName);
        });
    });

});