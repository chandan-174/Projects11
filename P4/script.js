// Restaurant Data
const restaurants = [
    {
        id: 1,
        name: "Pizza Paradise",
        emoji: "🍕",
        cuisine: "Italian",
        category: "italian",
        rating: 4.8,
        reviews: 1200,
        deliveryTime: "20-30 min",
        deliveryFee: "Free"
    },
    {
        id: 2,
        name: "Burger Bliss",
        emoji: "🍔",
        cuisine: "American",
        category: "fast-food",
        rating: 4.6,
        reviews: 950,
        deliveryTime: "15-25 min",
        deliveryFee: "$2"
    },
    {
        id: 3,
        name: "Sushi Supreme",
        emoji: "🍣",
        cuisine: "Japanese",
        category: "asian",
        rating: 4.9,
        reviews: 1450,
        deliveryTime: "25-35 min",
        deliveryFee: "$3"
    },
    {
        id: 4,
        name: "Curry Corner",
        emoji: "🍛",
        cuisine: "Indian",
        category: "indian",
        rating: 4.7,
        reviews: 1100,
        deliveryTime: "30-40 min",
        deliveryFee: "Free"
    },
    {
        id: 5,
        name: "Pasta Perfetto",
        emoji: "🍝",
        cuisine: "Italian",
        category: "italian",
        rating: 4.8,
        reviews: 890,
        deliveryTime: "25-35 min",
        deliveryFee: "$2"
    },
    {
        id: 6,
        name: "Dragon Wok",
        emoji: "🥡",
        cuisine: "Chinese",
        category: "asian",
        rating: 4.5,
        reviews: 780,
        deliveryTime: "20-30 min",
        deliveryFee: "$1.50"
    },
    {
        id: 7,
        name: "Taco Fiesta",
        emoji: "🌮",
        cuisine: "Mexican",
        category: "fast-food",
        rating: 4.6,
        reviews: 650,
        deliveryTime: "15-25 min",
        deliveryFee: "Free"
    },
    {
        id: 8,
        name: "Biryani House",
        emoji: "🍲",
        cuisine: "Indian",
        category: "indian",
        rating: 4.7,
        reviews: 920,
        deliveryTime: "35-45 min",
        deliveryFee: "$2.50"
    }
];

// Menu Items Data
const menuItems = [
    {
        name: "Margherita Pizza",
        restaurant: "Pizza Paradise",
        emoji: "🍕",
        price: "$12.99",
        rating: 4.9,
        reviews: 234,
        description: "Classic pizza with fresh basil"
    },
    {
        name: "Crispy Burger",
        restaurant: "Burger Bliss",
        emoji: "🍔",
        price: "$8.99",
        rating: 4.7,
        reviews: 156,
        description: "Juicy beef patty with cheese"
    },
    {
        name: "Spicy Ramen",
        restaurant: "Dragon Wok",
        emoji: "🍜",
        price: "$10.99",
        rating: 4.8,
        reviews: 189,
        description: "Hot and delicious noodle soup"
    },
    {
        name: "Fresh Sushi Set",
        restaurant: "Sushi Supreme",
        emoji: "🍣",
        price: "$15.99",
        rating: 4.9,
        reviews: 267,
        description: "Assorted fresh sushi rolls"
    },
    {
        name: "Chicken Tandoori",
        restaurant: "Curry Corner",
        emoji: "🍗",
        price: "$11.99",
        rating: 4.8,
        reviews: 198,
        description: "Grilled chicken with spices"
    },
    {
        name: "Chocolate Cake",
        restaurant: "Pasta Perfetto",
        emoji: "🍰",
        price: "$5.99",
        rating: 4.9,
        reviews: 312,
        description: "Rich and creamy chocolate dessert"
    },
    {
        name: "Taco Combo",
        restaurant: "Taco Fiesta",
        emoji: "🌮",
        price: "$9.99",
        rating: 4.6,
        reviews: 145,
        description: "Three delicious tacos"
    },
    {
        name: "Biryani Rice",
        restaurant: "Biryani House",
        emoji: "🍚",
        price: "$13.99",
        rating: 4.7,
        reviews: 201,
        description: "Fragrant rice with meat"
    }
];

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    populateRestaurants();
    populateMenuItems();
    setupEventListeners();
});

// Populate Restaurants Grid
function populateRestaurants(filter = 'all') {
    const grid = document.getElementById('restaurantsGrid');
    grid.innerHTML = '';

    const filtered = filter === 'all' 
        ? restaurants 
        : restaurants.filter(r => r.category === filter);

    filtered.forEach((restaurant, index) => {
        const card = createRestaurantCard(restaurant, index);
        grid.appendChild(card);
    });
}

