// Typing Effect
const phrases = [
    "Boost Your Development Workflow",
    "Write Code Smarter",
    "Collaborate in Real-time",
    "Ship Faster, Debug Easier"
];

let currentPhraseIndex = 0;
let currentCharIndex = 0;
let isDeleting = false;
const typingSpeed = 50;
const deletingSpeed = 30;
const pauseTime = 2000;

const typingText = document.getElementById('typingText');

function typeEffect() {
    const currentPhrase = phrases[currentPhraseIndex];

    if (isDeleting) {
        currentCharIndex--;
    } else {
        currentCharIndex++;
    }

    typingText.textContent = currentPhrase.substring(0, currentCharIndex);

    let speed = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && currentCharIndex === currentPhrase.length) {
        speed = pauseTime;
        isDeleting = true;
    } else if (isDeleting && currentCharIndex === 0) {
        isDeleting = false;
        currentPhraseIndex = (currentPhraseIndex + 1) % phrases.length;
        speed = typingSpeed;
    }

    setTimeout(typeEffect, speed);
}

// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.querySelector('.theme-icon');
const htmlElement = document.documentElement;

const savedTheme = localStorage.getItem('theme') || 'light';
htmlElement.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

function updateThemeIcon(theme) {
    if (theme === 'dark') {
        themeIcon.textContent = '☀️';
    } else {
        themeIcon.textContent = '🌙';
    }
}

themeToggle.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    htmlElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);

    // Add rotation animation
    themeIcon.classList.add('rotate');
    setTimeout(() => themeIcon.classList.remove('rotate'), 500);
});

// Code Editor Content
const codeContent = {
    app: `function createApp() {
  const app = new DevFlow();
  
  app.initialize({
    theme: 'dark',
    features: ['collab', 'ai-assist']
  });
}`,
    config: `{
  "version": "1.0.0",
  "features": [
    "real-time-collab",
    "ai-suggestions",
    "performance-monitoring"
  ],
  "theme": "dark"
}`,
    styles: `.editor {
  background: #1e1e1e;
  color: #d4d4d4;
  font-family: 'Courier New';
  border-radius: 8px;
  padding: 1rem;
}`
};

// Code Editor Tab Switching
const tabs = document.querySelectorAll('.tab');
const codeDisplay = document.getElementById('codeContent');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const fileType = tab.getAttribute('data-file');
        const newCode = codeContent[fileType];

        // Fade out effect
        codeDisplay.style.opacity = '0.5';
        setTimeout(() => {
            codeDisplay.textContent = newCode;
            codeDisplay.style.opacity = '1';
        }, 100);
    });
});

codeDisplay.style.transition = 'opacity 0.3s ease';

// Copy Button
const copyBtn = document.getElementById('copyBtn');

copyBtn.addEventListener('click', () => {
    const activeTab = document.querySelector('.tab.active');
    const fileType = activeTab.getAttribute('data-file');
    const textToCopy = codeContent[fileType];

    navigator.clipboard.writeText(textToCopy).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✓ Copied!';

        setTimeout(() => {
            copyBtn.textContent = originalText;
        }, 2000);
    });
});

// Animated Stats Counter
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');

    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.animated) {
                entry.target.dataset.animated = 'true';

                const target = parseInt(entry.target.getAttribute('data-target'));
                const duration = 2000;
                const increment = target / (duration / 16);
                let current = 0;

                const counter = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        entry.target.textContent = target;
                        clearInterval(counter);
                    } else {
                        entry.target.textContent = Math.floor(current);
                    }
                }, 16);
            }
        });
    }, observerOptions);

    statNumbers.forEach(stat => observer.observe(stat));
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Intersection Observer for fade-in animations
function setupFadeInAnimations() {
    const elements = document.querySelectorAll('.feature-card, .demo-section');

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// CTA Button interactions
const ctaButtons = document.querySelectorAll('.cta-button');

ctaButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        button.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);

        // Show alert (replace with actual signup logic)
        setTimeout(() => {
            alert('Welcome to DevFlow! Starting your free trial...');
        }, 300);
    });
});

// Add ripple effect styles dynamically
const style = document.createElement('style');
style.textContent = `
    .cta-button {
        position: relative;
        overflow: hidden;
    }

    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
    }

    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Parallax effect for hero section
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const floatingBoxes = document.querySelectorAll('.floating-box');

    floatingBoxes.forEach((box, index) => {
        const offset = scrollY * (0.5 + index * 0.1);
        box.style.transform = `translateY(${offset}px)`;
    });
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    typeEffect();
    setupFadeInAnimations();
    animateStats();

    // Add subtle animations to feature cards on hover
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-8px)';
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0)';
        });
    });
});

// Performance optimization: Debounce scroll events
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

// Lazy load images if any
const lazyImages = document.querySelectorAll('img[loading="lazy"]');
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => imageObserver.observe(img));
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Alt + T for theme toggle
    if (e.altKey && e.key === 't') {
        e.preventDefault();
        themeToggle.click();
    }

    // Escape to close any modals (when implemented)
    if (e.key === 'Escape') {
        // Handle escape key actions
    }
});

console.log('DevFlow Landing Page Initialized');
