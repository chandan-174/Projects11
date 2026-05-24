// ==================== COUNTDOWN TIMER ====================
function initCountdown() {
    // Set launch date to 45 days from now
    const launchDate = new Date();
    launchDate.setDate(launchDate.getDate() + 45);
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = launchDate - now;
        
        if (distance < 0) {
            // Countdown finished
            document.getElementById('days').textContent = '0';
            document.getElementById('hours').textContent = '0';
            document.getElementById('minutes').textContent = '0';
            document.getElementById('seconds').textContent = '0';
            return;
        }
        
        // Calculate time units
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Update DOM with padded values
        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }
    
    // Initial update
    updateCountdown();
    
    // Update every second
    setInterval(updateCountdown, 1000);
}

// ==================== EMAIL SIGNUP FORMS ====================
function initForms() {
    const signupForm = document.getElementById('signupForm');
    const ctaForm = document.getElementById('ctaForm');
    
    // Hero form
    if (signupForm) {
        signupForm.addEventListener('submit', handleFormSubmit);
    }
    
    // CTA form
    if (ctaForm) {
        ctaForm.addEventListener('submit', handleFormSubmit);
    }
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const form = e.target;
    const input = form.querySelector('input[type="email"]');
    const email = input.value;
    
    if (!email) return;
    
    // Simulate API call
    console.log('Signup submitted:', email);
    
    // Show success message (only in hero form)
    const successMessage = form.querySelector('.success-message');
    if (successMessage) {
        successMessage.classList.add('show');
        
        // Hide after 4 seconds
        setTimeout(() => {
            successMessage.classList.remove('show');
        }, 4000);
    }
    
    // Reset form
    form.reset();
    input.focus();
    
    // Add a subtle animation
    addFormFeedback(form);
}

function addFormFeedback(form) {
    form.style.animation = 'none';
    setTimeout(() => {
        form.style.animation = 'fadeInUp 0.3s ease-out';
    }, 10);
}

// ==================== INTERSECTION OBSERVER FOR ANIMATIONS ====================
function initIntersectionObserver() {
    const options = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = entry.target.dataset.animation || 'fadeInUp 0.8s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, options);
    
    // Observe feature cards and screenshot cards
    document.querySelectorAll('.feature-card, .screenshot-card').forEach(el => {
        observer.observe(el);
    });
}

// ==================== SMOOTH SCROLL BEHAVIOR ====================
function initSmoothScroll() {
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
}

// ==================== INPUT FOCUS EFFECTS ====================
function initInputEffects() {
    const inputs = document.querySelectorAll('input[type="email"]');
    
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    });
}

// ==================== BUTTON RIPPLE EFFECT ====================
function initButtonEffects() {
    const buttons = document.querySelectorAll('.btn-primary');
    
    buttons.forEach(button => {
        button.addEventListener('mousedown', function(e) {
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
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// ==================== PARALLAX SCROLL EFFECT ====================
function initParallax() {
    const cards = document.querySelectorAll('.glass-card');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        cards.forEach((card, index) => {
            const speed = (index + 1) * 0.5;
            card.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// ==================== FORM VALIDATION ====================
function initFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        const input = form.querySelector('input[type="email"]');
        
        if (input) {
            input.addEventListener('invalid', (e) => {
                e.preventDefault();
                input.style.borderColor = 'rgba(239, 68, 68, 0.5)';
                input.style.boxShadow = '0 0 20px rgba(239, 68, 68, 0.2)';
            });
            
            input.addEventListener('input', () => {
                input.style.borderColor = 'rgba(255, 255, 255, 0.15)';
                input.style.boxShadow = 'none';
            });
        }
    });
}

// ==================== ELEMENT VISIBILITY CHECK ====================
function initVisibilityAnimations() {
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add staggered delay
                const delay = index * 0.1;
                entry.target.style.animationDelay = `${delay}s`;
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all elements with animation classes
    document.querySelectorAll('[class*="animation"]').forEach(el => {
        observer.observe(el);
    });
}

// ==================== NAVBAR SCROLL EFFECT ====================
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset;
        
        if (scrollTop > 100) {
            navbar.style.background = 'rgba(15, 23, 42, 0.95)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(15, 23, 42, 0.8)';
            navbar.style.boxShadow = 'none';
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
}

// ==================== SCREENSHOT CARD INTERACTION ====================
function initScreenshotCards() {
    const screenshotCards = document.querySelectorAll('.screenshot-card');
    
    screenshotCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const placeholder = this.querySelector('.screenshot-placeholder');
            if (placeholder) {
                placeholder.style.transform = 'scale(1.05)';
                placeholder.style.background = 'rgba(255, 255, 255, 0.12)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const placeholder = this.querySelector('.screenshot-placeholder');
            if (placeholder) {
                placeholder.style.transform = 'scale(1)';
                placeholder.style.background = 'var(--card-bg)';
            }
        });
    });
}

// ==================== ACCESSIBILITY ENHANCEMENTS ====================
function initAccessibility() {
    // Focus visible for keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-nav');
        }
    });
    
    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-nav');
    });
}

// ==================== INITIALIZE ALL ====================
document.addEventListener('DOMContentLoaded', () => {
    initCountdown();
    initForms();
    initSmoothScroll();
    initInputEffects();
    initButtonEffects();
    initParallax();
    initFormValidation();
    initVisibilityAnimations();
    initNavbarScroll();
    initScreenshotCards();
    initAccessibility();
    initIntersectionObserver();
    
    // Log initialization
    console.log('TaskFlow landing page initialized successfully');
});

// ==================== UTILITY FUNCTIONS ====================

// Debounce function for scroll events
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

// Add CSS class animation style if not already present
if (!document.querySelector('style[data-animations]')) {
    const style = document.createElement('style');
    style.setAttribute('data-animations', 'true');
    style.textContent = `
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.5);
            transform: scale(0);
            animation: ripple-animation 0.6s ease-out;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .keyboard-nav *:focus {
            outline: 2px solid #6366f1;
            outline-offset: 2px;
        }
    `;
    document.head.appendChild(style);
}
