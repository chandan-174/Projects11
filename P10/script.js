// Product Data
const products = [
    {
        id: 1,
        name: 'Premium Wireless Headphones',
        category: 'headphones',
        price: 199.99,
        originalPrice: 249.99,
        rating: 4.8,
        reviews: 234,
        emoji: '🎧',
        description: 'High-quality sound with noise cancellation',
        date: new Date('2024-01-15')
    },
    {
        id: 2,
        name: 'Bluetooth Speaker Pro',
        category: 'speakers',
        price: 149.99,
        originalPrice: 199.99,
        rating: 4.6,
        reviews: 187,
        emoji: '🔊',
        description: 'Portable speaker with 360° sound',
        date: new Date('2024-01-20')
    },
    {
        id: 3,
        name: 'USB-C Cable Bundle',
        category: 'cables',
        price: 29.99,
        originalPrice: 49.99,
        rating: 4.5,
        reviews: 512,
        emoji: '🔌',
        description: 'Pack of 3 premium USB-C cables',
        date: new Date('2024-01-10')
    },
    {
        id: 4,
        name: 'Studio Monitor Headphones',
        category: 'headphones',
        price: 289.99,
        originalPrice: 349.99,
        rating: 4.9,
        reviews: 156,
        emoji: '🎧',
        description: 'Professional-grade audio headphones',
        date: new Date('2024-02-01')
    },
    {
        id: 5,
        name: 'Portable Waterproof Speaker',
        category: 'speakers',
        price: 89.99,
        originalPrice: 129.99,
        rating: 4.4,
        reviews: 298,
        emoji: '🔊',
        description: 'Waterproof speaker perfect for outdoors',
        date: new Date('2024-01-25')
    },
    {
        id: 6,
        name: 'Lightning to USB Adapter',
        category: 'cables',
        price: 19.99,
        originalPrice: 29.99,
        rating: 4.3,
        reviews: 445,
        emoji: '🔌',
        description: 'Fast charging adapter for iOS devices',
        date: new Date('2024-02-05')
    },
    {
        id: 7,
        name: 'Noise-Cancelling Earbuds',
        category: 'headphones',
        price: 129.99,
        originalPrice: 179.99,
        rating: 4.7,
        reviews: 389,
        emoji: '🎧',
        description: 'Compact earbuds with active noise cancellation',
        date: new Date('2024-02-10')
    },
    {
        id: 8,
        name: 'Multi-Room WiFi Speaker System',
        category: 'speakers',
        price: 249.99,
        originalPrice: 329.99,
        rating: 4.6,
        reviews: 124,
        emoji: '🔊',
        description: 'Connect multiple speakers throughout your home',
        date: new Date('2024-02-03')
    },
    {
        id: 9,
        name: 'HDMI Cable (2 Pack)',
        category: 'cables',
        price: 34.99,
        originalPrice: 54.99,
        rating: 4.4,
        reviews: 267,
        emoji: '🔌',
        description: '4K Ultra HD HDMI 2.1 cables',
        date: new Date('2024-01-28')
    },
    {
        id: 10,
        name: 'Gaming Wireless Headset',
        category: 'headphones',
        price: 179.99,
        originalPrice: 229.99,
        rating: 4.5,
        reviews: 421,
        emoji: '🎧',
        description: 'Low-latency gaming headset with surround sound',
        date: new Date('2024-02-07')
    },
    {
        id: 11,
        name: 'Compact Travel Speaker',
        category: 'speakers',
        price: 59.99,
        originalPrice: 89.99,
        rating: 4.3,
        reviews: 203,
        emoji: '🔊',
        description: 'Lightweight speaker perfect for travel',
        date: new Date('2024-02-02')
    },
    {
        id: 12,
        name: 'USB 3.0 Extension Cable',
        category: 'cables',
        price: 24.99,
        originalPrice: 39.99,
        rating: 4.2,
        reviews: 178,
        emoji: '🔌',
        description: '15ft USB 3.0 extension cable',
        date: new Date('2024-01-30')
    }
];

// Cart Array
let cart = [];

