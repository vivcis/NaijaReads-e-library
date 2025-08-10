/**
 * NAVIGATION.JS - NaijaReads E-Library Navigation System
 * Handles page switching, navigation states, and routing for the Nigerian literature library
 * 
 * Features:
 * - Smooth page transitions with animations
 * - Synchronized top and sidebar navigation
 * - Active state management
 * - URL-friendly navigation (future enhancement ready)
 * - Responsive navigation behavior
 */

class NavigationManager {
    constructor() {
        this.currentPage = 'home';
        this.pages = ['home', 'portfolio', 'about', 'contact'];
        this.isTransitioning = false;
        
        this.init();
    }

    /**
     * Initialize navigation system
     */
    init() {
        this.bindEvents();
        this.setInitialPage();
        this.addKeyboardNavigation();
        console.log('🚀 NaijaReads Navigation System Initialized');
    }

    /**
     * Bind click events to navigation elements
     */
    bindEvents() {
        // Top navigation links
        const topNavLinks = document.querySelectorAll('.nav-link[data-page]');
        topNavLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetPage = link.getAttribute('data-page');
                this.navigateToPage(targetPage);
            });
        });

        // Sidebar navigation links
        const sidebarLinks = document.querySelectorAll('.sidebar-link[data-page]');
        sidebarLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetPage = link.getAttribute('data-page');
                this.navigateToPage(targetPage);
            });
        });

        // CTA button navigation
        const ctaButtons = document.querySelectorAll('.cta-button[data-target]');
        ctaButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                const targetPage = button.getAttribute('data-target');
                this.navigateToPage(targetPage);
            });
        });

        // Filter buttons for library page
        const filterButtons = document.querySelectorAll('.filter-btn[data-category]');
        filterButtons.forEach(button => {
            button.addEventListener('click', (e) => {
                e.preventDefault();
                this.filterBooks(button.getAttribute('data-category'));
                this.setActiveFilter(button);
            });
        });
    }

    /**
     * Navigate to a specific page with smooth transition
     * @param {string} pageId - The target page identifier
     */
    navigateToPage(pageId) {
        if (this.isTransitioning || pageId === this.currentPage) {
            return;
        }

        if (!this.pages.includes(pageId)) {
            console.warn(`⚠️ Invalid page: ${pageId}`);
            return;
        }

        this.isTransitioning = true;
        
        // Add loading animation to navigation
        this.showNavigationLoading();

        // Hide current page with fade out
        const currentPageElement = document.getElementById(this.currentPage);
        if (currentPageElement) {
            currentPageElement.style.opacity = '0';
            currentPageElement.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                currentPageElement.classList.remove('active');
                this.showPage(pageId);
            }, 300);
        } else {
            this.showPage(pageId);
        }
    }

    /**
     * Show the target page with animations
     * @param {string} pageId - The page to show
     */
    showPage(pageId) {
        // Hide all pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
        });

        // Show target page
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active');
            targetPage.style.opacity = '0';
            targetPage.style.transform = 'translateY(20px)';
            
            // Animate in
            setTimeout(() => {
                targetPage.style.opacity = '1';
                targetPage.style.transform = 'translateY(0)';
                this.isTransitioning = false;
                this.hideNavigationLoading();
            }, 50);
        }

        // Update navigation states
        this.updateNavigationStates(pageId);
        this.currentPage = pageId;

        // Update document title
        this.updatePageTitle(pageId);

        // Trigger page-specific initialization
        this.initializePage(pageId);

        // Analytics tracking (future implementation)
        this.trackPageView(pageId);
    }

    /**
     * Update active states for all navigation elements
     * @param {string} activePageId - The currently active page
     */
    updateNavigationStates(activePageId) {
        // Update top navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === activePageId) {
                link.classList.add('active');
            }
        });

        // Update sidebar navigation
        document.querySelectorAll('.sidebar-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === activePageId) {
                link.classList.add('active');
            }
        });
    }

    /**
     * Show loading animation on navigation elements
     */
    showNavigationLoading() {
        const navElements = document.querySelectorAll('.nav-link, .sidebar-link');
        navElements.forEach(element => {
            element.style.opacity = '0.6';
            element.style.pointerEvents = 'none';
        });
    }

    /**
     * Hide loading animation on navigation elements
     */
    hideNavigationLoading() {
        const navElements = document.querySelectorAll('.nav-link, .sidebar-link');
        navElements.forEach(element => {
            element.style.opacity = '1';
            element.style.pointerEvents = 'auto';
        });
    }

    /**
     * Filter books by category in the library page
     * @param {string} category - The category to filter by
     */
    filterBooks(category) {
        const bookCards = document.querySelectorAll('.book-card');
        
        bookCards.forEach((card, index) => {
            const cardCategory = card.getAttribute('data-category');
            const shouldShow = category === 'all' || cardCategory === category;
            
            if (shouldShow) {
                card.style.display = 'block';
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, index * 100);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });

        console.log(`📚 Filtered books by category: ${category}`);
    }

    /**
     * Set active state for filter buttons
     * @param {Element} activeButton - The button that was clicked
     */
    setActiveFilter(activeButton) {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        activeButton.classList.add('active');
    }

    /**
     * Add keyboard navigation support
     */
    addKeyboardNavigation() {
        document.addEventListener('keydown', (e) => {
            // Don't interfere if user is typing in an input
            if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
                return;
            }

            switch(e.key) {
                case '1':
                    this.navigateToPage('home');
                    break;
                case '2':
                    this.navigateToPage('portfolio');
                    break;
                case '3':
                    this.navigateToPage('about');
                    break;
                case '4':
                    this.navigateToPage('contact');
                    break;
                case 'ArrowLeft':
                    this.navigateToPreviousPage();
                    break;
                case 'ArrowRight':
                    this.navigateToNextPage();
                    break;
                case 'Home':
                    this.navigateToPage('home');
                    break;
            }
        });

        console.log('⌨️ Keyboard navigation enabled (1-4 keys, arrow keys)');
    }

    /**
     * Navigate to the previous page in sequence
     */
    navigateToPreviousPage() {
        const currentIndex = this.pages.indexOf(this.currentPage);
        const previousIndex = currentIndex > 0 ? currentIndex - 1 : this.pages.length - 1;
        this.navigateToPage(this.pages[previousIndex]);
    }

    /**
     * Navigate to the next page in sequence
     */
    navigateToNextPage() {
        const currentIndex = this.pages.indexOf(this.currentPage);
        const nextIndex = currentIndex < this.pages.length - 1 ? currentIndex + 1 : 0;
        this.navigateToPage(this.pages[nextIndex]);
    }

    /**
     * Set the initial page on load
     */
    setInitialPage() {
        // Check for URL hash or default to home
        const hash = window.location.hash.substring(1);
        const initialPage = this.pages.includes(hash) ? hash : 'home';
        
        this.showPage(initialPage);
        console.log(`🏠 Initial page set to: ${initialPage}`);
    }

    /**
     * Update the document title based on current page
     * @param {string} pageId - The current page identifier
     */
    updatePageTitle(pageId) {
        const pageTitles = {
            home: 'NaijaReads - Nigerian Digital Library',
            portfolio: 'Nigerian Literature Collection - NaijaReads',
            about: 'About NaijaReads - Nigerian Literary Heritage',
            contact: 'Contact NaijaReads - Connect with Nigerian Literature'
        };

        document.title = pageTitles[pageId] || 'NaijaReads - Nigerian Digital Library';
        
        // Update URL hash for bookmarking
        window.history.replaceState(null, '', `#${pageId}`);
    }

    /**
     * Initialize page-specific functionality
     * @param {string} pageId - The page being initialized
     */
    initializePage(pageId) {
        switch(pageId) {
            case 'portfolio':
                this.initializeLibraryPage();
                break;
            case 'contact':
                this.initializeContactPage();
                break;
            case 'about':
                this.initializeAboutPage();
                break;
            case 'home':
                this.initializeHomePage();
                break;
        }
    }

    /**
     * Initialize library page functionality
     */
    initializeLibraryPage() {
        // Reset to show all books
        this.filterBooks('all');
        
        // Initialize search functionality
        const searchInput = document.querySelector('.search-input');
        if (searchInput) {
            searchInput.value = '';
            this.initializeSearch();
        }

        console.log('📚 Library page initialized');
    }

    /**
     * Initialize search functionality for the library
     */
    initializeSearch() {
        const searchInput = document.querySelector('.search-input');
        const searchButton = document.querySelector('.search-button');
        
        if (!searchInput || !searchButton) return;

        // Real-time search as user types
        let searchTimeout;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                this.performSearch(e.target.value);
            }, 300);
        });

        // Search on button click
        searchButton.addEventListener('click', () => {
            this.performSearch(searchInput.value);
        });

        // Search on Enter key
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.performSearch(searchInput.value);
            }
        });
    }

    /**
     * Perform search functionality
     * @param {string} query - The search query
     */
    performSearch(query) {
        const bookCards = document.querySelectorAll('.book-card');
        const normalizedQuery = query.toLowerCase().trim();

        if (!normalizedQuery) {
            // Show all books if search is empty
            this.filterBooks('all');
            return;
        }

        bookCards.forEach((card, index) => {
            const title = card.querySelector('.book-title').textContent.toLowerCase();
            const author = card.querySelector('.book-author').textContent.toLowerCase();
            const category = card.querySelector('.book-category').textContent.toLowerCase();
            
            const matchesSearch = title.includes(normalizedQuery) || 
                                 author.includes(normalizedQuery) || 
                                 category.includes(normalizedQuery);

            if (matchesSearch) {
                card.style.display = 'block';
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, index * 50);
            } else {
                card.style.opacity = '0';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });

        console.log(`🔍 Search performed for: "${query}"`);
    }

    /**
     * Initialize contact page functionality
     */
    initializeContactPage() {
        // Initialize newsletter form
        this.initializeNewsletterForm();
        
        // Initialize contact form validation
        this.initializeContactForm();

        console.log('📞 Contact page initialized');
    }

    /**
     * Initialize newsletter subscription form
     */
    initializeNewsletterForm() {
        const newsletterForm = document.querySelector('.newsletter-form');
        if (!newsletterForm) return;

        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const emailInput = newsletterForm.querySelector('.newsletter-input');
            const email = emailInput.value.trim();
            
            if (this.validateEmail(email)) {
                this.processNewsletterSubscription(email);
                emailInput.value = '';
            } else {
                this.showNotification('Please enter a valid email address', 'error');
            }
        });
    }

    /**
     * Initialize contact form with validation
     */
    initializeContactForm() {
        const contactForm = document.querySelector('.contact-form');
        if (!contactForm) return;

        contactForm.addEventListener('submit', (e) => {
            if (!this.validateContactForm(contactForm)) {
                e.preventDefault();
                this.showNotification('Please fill in all required fields correctly', 'error');
            } else {
                this.showNotification('Thank you! Your message has been sent.', 'success');
            }
        });
    }

    /**
     * Validate email format
     * @param {string} email - Email to validate
     * @returns {boolean} - Whether email is valid
     */
    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Validate contact form
     * @param {Element} form - The form to validate
     * @returns {boolean} - Whether form is valid
     */
    validateContactForm(form) {
        const requiredFields = form.querySelectorAll('[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                isValid = false;
                field.style.borderColor = '#FF6B35';
            } else {
                field.style.borderColor = '#333';
            }
        });

        return isValid;
    }

    /**
     * Process newsletter subscription
     * @param {string} email - Email to subscribe
     */
    processNewsletterSubscription(email) {
        // Simulate API call
        const button = document.querySelector('.newsletter-btn');
        const originalText = button.innerHTML;
        
        button.innerHTML = 'Subscribing...';
        button.disabled = true;

        setTimeout(() => {
            this.showNotification(`Welcome to NaijaReads! Subscription confirmed for ${email}`, 'success');
            button.innerHTML = originalText;
            button.disabled = false;
        }, 2000);

        console.log(`📧 Newsletter subscription for: ${email}`);
    }

    /**
     * Initialize about page animations
     */
    initializeAboutPage() {
        // Animate statistics counters
        this.animateStatCounters();
        console.log('ℹ️ About page initialized');
    }

    /**
     * Initialize home page functionality
     */
    initializeHomePage() {
        // Animate floating books
        this.animateFloatingBooks();
        console.log('🏠 Home page initialized');
    }

    /**
     * Animate statistics counters on about page
     */
    animateStatCounters() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        statNumbers.forEach(stat => {
            const finalValue = stat.textContent;
            const isNumber = !isNaN(finalValue.replace(/[^0-9]/g, ''));
            
            if (isNumber) {
                const numericValue = parseInt(finalValue.replace(/[^0-9]/g, ''));
                this.animateCounter(stat, 0, numericValue, 2000, finalValue);
            }
        });
    }

    /**
     * Animate a counter from start to end value
     * @param {Element} element - Element to animate
     * @param {number} start - Starting value
     * @param {number} end - Ending value
     * @param {number} duration - Animation duration in ms
     * @param {string} suffix - Suffix to append (like + or %)
     */
    animateCounter(element, start, end, duration, originalText) {
        const range = end - start;
        const increment = range / (duration / 16);
        let current = start;

        const timer = setInterval(() => {
            current += increment;
            if (current >= end) {
                current = end;
                clearInterval(timer);
            }
            
            const displayValue = Math.floor(current);
            element.textContent = originalText.replace(/[0-9,]+/, displayValue.toLocaleString());
        }, 16);
    }

    /**
     * Animate floating books on home page
     */
    animateFloatingBooks() {
        const books = document.querySelectorAll('.book-item');
        books.forEach((book, index) => {
            book.style.animationDelay = `${index * 0.5}s`;
        });
    }

    /**
     * Show notification to user
     * @param {string} message - Notification message
     * @param {string} type - Notification type (success, error, info)
     */
    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            background: type === 'success' ? '#00E676' : type === 'error' ? '#FF6B35' : '#00E5FF',
            color: 'white',
            padding: '15px 25px',
            borderRadius: '10px',
            zIndex: '10000',
            opacity: '0',
            transform: 'translateX(100%)',
            transition: 'all 0.3s ease',
            maxWidth: '300px',
            boxShadow: '0 5px 15px rgba(0,0,0,0.3)'
        });

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Remove after 4 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 4000);
    }

    /**
     * Track page views for analytics
     * @param {string} pageId - Page being viewed
     */
    trackPageView(pageId) {
        // Future implementation for analytics
        console.log(`📊 Page view tracked: ${pageId}`);
    }
}

// Initialize navigation when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.navigationManager = new NavigationManager();
});

// Export for external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = NavigationManager;
}