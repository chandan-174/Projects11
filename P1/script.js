// ProMind AI Landing Page - JavaScript
'use strict';

// ============ Canvas Background Animation ============
function initCanvasAnimation() {
    const canvas = document.getElementById('canvas-background');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 50;

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 0.5 - 0.25;
            this.speedY = Math.random() * 0.5 - 0.25;
            this.opacity = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }

        draw() {
            ctx.fillStyle = `rgba(167, 139, 250, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        requestAnimationFrame(animate);
    }

    animate();

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ============ Productivity Chart ============
function initProductivityChart() {
    const canvas = document.getElementById('productivityChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    const data = [65, 72, 68, 85, 80, 75, 90, 78];
    const padding = 40;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;
    const barWidth = chartWidth / data.length;
    const maxValue = 100;

    // Draw grid
    ctx.strokeStyle = 'rgba(100, 116, 139, 0.1)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = padding + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(canvas.width - padding, y);
        ctx.stroke();
    }

    // Draw bars with animation
    let animationProgress = 0;
    const animationDuration = 1000; // ms
    const startTime = Date.now();

    function drawBars() {
        const elapsed = Date.now() - startTime;
        animationProgress = Math.min(elapsed / animationDuration, 1);

        // Clear chart area
        ctx.fillStyle = 'white';
        ctx.fillRect(padding, padding, chartWidth, chartHeight);

        // Redraw grid
        ctx.strokeStyle = 'rgba(100, 116, 139, 0.1)';
        for (let i = 0; i <= 5; i++) {
            const y = padding + (chartHeight / 5) * i;
            ctx.beginPath();
            ctx.moveTo(padding, y);
            ctx.lineTo(canvas.width - padding, y);
            ctx.stroke();
        }

        // Draw animated bars
        data.forEach((value, index) => {
            const x = padding + index * barWidth + barWidth * 0.1;
            const barHeight = (value / maxValue) * chartHeight * animationProgress;
            const y = padding + chartHeight - barHeight;

            // Gradient
            const gradient = ctx.createLinearGradient(0, padding + chartHeight, 0, y);
            gradient.addColorStop(0, 'rgba(124, 58, 237, 0.5)');
            gradient.addColorStop(1, 'rgba(124, 58, 237, 1)');

            ctx.fillStyle = gradient;
            ctx.fillRect(x, y, barWidth * 0.8, barHeight);

            // Value label
            if (animationProgress === 1) {
                ctx.fillStyle = '#1e293b';
                ctx.font = 'bold 12px Arial';
                ctx.textAlign = 'center';
                ctx.fillText(value, x + barWidth * 0.4, y - 5);
            }
        });

        if (animationProgress < 1) {
            requestAnimationFrame(drawBars);
        }
    }

    drawBars();
}

// ============ Dashboard Tabs ============
function initDashboardTabs() {
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabPanes = document.querySelectorAll('.tab-pane');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const tabName = button.getAttribute('data-tab');

            // Remove active class from all buttons and panes
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanes.forEach(pane => pane.classList.remove('active'));

            // Add active class to clicked button and corresponding pane
            button.classList.add('active');
            document.getElementById(tabName).classList.add('active');

            // Initialize chart if overview tab
            if (tabName === 'overview') {
                setTimeout(initProductivityChart, 100);
            }
        });
    });
}

// ============ Real-time Dashboard Updates ============
function initRealtimeUpdates() {
    const updateMetrics = () => {
        // Task count animation
        const taskElement = document.getElementById('stat-tasks');
        if (taskElement) {
            const currentValue = parseInt(taskElement.textContent);
            const newValue = currentValue + Math.floor(Math.random() * 3);
            if (newValue <= 25) {
                animateNumberChange(taskElement, currentValue, newValue, 300);
            }
        }

        // Focus time update
        const focusElement = document.getElementById('stat-focus');
        if (focusElement) {
            const currentValue = parseFloat(focusElement.textContent);
            const increment = (Math.random() * 0.3).toFixed(1);
            const newValue = Math.min(currentValue + parseFloat(increment), 8);
            animateNumberChange(focusElement, currentValue, newValue, 300);
        }

        // AI Insights update
        const insightsElement = document.getElementById('stat-insights');
        if (insightsElement) {
            const currentValue = parseInt(insightsElement.textContent);
            const newValue = currentValue + (Math.random() > 0.7 ? 1 : 0);
            if (newValue !== currentValue) {
                animateNumberChange(insightsElement, currentValue, newValue, 300);
            }
        }
    };

    const animateNumberChange = (element, from, to, duration) => {
        const startTime = Date.now();
        const isDecimal = typeof to === 'number' && to % 1 !== 0;

        const timer = setInterval(() => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const current = from + (to - from) * progress;

            element.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);

            if (progress === 1) {
                clearInterval(timer);
            }
        }, 16);
    };

    // Update metrics every 5 seconds
    updateMetrics();
    setInterval(updateMetrics, 5000);
}

// ============ Task List Interactivity ============
function initTaskListInteraction() {
    const taskCheckboxes = document.querySelectorAll('.task-item input[type="checkbox"]');
    
    taskCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            const taskItem = this.closest('.task-item');
            if (this.checked) {
                taskItem.style.opacity = '0.6';
                taskItem.style.textDecoration = 'line-through';
            } else {
                taskItem.style.opacity = '1';
                taskItem.style.textDecoration = 'none';
            }
        });
    });
}

// ============ Suggestion Actions ============
function initSuggestionActions() {
    const suggestionButtons = document.querySelectorAll('.suggestion-action');
    
    suggestionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const suggestion = this.closest('.suggestion-item');
            const title = suggestion.querySelector('.suggestion-title').textContent;
            
            showNotification('Applied!', `"${title}" has been applied to your schedule.`, 'success');
            
            // Add visual feedback
            this.textContent = '✓ Applied';
            this.disabled = true;
            this.style.opacity = '0.6';
        });
    });
}

// ============ Button Actions ============
function initButtonActions() {
    const buttons = document.querySelectorAll('.btn-primary, .btn-secondary, .nav-cta');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.textContent.toLowerCase().includes('demo')) {
                e.preventDefault();
                showNotification('Demo Video', 'Opening demo video in a new window...', 'info');
                return;
            }
            
            if (this.textContent.toLowerCase().includes('trial') || 
                this.textContent.toLowerCase().includes('started')) {
                e.preventDefault();
                showNotification('Get Started', 'Redirecting to signup page...', 'info');
                return;
            }
        });
    });
}

// ============ Notification System ============
function showNotification(title, message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    
    let icon = 'ℹ️';
    if (type === 'success') icon = '✓';
    if (type === 'error') icon = '✕';
    if (type === 'warning') icon = '⚠';

    notification.innerHTML = `
        <div class="notification-content">
            <div class="notification-icon">${icon}</div>
            <div class="notification-text">
                <h4>${title}</h4>
                <p>${message}</p>
            </div>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 4000);
}

