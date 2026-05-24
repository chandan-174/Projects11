// Movie Database
const movies = [
    {
        id: 1,
        title: "Cyber Nexus",
        category: "sci-fi",
        year: 2024,
        rating: 8.5,
        image: "https://images.unsplash.com/photo-1536440936694-c38e0b2c1bf8?w=500&h=750&fit=crop",
        description: "In a dystopian future where artificial intelligence rules the world, a hacker discovers a hidden message that could change everything."
    },
    {
        id: 2,
        title: "Heart of Silence",
        category: "drama",
        year: 2023,
        rating: 9.0,
        image: "https://images.unsplash.com/photo-1542272455-6a38a6c3c1a4?w=500&h=750&fit=crop",
        description: "A powerful story of love, loss, and redemption set against the backdrop of a small coastal town."
    },
    {
        id: 3,
        title: "Action Heroes",
        category: "action",
        year: 2024,
        rating: 8.2,
        image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&h=750&fit=crop",
        description: "Elite operatives must work together to stop a global conspiracy that threatens world peace."
    },
    {
        id: 4,
        title: "Laugh Track",
        category: "comedy",
        year: 2023,
        rating: 7.8,
        image: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?w=500&h=750&fit=crop",
        description: "A hilarious comedy about a struggling stand-up comedian who gets a second chance at stardom."
    },
    {
        id: 5,
        title: "Quantum Leap",
        category: "sci-fi",
        year: 2024,
        rating: 8.7,
        image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=750&fit=crop",
        description: "A scientist invents a machine that allows travel through parallel universes with unexpected consequences."
    },
    {
        id: 6,
        title: "Chase the Night",
        category: "action",
        year: 2023,
        rating: 8.4,
        image: "https://images.unsplash.com/photo-1489749798305-4fea3ba63d60?w=500&h=750&fit=crop",
        description: "A retired spy is pulled back into the game when her past catches up with her."
    },
    {
        id: 7,
        title: "The Last Laugh",
        category: "comedy",
        year: 2024,
        rating: 7.9,
        image: "https://images.unsplash.com/photo-1576091160550-112173f7f869?w=500&h=750&fit=crop",
        description: "An ensemble comedy about best friends reuniting for an unforgettable weekend."
    },
    {
        id: 8,
        title: "Echoes of Tomorrow",
        category: "drama",
        year: 2024,
        rating: 8.9,
        image: "https://images.unsplash.com/photo-1515634200426-5ff9c4a9d0c7?w=500&h=750&fit=crop",
        description: "A touching drama about memory, family, and the bonds that hold us together."
    },
    {
        id: 9,
        title: "Mission Impossible",
        category: "action",
        year: 2024,
        rating: 8.6,
        image: "https://images.unsplash.com/photo-1567536315242-77d1e0a0c3f5?w=500&h=750&fit=crop",
        description: "The ultimate heist film where a team must steal back what was taken from them."
    },
    {
        id: 10,
        title: "Space Oddity",
        category: "sci-fi",
        year: 2023,
        rating: 8.3,
        image: "https://images.unsplash.com/photo-1503499671006-0f582f719c8d?w=500&h=750&fit=crop",
        description: "Astronauts discover an alien civilization hidden beneath the surface of Mars."
    },
    {
        id: 11,
        title: "Love and Lies",
        category: "drama",
        year: 2024,
        rating: 8.8,
        image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=500&h=750&fit=crop",
        description: "A complex love story where nothing is as it seems."
    },
    {
        id: 12,
        title: "Laugh Out Loud",
        category: "comedy",
        year: 2023,
        rating: 7.6,
        image: "https://images.unsplash.com/photo-1536440936694-c38e0b2c1bf8?w=500&h=750&fit=crop",
        description: "A comedy special that will keep you laughing until the very end."
    }
];

// State management
let currentFilter = 'all';
let currentMovieData = [...movies];

// DOM Elements
const previewCard = document.getElementById('previewCard');
const modal = document.getElementById('movieModal');
const modalClose = document.querySelector('.modal-close');
const navItems = document.querySelectorAll('.nav-item');
const carouselButtons = document.querySelectorAll('.carousel-btn');
const navbar = document.querySelector('.navbar');

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    renderMovies();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Navigation filtering
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            navItems.forEach(nav => nav.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.dataset.category;
            filterMovies();
        });
    });

    // Carousel navigation
    carouselButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const carouselId = e.target.dataset.carousel;
            const carousel = document.getElementById(carouselId);
            const scrollAmount = 250;

            if (e.target.classList.contains('prev')) {
                carousel.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
            } else {
                carousel.scrollBy({ left: scrollAmount, behavior: 'smooth' });
            }
        });
    });

    // Modal close
    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Keyboard close modal
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            closeModal();
        }
    });
}

