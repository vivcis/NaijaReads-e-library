/**
 * ANIMATIONS.JS - NaijaReads Animation System
 * Handles scroll animations, interactive effects, and visual enhancements
 * for the Nigerian literature e-library platform
 * 
 * Features:
 * - Scroll-triggered animations (AOS-like functionality)
 * - Interactive hover effects
 * - Book card animations
 * - Parallax effects
 * - Loading animations
 * - Particle effects
 * - Smooth transitions
 */

class AnimationController {
    constructor() {
        this.animatedElements = new Set();
        this.scrollPosition = 0;
        this.isAnimating = false;
        this.animationQueue = [];
        
        this.init();
    }

    /**
     * Initialize animation system
     */
    init() {
        this.setupScrollAnimations();
        this.setupInteractiveEffects();
        this.setupParallaxEffects();
        this.setupLoadingAnimations();
        this.bindScrollEvents();
        this.createParticleSystem();
        
        console.log('✨ NaijaReads Animation System Initialized');
    }

    /**
     * Setup scroll-triggered animations
     */
    setupScrollAnimations() {
        // Find all elements with data-aos attributes
        const animatedElements = document.querySelectorAll('[data-aos]');
        
        animatedElements.forEach(element => {
            // Set initial state
            this.setInitialAnimationState(element);
            
            // Store element for scroll checking
            this.animatedElements.add({
                element: element,
                animation: element.getAttribute('data-aos'),
                delay: parseInt(element.getAttribute('data-aos-delay')) || 0,
                duration: parseInt(element.getAttribute('data-aos-duration')) || 600,
                triggered: false
            });
        });

        console.log(`🎬 Registered ${animatedElements.length} scroll animations`);
    }

    /**
     * Set initial animation state for elements
     * @param {Element} element - Element to initialize
     */
    setInitialAnimationState(element) {
        const animation = element.getAttribute('data-aos');
        
        element.style.transition = 'all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        
        switch(animation) {
            case 'fade-up':
                element.style.opacity = '0';
                element.style.transform = 'translateY(30px)';
                break;
            case 'fade-down':
                element.style.opacity = '0';
                element.style.transform = 'translateY(-30px)';
                break;
            case 'fade-left':
                element.style.opacity = '0';
                element.style.transform = 'translateX(30px)';
                break;
            case 'fade-right':
                element.style.opacity = '0';
                element.style.transform = 'translateX(-30px)';
                break;
            case 'zoom-in':
                element.style.opacity = '0';
                element.style.transform = 'scale(0.8)';
                break;
            case 'zoom-out':
                element.style.opacity = '0';
                element.style.transform = 'scale(1.2)';
                break;
            case 'flip-left':
                element.style.opacity = '0';
                element.style.transform = 'perspective(1000px) rotateY(-90deg)';
                break;
            case 'flip-right':
                element.style.opacity = '0';
                element.style.transform = 'perspective(1000px) rotateY(90deg)';
                break;
        }
    }

    /**
     * Setup interactive hover and click effects
     */
    setupInteractiveEffects() {
        this.setupBookCardEffects();
        this.setupButtonEffects();
        this.setupNavigationEffects();
        this.setupFormEffects();
        
        console.log('🎯 Interactive effects initialized');
    }

