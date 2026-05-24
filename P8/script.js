// Modal Management
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

// Get all modal close buttons
const closeButtons = document.querySelectorAll('.modal-close');

// Open/Close Login Modal
loginBtn.addEventListener('click', () => {
    loginModal.classList.add('active');
});

// Open/Close Signup Modal
signupBtn.addEventListener('click', () => {
    signupModal.classList.add('active');
});

// CTA buttons
document.getElementById('cta-signup').addEventListener('click', () => {
    signupModal.classList.add('active');
});

document.getElementById('final-cta').addEventListener('click', () => {
    signupModal.classList.add('active');
});

// Close modal when clicking close button
closeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.target.closest('.modal').classList.remove('active');
    });
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});

// Switch between login and signup
document.getElementById('switchToSignup').addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.classList.remove('active');
    signupModal.classList.add('active');
});

document.getElementById('switchToLogin').addEventListener('click', (e) => {
    e.preventDefault();
    signupModal.classList.remove('active');
    loginModal.classList.add('active');
});

// Form Handling
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    console.log('Login with:', email);
    alert(`Welcome back! (Demo: Logged in as ${email})`);
    loginModal.classList.remove('active');
    loginForm.reset();
});

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('signupName').value;
    console.log('Signup with:', name);
    alert(`Welcome ${name}! (Demo: Account created)`);
    signupModal.classList.remove('active');
    signupForm.reset();
});

// Goal Tracker Interactivity
const goalItems = document.querySelectorAll('.goal-item');
const goalDetails = document.getElementById('goalDetails');

const goalData = {
    1: {
        title: 'Complete Machine Learning Course',
        category: 'Education',
        deadline: 'May 30, 2026',
        priority: 'High',
        description: 'Complete the comprehensive Machine Learning specialization from Coursera, covering supervised and unsupervised learning techniques.',
        milestones: [
            { text: 'Foundation concepts', status: 'Completed' },
            { text: 'Supervised learning', status: 'Completed' },
            { text: 'Unsupervised learning', status: 'In Progress' },
            { text: 'Deep learning basics', status: 'Pending' },
            { text: 'Final project', status: 'Pending' }
        ]
    },
    2: {
        title: 'Improve GPA to 3.8',
        category: 'Academic',
        deadline: 'December 31, 2026',
        priority: 'High',
        description: 'Improve cumulative GPA from 3.6 to 3.8 by excelling in remaining courses and improving study strategies.',
        milestones: [
            { text: 'Analyze weak subjects', status: 'Completed' },
            { text: 'Create study plan', status: 'Completed' },
            { text: 'Improve Math score', status: 'In Progress' },
            { text: 'Improve Science score', status: 'In Progress' },
            { text: 'Final semester push', status: 'Pending' }
        ]
    },
    3: {
        title: 'Read 12 Books This Year',
        category: 'Personal Growth',
        deadline: 'December 31, 2026',
        priority: 'Medium',
        description: 'Read one book per month covering various genres - fiction, non-fiction, self-help, and biography.',
        milestones: [
            { text: 'Month 1-3 books', status: 'Completed' },
            { text: 'Month 4-6 books', status: 'In Progress' },
            { text: 'Month 7-9 books', status: 'Pending' },
            { text: 'Month 10-12 books', status: 'Pending' }
        ]
    },
    4: {
        title: 'Exercise 4x Per Week',
        category: 'Health & Fitness',
        deadline: 'December 31, 2026',
        priority: 'High',
        description: 'Maintain consistent fitness routine with 4 workouts per week including cardio, strength, and flexibility training.',
        milestones: [
            { text: 'Week 1-4 streak', status: 'Completed' },
            { text: 'Week 5-8 streak', status: 'Completed' },
            { text: 'Maintain 30 day streak', status: 'In Progress' },
            { text: 'Push to 60 day streak', status: 'Pending' },
            { text: 'Annual consistency challenge', status: 'Pending' }
        ]
    }
};

