// BMI Calculator Functionality
function calculateBMI() {
    const height = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);
    const age = parseInt(document.getElementById('age').value);
    const gender = document.getElementById('gender').value;

    // Input validation
    if (!height || !weight || !age || !gender) {
        alert('Please fill in all fields');
        return;
    }

    if (height <= 0 || weight <= 0 || age <= 0) {
        alert('Please enter valid positive numbers');
        return;
    }

    if (height > 300 || height < 50) {
        alert('Height must be between 50 and 300 cm');
        return;
    }

    if (weight > 500 || weight < 20) {
        alert('Weight must be between 20 and 500 kg');
        return;
    }

    if (age > 120 || age < 1) {
        alert('Age must be between 1 and 120 years');
        return;
    }

    // Convert height from cm to meters
    const heightInMeters = height / 100;

    // Calculate BMI
    const bmi = weight / (heightInMeters * heightInMeters);

    // Determine category
    let category = '';
    let categoryClass = '';
    let message = '';

    if (bmi < 18.5) {
        category = 'Underweight';
        categoryClass = 'underweight';
        message = 'Your BMI suggests you are underweight. Focus on balanced nutrition and consult a healthcare provider.';
    } else if (bmi >= 18.5 && bmi < 25) {
        category = 'Normal Weight';
        categoryClass = 'normal';
        message = 'Great! Your BMI is in the healthy range. Maintain your current lifestyle.';
    } else if (bmi >= 25 && bmi < 30) {
        category = 'Overweight';
        categoryClass = 'overweight';
        message = 'Your BMI indicates you are overweight. Consider increasing physical activity and improving diet.';
    } else {
        category = 'Obese';
        categoryClass = 'obese';
        message = 'Your BMI indicates obesity. Consult a healthcare provider for personalized guidance.';
    }

    // Display result
    document.getElementById('bmiPlaceholder').style.display = 'none';
    document.getElementById('bmiResult').style.display = 'block';
    document.getElementById('bmiValue').textContent = bmi.toFixed(1);
    document.getElementById('bmiCategory').textContent = category;
    document.getElementById('bmiCategory').className = 'bmi-category ' + categoryClass;
    document.getElementById('bmiMessage').textContent = message;

    // Generate AI recommendation
    generateAIRecommendation(bmi, age, gender);
}

// Generate AI-powered recommendations based on BMI
function generateAIRecommendation(bmi, age, gender) {
    let calories = 2000;
    let exerciseType = 'moderate';

    // Calculate caloric needs based on age, gender, and BMI
    if (gender === 'male') {
        calories = age < 30 ? 2500 : age < 60 ? 2300 : 2000;
    } else if (gender === 'female') {
        calories = age < 30 ? 2200 : age < 60 ? 2000 : 1800;
    }

    // Adjust for BMI
    if (bmi < 18.5) {
        calories += 300;
        exerciseType = 'light to moderate';
    } else if (bmi >= 25) {
        calories -= 300;
        exerciseType = 'vigorous';
    }

    console.log(`AI Recommendation: ${calories} calories, ${exerciseType} exercise for ${age} year old ${gender}`);
}

// Handle Enter key in input fields
document.addEventListener('DOMContentLoaded', function() {
    // Add Enter key support for BMI calculation
    const inputs = document.querySelectorAll('#height, #weight, #age, #gender');
    inputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calculateBMI();
            }
        });
    });

    // Initialize charts
    initializeCharts();

    // Add smooth scroll behavior to buttons
    const ctaButtons = document.querySelectorAll('.cta-buttons button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function() {
            console.log('CTA clicked');
        });
    });
});

// Initialize all charts
function initializeCharts() {
    // BMI Chart
    initBMIChart();
    
    // Activity Chart
    initActivityChart();
    
    // Metrics Chart
    initMetricsChart();
    
    // Sleep Chart
    initSleepChart();
}

// BMI Categories Chart
function initBMIChart() {
    const ctx = document.getElementById('bmiChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Underweight', 'Normal', 'Overweight', 'Obese'],
            datasets: [{
                label: 'BMI Categories (kg/m²)',
                data: [18.5, 6.5, 5, 100],
                backgroundColor: [
                    '#0369a1',
                    '#15803d',
                    '#b45309',
                    '#991b1b'
                ],
                borderRadius: 8,
                borderSkipped: false
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            indexAxis: 'y',
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    max: 40,
                    ticks: {
                        callback: function(value) {
                            return value + ' kg/m²';
                        }
                    }
                }
            }
        }
    });
}