// Create Restaurant Card
function createRestaurantCard(restaurant, index) {
    const card = document.createElement('div');
    card.className = 'restaurant-card';
    card.style.animationDelay = `${index * 0.1}s`;
    card.innerHTML = `
        <div class="restaurant-image">${restaurant.emoji}</div>
        <div class="restaurant-info">
            <h3 class="restaurant-name">${restaurant.name}</h3>
            <div class="restaurant-details">
                <span class="rating">⭐ ${restaurant.rating} (${restaurant.reviews})</span>
            </div>
            <div class="restaurant-details">
                <span class="delivery-time">🛵 ${restaurant.deliveryTime}</span>
                <span>${restaurant.deliveryFee} delivery</span>
            </div>
            <p class="restaurant-cuisine">${restaurant.cuisine}</p>
            <button class="btn-order">Order Now</button>
        </div>
    `;

    card.addEventListener('click', () => {
        handleRestaurantClick(restaurant.name);
    });

    return card;
}

// Populate Menu Items Grid
function populateMenuItems() {
    const grid = document.getElementById('menuGrid');
    grid.innerHTML = '';

    menuItems.forEach((item, index) => {
        const card = createMenuCard(item, index);
        grid.appendChild(card);
    });
}

// Create Menu Card
function createMenuCard(item, index) {
    const card = document.createElement('div');
    card.className = 'menu-item';
    card.style.animationDelay = `${index * 0.1}s`;
    card.innerHTML = `
        <div class="menu-image">
            ${item.emoji}
            <span class="price-badge">${item.price}</span>
        </div>
        <div class="menu-content">
            <h3 class="menu-name">${item.name}</h3>
            <p class="menu-restaurant">${item.restaurant}</p>
            <p class="menu-description">${item.description}</p>
            <div class="menu-footer">
                <span class="menu-rating">⭐ ${item.rating}</span>
                <button class="btn-add" title="Add to Cart">+</button>
            </div>
        </div>
    `;

    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-15px)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });

    const addBtn = card.querySelector('.btn-add');
    addBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        handleAddToCart(item.name);
    });

    return card;
}

// Setup Event Listeners
function setupEventListeners() {
    // Filter buttons
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            populateRestaurants(filter);
        });
    });

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.querySelector('.btn-search');

    searchBtn.addEventListener('click', handleSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });

    // Offer buttons
    const offerButtons = document.querySelectorAll('.btn-offer');
    offerButtons.forEach(btn => {
        btn.addEventListener('click', handleOfferClick);
    });

    // Sign in button
    const signInBtn = document.querySelector('.btn-signin');
    signInBtn.addEventListener('click', () => {
        showNotification('Sign In feature coming soon!');
    });
}

// Handle Search
function handleSearch() {
    const searchValue = document.getElementById('searchInput').value.trim();
    if (searchValue) {
        showNotification(`Searching for "${searchValue}"...`);
        console.log('Search for:', searchValue);
    } else {
        showNotification('Please enter a search term');
    }
}

// Handle Restaurant Click
function handleRestaurantClick(name) {
    showNotification(`Opening ${name}...`);
    console.log('Restaurant selected:', name);
}

// Handle Add to Cart
function handleAddToCart(itemName) {
    showNotification(`✓ ${itemName} added to cart!`, 'success');
    console.log('Added to cart:', itemName);
}

// Handle Offer Click
function handleOfferClick(e) {
    const offerCode = e.target.closest('.offer-card').querySelector('.offer-code').textContent;
    showNotification(`✓ Offer applied!`, 'success');
    console.log('Offer applied:', offerCode);
}

// Show Notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#2ECC71' : '#FF6B35'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
        z-index: 2000;
        animation: slideInRight 0.3s ease;
        font-weight: 500;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }

    .restaurant-card {
        animation: fadeInUp 0.6s ease forwards;
        opacity: 0;
    }

    .menu-item {
        animation: fadeInUp 0.6s ease forwards;
        opacity: 0;
    }

    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Intersection Observer for animations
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

// Observe stat items for animation
document.querySelectorAll('.stat-item').forEach(item => {
    observer.observe(item);
});

// Add scroll animations to reveal elements
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    
    // Parallax effect for hero
    const hero = document.querySelector('.hero-image');
    if (hero && scrollY < window.innerHeight) {
        hero.style.transform = `translateY(${scrollY * 0.5}px)`;
    }
});

console.log('FoodHub Landing Page initialized successfully!');