// ============ Smooth Scroll ============
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// ============ Scroll Animations ============
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.feature-card, .stat-card, .dashboard-card').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
}

// ============ Navbar Scroll Effect ============
function initNavbarEffect() {
    const navbar = document.querySelector('.navbar');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        if (scrollTop > 50) {
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
        }

        lastScrollTop = scrollTop;
    });
}

// ============ Add Animation Styles ============
function addAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 9999;
            animation: slideInRight 0.3s ease forwards;
            max-width: 400px;
            font-family: inherit;
        }

        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }

        .notification-content {
            display: flex;
            align-items: flex-start;
            gap: 1rem;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
            background: white;
        }

        .notification-success {
            --color: #10b981;
        }

        .notification-error {
            --color: #ef4444;
        }

        .notification-warning {
            --color: #f59e0b;
        }

        .notification-info {
            --color: #2563eb;
        }

        .notification-content {
            background: white;
            border-left: 4px solid var(--color, #2563eb);
        }

        .notification-icon {
            font-size: 1.5rem;
            flex-shrink: 0;
            color: var(--color, #2563eb);
            font-weight: bold;
        }

        .notification-text {
            flex: 1;
        }

        .notification-text h4 {
            margin: 0 0 0.25rem 0;
            font-size: 0.95rem;
            color: #1e293b;
        }

        .notification-text p {
            margin: 0;
            font-size: 0.85rem;
            color: #64748b;
        }

        .notification-close {
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            flex-shrink: 0;
            opacity: 0.6;
            transition: opacity 0.3s ease;
            color: var(--color, #2563eb);
        }

        .notification-close:hover {
            opacity: 1;
        }

        @media (max-width: 480px) {
            .notification {
                left: 10px;
                right: 10px;
                max-width: none;
            }
        }
    `;
    document.head.appendChild(style);
}

// ============ Initialize on Document Ready ============
document.addEventListener('DOMContentLoaded', function() {
// ============ Initialize on Document Ready ============
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    addAnimationStyles();
    initCanvasAnimation();
    initDashboardTabs();
    initRealtimeUpdates();
    initTaskListInteraction();
    initSuggestionActions();
    initButtonActions();
    initSmoothScroll();
    initScrollAnimations();
    initNavbarEffect();

    // Initialize chart for active tab
    setTimeout(initProductivityChart, 500);

    console.log('ProMind AI landing page loaded successfully! 🚀');
});