// Get DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const cartToggle = document.getElementById('cartToggle');
const closeCart = document.getElementById('closeCart');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const resultsCount = document.getElementById('resultsCount');
const noProducts = document.getElementById('noProducts');
const sortBy = document.getElementById('sortBy');
const priceMin = document.getElementById('priceMin');
const priceMax = document.getElementById('priceMax');
const priceMinDisplay = document.getElementById('priceMinDisplay');
const priceMaxDisplay = document.getElementById('priceMaxDisplay');
const categoryFilters = document.querySelectorAll('.category-filter');
const ratingFilters = document.querySelectorAll('input[name="rating"]');
const resetFilters = document.getElementById('resetFilters');
const clearCartBtn = document.getElementById('clearCartBtn');
const checkoutBtn = document.getElementById('checkoutBtn');
const toast = document.getElementById('toast');

// Event Listeners
cartToggle.addEventListener('click', openCart);
closeCart.addEventListener('click', closeCartSidebar);
cartOverlay.addEventListener('click', closeCartSidebar);
sortBy.addEventListener('change', applyFiltersAndSort);
priceMin.addEventListener('input', updatePriceDisplay);
priceMax.addEventListener('input', updatePriceDisplay);
categoryFilters.forEach(filter => filter.addEventListener('change', applyFiltersAndSort));
ratingFilters.forEach(filter => filter.addEventListener('change', applyFiltersAndSort));
resetFilters.addEventListener('click', resetAllFilters);
clearCartBtn.addEventListener('click', clearCart);
checkoutBtn.addEventListener('click', checkout);

// Load cart from localStorage on page load
window.addEventListener('load', () => {
    loadCartFromStorage();
    applyFiltersAndSort();
});

// Initialize
function applyFiltersAndSort() {
    let filtered = filterProducts();
    let sorted = sortProducts(filtered);
    renderProducts(sorted);
    updateProductCount(sorted.length);
}

// Filter Products
function filterProducts() {
    // Get selected categories
    const selectedCategories = Array.from(categoryFilters)
        .filter(f => f.checked)
        .map(f => f.value);

    // Get price range
    const minPrice = parseFloat(priceMin.value);
    const maxPrice = parseFloat(priceMax.value);

    // Get selected rating
    const selectedRating = document.querySelector('input[name="rating"]:checked').value;

    // Filter products
    return products.filter(product => {
        // Category filter
        const categoryMatch = selectedCategories.includes('all') || selectedCategories.includes(product.category);
        
        // Price filter
        const priceMatch = product.price >= minPrice && product.price <= maxPrice;
        
        // Rating filter
        const ratingMatch = selectedRating === 'all' || product.rating >= parseFloat(selectedRating);

        return categoryMatch && priceMatch && ratingMatch;
    });
}

// Sort Products
function sortProducts(productsToSort) {
    const sortValue = sortBy.value;
    const sorted = [...productsToSort];

    switch (sortValue) {
        case 'price-low':
            sorted.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            sorted.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            sorted.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
            sorted.sort((a, b) => b.date - a.date);
            break;
        case 'featured':
        default:
            // Keep original order
            break;
    }

    return sorted;
}

// Render Products
function renderProducts(productsToRender) {
    productsGrid.innerHTML = '';

    if (productsToRender.length === 0) {
        noProducts.style.display = 'block';
        return;
    }

    noProducts.style.display = 'none';

    productsToRender.forEach(product => {
        const productCard = createProductCard(product);
        productsGrid.appendChild(productCard);
    });
}

// Create Product Card
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';

    const stars = '⭐'.repeat(Math.floor(product.rating));
    const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

    card.innerHTML = `
        <div class="product-image category-${product.category}">
            ${product.emoji}
        </div>
        <div class="product-content">
            <span class="product-category">${product.category}</span>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-rating">
                <span class="rating-stars">${stars}</span>
                <span>(${product.reviews})</span>
            </div>
            <div class="product-footer">
                <div class="product-price">
                    ${product.originalPrice !== product.price ? `<span class="original-price">$${product.originalPrice.toFixed(2)}</span>` : ''}
                    <span class="current-price">$${product.price.toFixed(2)}</span>
                    ${discount > 0 ? `<span style="font-size: 0.8rem; color: #ef4444; font-weight: 600;">Save ${discount}%</span>` : ''}
                </div>
                <button class="add-to-cart-btn" data-product-id="${product.id}">Add</button>
            </div>
        </div>
    `;

    const addBtn = card.querySelector('.add-to-cart-btn');
    addBtn.addEventListener('click', () => addToCart(product));

    return card;
}

// Add to Cart
function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            emoji: product.emoji,
            quantity: 1
        });
    }

    updateCart();
    saveCartToStorage();
    showToast(`${product.name} added to cart!`, 'success');
}