goalItems.forEach(item => {
    item.addEventListener('click', () => {
        // Remove active class from all items
        goalItems.forEach(i => i.classList.remove('active'));
        // Add active class to clicked item
        item.classList.add('active');

        const goalId = item.dataset.goal;
        const data = goalData[goalId];

        // Update goal details
        const priorityClass = data.priority === 'High' ? 'priority-high' : 'priority-medium';
        goalDetails.innerHTML = `
            <div class="detail-section">
                <h4>${data.title}</h4>
                <div class="detail-meta">
                    <span class="label">Category:</span>
                    <span class="value">${data.category}</span>
                </div>
                <div class="detail-meta">
                    <span class="label">Deadline:</span>
                    <span class="value">${data.deadline}</span>
                </div>
                <div class="detail-meta">
                    <span class="label">Priority:</span>
                    <span class="${priorityClass}">${data.priority}</span>
                </div>
                <div class="detail-description">
                    <strong>Description:</strong>
                    <p>${data.description}</p>
                </div>
                <div class="detail-milestones">
                    <strong>Milestones:</strong>
                    <ul>
                        ${data.milestones.map(m => {
                            const icon = m.status === 'Completed' ? '✓' : m.status === 'In Progress' ? '◐' : '○';
                            const className = m.status === 'Completed' ? 'check' : 'pending';
                            return `<li><span class="${className}">${icon}</span> ${m.text} (${m.status})</li>`;
                        }).join('')}
                    </ul>
                </div>
            </div>
        `;
    });
});

// Trigger first goal by default
goalItems[0].click();

// Chart.js Initialization
window.addEventListener('DOMContentLoaded', () => {
    // Progress Chart
    const progressCtx = document.getElementById('progressChart')?.getContext('2d');
    if (progressCtx) {
        new Chart(progressCtx, {
            type: 'doughnut',
            data: {
                labels: ['On Track', 'At Risk', 'Completed'],
                datasets: [{
                    data: [65, 20, 15],
                    backgroundColor: ['#10b981', '#f59e0b', '#6366f1'],
                    borderColor: ['#10b981', '#f59e0b', '#6366f1'],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            font: { size: 12 }
                        }
                    }
                }
            }
        });
    }

    // Weekly Activity Chart
    const activityCtx = document.getElementById('activityChart')?.getContext('2d');
    if (activityCtx) {
        new Chart(activityCtx, {
            type: 'bar',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Tasks Completed',
                    data: [12, 19, 8, 15, 13, 10, 6],
                    backgroundColor: '#6366f1',
                    borderRadius: 8,
                    borderColor: '#6366f1',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                indexAxis: undefined,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 20,
                        ticks: {
                            stepSize: 5
                        }
                    }
                }
            }
        });
    }

    // Category Chart
    const categoryCtx = document.getElementById('categoryChart')?.getContext('2d');
    if (categoryCtx) {
        new Chart(categoryCtx, {
            type: 'pie',
            data: {
                labels: ['Education', 'Health', 'Personal', 'Social', 'Work'],
                datasets: [{
                    data: [28, 22, 20, 18, 12],
                    backgroundColor: ['#6366f1', '#10b981', '#0ea5e9', '#f59e0b', '#ef4444'],
                    borderColor: ['#6366f1', '#10b981', '#0ea5e9', '#f59e0b', '#ef4444'],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            font: { size: 12 }
                        }
                    }
                }
            }
        });
    }

    // Trend Chart
    const trendCtx = document.getElementById('trendChart')?.getContext('2d');
    if (trendCtx) {
        new Chart(trendCtx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6', 'Week 7', 'Week 8'],
                datasets: [{
                    label: 'Performance Score',
                    data: [65, 68, 72, 70, 78, 82, 85, 88],
                    borderColor: '#6366f1',
                    backgroundColor: 'rgba(99, 102, 241, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#6366f1',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 5,
                    pointHoverRadius: 7
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: true,
                        labels: {
                            padding: 15,
                            font: { size: 12 }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            stepSize: 20
                        }
                    }
                }
            }
        });
    }
});

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#switchToSignup' && href !== '#switchToLogin') {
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

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe feature cards for animation
document.querySelectorAll('.feature-card, .pricing-card, .insight-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Add active state to navbar links based on scroll position
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Add keyboard support for modals
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        loginModal.classList.remove('active');
        signupModal.classList.remove('active');
    }
});

// Demo interactions feedback
console.log('%c🎓 Welcome to Student Life OS!', 'font-size: 20px; color: #6366f1; font-weight: bold;');
console.log('This is a demo landing page showcasing the platform features.');
console.log('Try clicking on goals to see details, or sign up to get started!');