// Render movies
function renderMovies() {
    const trendingCarousel = document.getElementById('trending-carousel');
    const popularCarousel = document.getElementById('popular-carousel');
    const topratedCarousel = document.getElementById('toprated-carousel');

    // Clear carousels
    trendingCarousel.innerHTML = '';
    popularCarousel.innerHTML = '';
    topratedCarousel.innerHTML = '';

    // Get filtered movies
    const filtered = currentFilter === 'all' 
        ? movies 
        : movies.filter(m => m.category === currentFilter);

    // Trending: sort by year (newest first)
    const trending = [...filtered].sort((a, b) => b.year - a.year).slice(0, 12);
    trending.forEach(movie => {
        trendingCarousel.appendChild(createMovieCard(movie));
    });

    // Popular: shuffle for variety
    const popular = shuffleArray([...filtered]).slice(0, 12);
    popular.forEach(movie => {
        popularCarousel.appendChild(createMovieCard(movie));
    });

    // Top Rated: sort by rating
    const toprated = [...filtered].sort((a, b) => b.rating - a.rating).slice(0, 12);
    toprated.forEach(movie => {
        topratedCarousel.appendChild(createMovieCard(movie));
    });
}

// Create movie card
function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
        <img src="${movie.image}" alt="${movie.title}" class="movie-card-image" onerror="this.src='https://via.placeholder.com/200x300?text=${encodeURIComponent(movie.title)}'">
        <div class="movie-card-overlay">
            <h3 class="movie-card-title">${movie.title}</h3>
            <p class="movie-card-rating">⭐ ${movie.rating} | ${movie.category.toUpperCase()}</p>
            <div class="movie-card-buttons">
                <button class="movie-card-btn play-btn">Play</button>
                <button class="movie-card-btn info-btn">Info</button>
            </div>
        </div>
    `;

    // Event listeners
    card.addEventListener('mouseenter', (e) => showPreview(e, movie));
    card.addEventListener('mouseleave', hidePreview);

    card.querySelector('.play-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        alert(`Playing: ${movie.title}`);
    });

    card.querySelector('.info-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        openModal(movie);
    });

    // Also open modal on card click
    card.addEventListener('click', () => openModal(movie));

    return card;
}

// Show preview card on hover
function showPreview(e, movie) {
    const rect = e.target.getBoundingClientRect();
    previewCard.classList.add('show');
    
    // Position preview card
    let top = rect.top - 20;
    let left = rect.right + 20;

    // Adjust if off-screen
    if (left + 300 > window.innerWidth) {
        left = rect.left - 320;
    }
    if (top < 0) {
        top = rect.top + 20;
    }

    previewCard.style.top = top + 'px';
    previewCard.style.left = left + 'px';

    // Update preview content
    document.getElementById('previewImage').src = movie.image;
    document.getElementById('previewImage').onerror = function() {
        this.src = 'https://via.placeholder.com/300x180?text=' + encodeURIComponent(movie.title);
    };
    document.getElementById('previewTitle').textContent = movie.title;
    document.getElementById('previewCategory').textContent = movie.category.toUpperCase();
    document.getElementById('previewRating').textContent = `⭐ ${movie.rating} | ${movie.year}`;
}

// Hide preview card
function hidePreview() {
    previewCard.classList.remove('show');
}

// Open modal
function openModal(movie) {
    document.getElementById('modalTitle').textContent = movie.title;
    document.getElementById('modalImage').src = movie.image;
    document.getElementById('modalImage').onerror = function() {
        this.src = 'https://via.placeholder.com/700x300?text=' + encodeURIComponent(movie.title);
    };
    document.getElementById('modalYear').textContent = movie.year;
    document.getElementById('modalRatingValue').textContent = movie.rating;
    document.getElementById('modalCategory').textContent = movie.category.toUpperCase();
    document.getElementById('modalDescription').textContent = movie.description;

    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// Filter movies by category
function filterMovies() {
    renderMovies();
    
    // Smooth scroll to content
    setTimeout(() => {
        document.querySelector('.movie-section').scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

// Utility: shuffle array
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// Play button and More Info button handlers
document.addEventListener('click', (e) => {
    if (e.target.textContent === 'Play Now') {
        alert('Starting playback of featured content...');
    }
    if (e.target.textContent === 'More Info') {
        // Open modal for featured movie
        const featured = movies[Math.floor(Math.random() * movies.length)];
        openModal(featured);
    }
    if (e.target.textContent === 'Play') {
        const inModal = e.target.closest('.modal-actions');
        if (inModal) {
            const title = document.getElementById('modalTitle').textContent;
            closeModal();
            alert(`Playing: ${title}`);
        }
    }
    if (e.target.textContent === 'Add to List') {
        const title = document.getElementById('modalTitle').textContent;
        alert(`Added "${title}" to your list!`);
    }
});