// Update Cart Display
function updateCart() {
    updateCartCount();
    renderCartItems();
    updateCartTotals();
    updateButtonStates();
}

// Update Cart Count
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Render Cart Items
function renderCartItems() {
    cartItems.innerHTML = '';

    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        return;
    }

    cart.forEach(item => {
        const cartItemEl = document.createElement('div');
        cartItemEl.className = 'cart-item';
        cartItemEl.innerHTML = `
            <div class="cart-item-image">
                ${item.emoji}
            </div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="quantity-control">
                    <button class="qty-btn" data-action="decrease" data-product-id="${item.id}">−</button>
                    <span class="qty-display">${item.quantity}</span>
                    <button class="qty-btn" data-action="increase" data-product-id="${item.id}">+</button>
                </div>
                <button class="remove-from-cart" data-product-id="${item.id}">Remove</button>
            </div>
        `;

        const decreaseBtn = cartItemEl.querySelector('[data-action="decrease"]');
        const increaseBtn = cartItemEl.querySelector('[data-action="increase"]');
        const removeBtn = cartItemEl.querySelector('.remove-from-cart');

        decreaseBtn.addEventListener('click', () => updateQuantity(item.id, -1));
        increaseBtn.addEventListener('click', () => updateQuantity(item.id, 1));
        removeBtn.addEventListener('click', () => removeFromCart(item.id));

        cartItems.appendChild(cartItemEl);
    });
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCart();
            saveCartToStorage();
        }
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    saveCartToStorage();
    showToast('Item removed from cart', 'warning');
}

// Update Cart Totals
function updateCartTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + tax;

    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `$${total.toFixed(2)}`;
}

// Update Button States
function updateButtonStates() {
    const hasItems = cart.length > 0;
    clearCartBtn.disabled = !hasItems;
    checkoutBtn.disabled = !hasItems;
}

// Clear Cart
function clearCart() {
    if (cart.length === 0) return;
    
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        updateCart();
        saveCartToStorage();
        showToast('Cart cleared', 'warning');
    }
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        showToast('Your cart is empty', 'error');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 1.1;
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    showToast(`🎉 Order placed! ${itemCount} items for $${total.toFixed(2)}. Thank you!`, 'success');
    
    setTimeout(() => {
        cart = [];
        updateCart();
        saveCartToStorage();
        closeCartSidebar();
    }, 2000);
}

// Update Price Display
function updatePriceDisplay() {
    priceMinDisplay.textContent = `$${priceMin.value}`;
    priceMaxDisplay.textContent = `$${priceMax.value}`;
    
    // Ensure min doesn't exceed max
    if (parseInt(priceMin.value) > parseInt(priceMax.value)) {
        priceMin.value = priceMax.value;
        priceMinDisplay.textContent = `$${priceMin.value}`;
    }

    applyFiltersAndSort();
}

// Reset Filters
function resetAllFilters() {
    categoryFilters.forEach(filter => {
        filter.checked = filter.value === 'all';
    });
    
    ratingFilters.forEach(filter => {
        filter.checked = filter.value === 'all';
    });
    
    priceMin.value = 0;
    priceMax.value = 500;
    priceMinDisplay.textContent = '$0';
    priceMaxDisplay.textContent = '$500';
    
    sortBy.value = 'featured';
    
    applyFiltersAndSort();
    showToast('Filters reset', 'warning');
}

// Update Product Count
function updateProductCount(count) {
    resultsCount.textContent = `Showing ${count} product${count !== 1 ? 's' : ''}`;
}

// Cart Sidebar Functions
function openCart() {
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('open');
}

function closeCartSidebar() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('open');
}

// Toast Notification
function showToast(message, type = 'success') {
    toast.textContent = message;
    toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Local Storage Functions
function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
            updateCart();
        } catch (e) {
            console.error('Error loading cart from storage:', e);
            cart = [];
        }
    }
}

// Close cart when clicking outside on mobile
document.addEventListener('click', (e) => {
    if (!cartSidebar.contains(e.target) && !cartToggle.contains(e.target)) {
        if (window.innerWidth <= 768 && cartSidebar.classList.contains('open')) {
            // Don't close if clicking on products
            if (!e.target.closest('.product-card')) {
                // Allow closing
            }
        }
    }
});

// Prevent price input from accepting negative values
priceMin.addEventListener('input', () => {
    if (priceMin.value < 0) priceMin.value = 0;
});

priceMax.addEventListener('input', () => {
    if (priceMax.value > 500) priceMax.value = 500;
});