// Weekly Activity Chart
function initActivityChart() {
    const ctx = document.getElementById('activityChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Calories Burned',
                data: [450, 520, 380, 620, 550, 680, 420],
                borderColor: '#2563eb',
                backgroundColor: 'rgba(37, 99, 235, 0.1)',
                borderWidth: 2,
                tension: 0.4,
                fill: true,
                pointRadius: 5,
                pointBackgroundColor: '#2563eb',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    labels: {
                        usePointStyle: true
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 800,
                    ticks: {
                        callback: function(value) {
                            return value + ' kcal';
                        }
                    }
                }
            }
        }
    });
}

// Health Metrics Distribution Chart
function initMetricsChart() {
    const ctx = document.getElementById('metricsChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Excellent', 'Good', 'Average', 'Needs Improvement'],
            datasets: [{
                data: [35, 30, 25, 10],
                backgroundColor: [
                    '#10b981',
                    '#3b82f6',
                    '#f59e0b',
                    '#ef4444'
                ],
                borderColor: '#ffffff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true,
                    position: 'bottom'
                }
            }
        }
    });
}

// Sleep Pattern Chart
function initSleepChart() {
    const ctx = document.getElementById('sleepChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Sleep Hours',
                data: [7.5, 7, 6.5, 7.5, 8, 8.5, 9],
                borderColor: '#2563eb',
                backgroundColor: 'rgba(37, 99, 235, 0.2)',
                borderWidth: 2,
                pointRadius: 5,
                pointBackgroundColor: '#2563eb',
                pointBorderColor: '#ffffff',
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: true
                }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 10,
                    ticks: {
                        callback: function(value) {
                            return value + 'h';
                        }
                    }
                }
            }
        }
    });
}

// Form validation helper
function validateBMIInput(height, weight, age) {
    const errors = [];

    if (!height || height <= 0) {
        errors.push('Height must be a positive number');
    }
    if (!weight || weight <= 0) {
        errors.push('Weight must be a positive number');
    }
    if (!age || age <= 0) {
        errors.push('Age must be a positive number');
    }

    return {
        isValid: errors.length === 0,
        errors: errors
    };
}

// Real-time input validation
document.addEventListener('DOMContentLoaded', function() {
    const heightInput = document.getElementById('height');
    const weightInput = document.getElementById('weight');
    const ageInput = document.getElementById('age');

    [heightInput, weightInput, ageInput].forEach(input => {
        if (input) {
            input.addEventListener('input', function() {
                // Remove non-numeric characters except decimal point
                this.value = this.value.replace(/[^0-9.]/g, '');
                
                // Ensure only one decimal point
                if ((this.value.match(/\./g) || []).length > 1) {
                    this.value = this.value.substring(0, this.value.lastIndexOf('.'));
                }
            });
        }
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for fade-in animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for animation
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Export functions for external use
window.calculateBMI = calculateBMI;
window.validateBMIInput = validateBMIInput;

// Analytics helper (for demo purposes)
function trackEvent(eventName, eventData) {
    console.log(`Event: ${eventName}`, eventData);
}

// Button click handlers
document.addEventListener('DOMContentLoaded', function() {
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const buttonText = this.textContent;
            if (buttonText.includes('Sign Up') || buttonText.includes('Get Started')) {
                trackEvent('cta_click', { action: 'signup', button: buttonText });
            }
        });
    });
});

// Performance monitoring
window.addEventListener('load', function() {
    const perfData = window.performance.timing;
    const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
    console.log('Page load time:', pageLoadTime + 'ms');
});

// Handle responsive behavior
window.addEventListener('resize', function() {
    console.log('Window resized to:', window.innerWidth + 'x' + window.innerHeight);
});

// Mobile menu toggle (if needed in future)
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
}

// Dark mode support (optional enhancement)
function initDarkModeToggle() {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    
    if (prefersDark.matches) {
        // Apply dark mode if user prefers it
        console.log('User prefers dark mode');
    }

    prefersDark.addEventListener('change', (e) => {
        if (e.matches) {
            console.log('Switched to dark mode');
        } else {
            console.log('Switched to light mode');
        }
    });
}

// Initialize dark mode support
document.addEventListener('DOMContentLoaded', initDarkModeToggle);

// Debounce function for input handling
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

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Scroll to top functionality
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Show scroll-to-top button when user scrolls down
window.addEventListener('scroll', throttle(function() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > 300) {
        // Could show a "scroll to top" button here
        console.log('User has scrolled past 300px');
    }
}, 1000));

// Utility function to format numbers
function formatNumber(num) {
    return num.toFixed(1);
}

// Utility function to format large numbers
function formatLargeNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num;
}

console.log('HealthVita Platform Initialized Successfully');