    /**
     * Setup book card hover and interaction effects
     */
    setupBookCardEffects() {
        const bookCards = document.querySelectorAll('.book-card');
        
        bookCards.forEach(card => {
            // Enhanced hover effect
            card.addEventListener('mouseenter', () => {
                this.animateBookCardHover(card, true);
            });
            
            card.addEventListener('mouseleave', () => {
                this.animateBookCardHover(card, false);
            });

            // Click effect for book cards
            card.addEventListener('click', (e) => {
                if (!e.target.closest('.read-btn') && !e.target.closest('.download-btn')) {
                    this.animateBookCardClick(card);
                }
            });

            // Setup book action buttons
            const readBtn = card.querySelector('.read-btn');
            const downloadBtn = card.querySelector('.download-btn');
            
            if (readBtn) {
                readBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.animateReadAction(readBtn, card);
                });
            }
            
            if (downloadBtn) {
                downloadBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this.animateDownloadAction(downloadBtn, card);
                });
            }
        });
    }

    /**
     * Animate book card hover effects
     * @param {Element} card - Book card element
     * @param {boolean} isHover - Whether hovering or not
     */
    animateBookCardHover(card, isHover) {
        const bookImage = card.querySelector('.book-image');
        const bookInfo = card.querySelector('.book-info');
        
        if (isHover) {
            card.style.transform = 'translateY(-15px) scale(1.03)';
            card.style.boxShadow = '0 25px 50px rgba(0, 229, 255, 0.3)';
            
            if (bookImage) {
                bookImage.style.transform = 'scale(1.1) rotate(2deg)';
            }
            
            if (bookInfo) {
                bookInfo.style.transform = 'translateY(-5px)';
            }
            
            // Add glow effect
            card.style.border = '1px solid rgba(0, 229, 255, 0.5)';
            
        } else {
            card.style.transform = 'translateY(0) scale(1)';
            card.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
            
            if (bookImage) {
                bookImage.style.transform = 'scale(1) rotate(0deg)';
            }
            
            if (bookInfo) {
                bookInfo.style.transform = 'translateY(0)';
            }
            
            card.style.border = '1px solid #333';
        }
    }

    /**
     * Animate book card click effect
     * @param {Element} card - Book card element
     */
    animateBookCardClick(card) {
        // Create ripple effect
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute;
            border-radius: 50%;
            background: rgba(0, 229, 255, 0.6);
            transform: scale(0);
            animation: rippleAnimation 0.6s linear;
            pointer-events: none;
        `;
        
        const rect = card.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (rect.width / 2 - size / 2) + 'px';
        ripple.style.top = (rect.height / 2 - size / 2) + 'px';
        
        card.style.position = 'relative';
        card.appendChild(ripple);
        
        // Remove ripple after animation
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.parentNode.removeChild(ripple);
            }
        }, 600);
        
        // Add CSS animation if not already present
        if (!document.querySelector('#ripple-animation')) {
            const style = document.createElement('style');
            style.id = 'ripple-animation';
            style.textContent = `
                @keyframes rippleAnimation {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    /**
     * Animate read button action
     * @param {Element} button - Read button element
     * @param {Element} card - Parent card element
     */
    animateReadAction(button, card) {
        const originalText = button.textContent;
        
        // Button loading animation
        button.textContent = 'Opening...';
        button.style.background = 'linear-gradient(45deg, #00E676, #4CAF50)';
        button.disabled = true;
        
        // Card loading effect
        card.style.opacity = '0.7';
        card.style.transform = 'scale(0.98)';
        
        // Simulate book opening
        setTimeout(() => {
            this.showBookReader(card);
            
            // Reset button
            button.textContent = originalText;
            button.style.background = '';
            button.disabled = false;
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
        }, 2000);
    }

    /**
     * Animate download button action
     * @param {Element} button - Download button element
     * @param {Element} card - Parent card element
     */
    animateDownloadAction(button, card) {
        const originalText = button.textContent;
        
        // Create download progress animation
        button.textContent = 'Downloading...';
        button.style.background = 'linear-gradient(45deg, #FF6B35, #FF9800)';
        button.disabled = true;
        
        // Progress bar animation
        const progressBar = document.createElement('div');
        progressBar.style.cssText = `
            position: absolute;
            bottom: 0;
            left: 0;
            height: 3px;
            background: linear-gradient(90deg, #00E5FF, #7C4DFF);
            width: 0%;
            transition: width 2s ease;
            border-radius: 0 0 15px 15px;
        `;
        
        card.style.position = 'relative';
        card.appendChild(progressBar);
        
        // Animate progress
        setTimeout(() => {
            progressBar.style.width = '100%';
        }, 100);
        
        setTimeout(() => {
            this.showDownloadComplete(card);
            
            // Reset button
            button.textContent = originalText;
            button.style.background = '';
            button.disabled = false;
            
            // Remove progress bar
            if (progressBar.parentNode) {
                progressBar.parentNode.removeChild(progressBar);
            }
        }, 2500);
    }

    /**
     * Setup button hover effects
     */
    setupButtonEffects() {
        const buttons = document.querySelectorAll('.cta-button, .submit-btn, .newsletter-btn');
        
        buttons.forEach(button => {
            button.addEventListener('mouseenter', () => {
                this.animateButtonHover(button, true);
            });
            
            button.addEventListener('mouseleave', () => {
                this.animateButtonHover(button, false);
            });
            
            button.addEventListener('click', () => {
                this.animateButtonClick(button);
            });
        });
    }

    /**
     * Animate button hover effects
     * @param {Element} button - Button element
     * @param {boolean} isHover - Whether hovering
     */
    animateButtonHover(button, isHover) {
        if (isHover) {
            button.style.transform = 'translateY(-3px) scale(1.05)';
            button.style.boxShadow = '0 10px 25px rgba(0, 229, 255, 0.4)';
            
            // Add glow effect
            button.style.filter = 'brightness(1.1)';
        } else {
            button.style.transform = 'translateY(0) scale(1)';
            button.style.boxShadow = '';
            button.style.filter = 'brightness(1)';
        }
    }

    /**
     * Animate button click effect
     * @param {Element} button - Button element
     */
    animateButtonClick(button) {
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = '';
        }, 150);
    }

    /**
     * Setup navigation hover effects
     */
    setupNavigationEffects() {
        const navLinks = document.querySelectorAll('.nav-link, .sidebar-link');
        
        navLinks.forEach(link => {
            link.addEventListener('mouseenter', () => {
                this.animateNavHover(link, true);
            });
            
            link.addEventListener('mouseleave', () => {
                this.animateNavHover(link, false);
            });
        });
    }

    /**
     * Animate navigation hover effects
     * @param {Element} link - Navigation link
     * @param {boolean} isHover - Whether hovering
     */
    animateNavHover(link, isHover) {
        const icon = link.querySelector('.nav-icon, .sidebar-icon');
        
        if (isHover) {
            link.style.transform = 'translateX(5px)';
            
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(10deg)';
                icon.style.filter = 'drop-shadow(0 0 10px rgba(0, 229, 255, 0.6))';
            }
        } else {
            link.style.transform = 'translateX(0)';
            
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
                icon.style.filter = '';
            }
        }
    }

    /**
     * Setup form input effects
     */
    setupFormEffects() {
        const inputs = document.querySelectorAll('.form-input, .form-textarea, .newsletter-input');
        
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                this.animateInputFocus(input, true);
            });
            
            input.addEventListener('blur', () => {
                this.animateInputFocus(input, false);
            });
        });
    }

    /**
     * Animate input focus effects
     * @param {Element} input - Input element
     * @param {boolean} isFocus - Whether focused
     */
    animateInputFocus(input, isFocus) {
        if (isFocus) {
            input.style.transform = 'translateY(-2px)';
            input.style.boxShadow = '0 5px 15px rgba(0, 229, 255, 0.3)';
        } else {
            input.style.transform = 'translateY(0)';
            input.style.boxShadow = '';
        }
    }

    /**
     * Setup parallax scrolling effects
     */
    setupParallaxEffects() {
        this.parallaxElements = document.querySelectorAll('.hero-section, .header');
        console.log('🌊 Parallax effects initialized');
    }

    /**
     * Setup loading animations
     */
    setupLoadingAnimations() {
        this.createLoadingSpinner();
        this.setupPageTransitions();
        console.log('⏳ Loading animations initialized');
    }

    /**
     * Create loading spinner component
     */
    createLoadingSpinner() {
        const spinner = document.createElement('div');
        spinner.id = 'loading-spinner';
        spinner.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 60px;
            height: 60px;
            border: 3px solid rgba(0, 229, 255, 0.3);
            border-top: 3px solid #00E5FF;
            border-radius: 50%;
            animation: spin 1s linear infinite;
            z-index: 10000;
            display: none;
        `;
        
        document.body.appendChild(spinner);
        
        // Add spin animation
        if (!document.querySelector('#spinner-animation')) {
            const style = document.createElement('style');
            style.id = 'spinner-animation';
            style.textContent = `
                @keyframes spin {
                    0% { transform: translate(-50%, -50%) rotate(0deg); }
                    100% { transform: translate(-50%, -50%) rotate(360deg); }
                }
            `;
            document.head.appendChild(style);
        }
    }

    /**
     * Show loading spinner
     */
    showLoading() {
        const spinner = document.getElementById('loading-spinner');
        if (spinner) {
            spinner.style.display = 'block';
        }
    }

    /**
     * Hide loading spinner
     */
    hideLoading() {
        const spinner = document.getElementById('loading-spinner');
        if (spinner) {
            spinner.style.display = 'none';
        }
    }

    /**
     * Setup smooth page transitions
     */
    setupPageTransitions() {
        const pages = document.querySelectorAll('.page');
        pages.forEach(page => {
            page.style.transition = 'all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        });
    }

    /**
     * Bind scroll events for animations
     */
    bindScrollEvents() {
        let ticking = false;
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    this.handleScroll();
                    ticking = false;
                });
                ticking = true;
            }
        });
        
        // Initial check
        this.handleScroll();
    }

    /**
     * Handle scroll events and trigger animations
     */
    handleScroll() {
        this.scrollPosition = window.pageYOffset;
        
        // Check scroll animations
        this.checkScrollAnimations();
        
        // Update parallax effects
        this.updateParallaxEffects();
        
        // Update navigation state based on scroll
        this.updateNavigationOnScroll();
    }

    /**
     * Check and trigger scroll animations
     */
    checkScrollAnimations() {
        const windowHeight = window.innerHeight;
        
        this.animatedElements.forEach(item => {
            if (item.triggered) return;
            
            const rect = item.element.getBoundingClientRect();
            const triggerPoint = windowHeight * 0.8;
            
            if (rect.top < triggerPoint) {
                setTimeout(() => {
                    this.triggerAnimation(item);
                }, item.delay);
                
                item.triggered = true;
            }
        });
    }

    /**
     * Trigger animation for an element
     * @param {Object} item - Animation item object
     */
    triggerAnimation(item) {
        const element = item.element;
        
        element.style.opacity = '1';
        element.style.transform = 'translateY(0) translateX(0) scale(1) rotateY(0)';
        
        // Add completion class
        element.classList.add('aos-animate');
        
        // Trigger custom event
        element.dispatchEvent(new CustomEvent('aos:in', {
            detail: { animation: item.animation }
        }));
    }

    /**
     * Update parallax effects based on scroll
     */
    updateParallaxEffects() {
        this.parallaxElements.forEach(element => {
            const speed = element.dataset.parallaxSpeed || 0.5;
            const yPos = -(this.scrollPosition * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }

    /**
     * Update navigation appearance on scroll
     */
    updateNavigationOnScroll() {
        const nav = document.querySelector('.top-nav');
        if (!nav) return;
        
        if (this.scrollPosition > 100) {
            nav.style.background = 'rgba(30, 30, 30, 0.95)';
            nav.style.backdropFilter = 'blur(10px)';
            nav.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
        } else {
            nav.style.background = '';
            nav.style.backdropFilter = '';
            nav.style.boxShadow = '';
        }
    }

    /**
     * Create particle system for background effects
     */
    createParticleSystem() {
        const particleContainer = document.createElement('div');
        particleContainer.id = 'particle-system';
        particleContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: -1;
            overflow: hidden;
        `;
        
        document.body.appendChild(particleContainer);
        
        // Create particles
        for (let i = 0; i < 20; i++) {
            this.createParticle(particleContainer);
        }
        
        console.log('✨ Particle system created');
    }

    /**
     * Create individual particle
     * @param {Element} container - Particle container
     */
    createParticle(container) {
        const particle = document.createElement('div');
        particle.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: rgba(0, 229, 255, 0.6);
            border-radius: 50%;
            animation: floatParticle ${15 + Math.random() * 10}s linear infinite;
        `;
        
        // Random starting position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 10 + 's';
        
        container.appendChild(particle);
        
        // Add particle animation if not present
        if (!document.querySelector('#particle-animation')) {
            const style = document.createElement('style');
            style.id = 'particle-animation';
            style.textContent = `
                @keyframes floatParticle {
                    0% {
                        transform: translateY(100vh) rotate(0deg);
                        opacity: 0;
                    }
                    10% {
                        opacity: 1;
                    }
                    90% {
                        opacity: 1;
                    }
                    100% {
                        transform: translateY(-100px) rotate(360deg);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    /**
     * Show book reader modal
     * @param {Element} bookCard - Book card element
     */
    showBookReader(bookCard) {
        const bookTitle = bookCard.querySelector('.book-title').textContent;
        const bookAuthor = bookCard.querySelector('.book-author').textContent;
        
        this.showNotification(`Opening "${bookTitle}" by ${bookAuthor}`, 'success');
        
        // Future: Implement actual book reader
        console.log(`📖 Opening book reader for: ${bookTitle}`);
    }

    /**
     * Show download complete notification
     * @param {Element} bookCard - Book card element
     */
    showDownloadComplete(bookCard) {
        const bookTitle = bookCard.querySelector('.book-title').textContent;
        
        this.showNotification(`"${bookTitle}" downloaded successfully!`, 'success');
        console.log(`💾 Download completed: ${bookTitle}`);
    }

    /**
     * Show notification with animation
     * @param {string} message - Notification message
     * @param {string} type - Notification type
     */
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification-${type}`;
        notification.textContent = message;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#00E676' : type === 'error' ? '#FF6B35' : '#00E5FF'};
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            z-index: 10000;
            opacity: 0;
            transform: translateX(100%) scale(0.8);
            transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            max-width: 300px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            font-weight: 500;
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(0) scale(1)';
        }, 100);
        
        // Animate out and remove
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%) scale(0.8)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }

    /**
     * Animate page entrance
     * @param {Element} page - Page element
     */
    animatePageEntrance(page) {
        page.style.opacity = '0';
        page.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            page.style.opacity = '1';
            page.style.transform = 'translateY(0)';
        }, 100);
    }

    /**
     * Reset all animations (useful for page changes)
     */
    resetAnimations() {
        this.animatedElements.forEach(item => {
            item.triggered = false;
            this.setInitialAnimationState(item.element);
            item.element.classList.remove('aos-animate');
        });
        
        // Re-check animations
        setTimeout(() => {
            this.checkScrollAnimations();
        }, 100);
    }

    /**
     * Cleanup animations
     */
    destroy() {
        // Remove event listeners and clean up
        const particleSystem = document.getElementById('particle-system');
        if (particleSystem) {
            particleSystem.remove();
        }
        
        console.log('🧹 Animation system cleaned up');
    }
}

// Initialize animation controller when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.animationController = new AnimationController();
});

// Re-initialize animations when page changes
document.addEventListener('pageChanged', () => {
    if (window.animationController) {
        window.animationController.resetAnimations();
    }
});

// Export for external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AnimationController;
}