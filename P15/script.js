// ==================== Destination Data ====================
const destinations = [
    {
        id: 1,
        name: 'Tokyo, Japan',
        emoji: '🗾',
        description: 'Experience vibrant culture and modern technology',
        budget: 2500,
        duration: 5,
        season: 'spring',
        mapX: 340,
        mapY: 120,
        highlights: ['Senso-ji Temple', 'Shibuya Crossing', 'TeamLab Museum'],
        activities: ['Temple exploration', 'Food tour', 'Tech district visit']
    },
    {
        id: 2,
        name: 'Paris, France',
        emoji: '🗼',
        description: 'The city of love and art',
        budget: 3200,
        duration: 6,
        season: 'spring',
        mapX: 120,
        mapY: 90,
        highlights: ['Eiffel Tower', 'Louvre Museum', 'Notre-Dame'],
        activities: ['Museum tours', 'Café hopping', 'River cruise']
    },
    {
        id: 3,
        name: 'Bali, Indonesia',
        emoji: '🏝️',
        description: 'Tropical paradise with beaches and temples',
        budget: 1500,
        duration: 7,
        season: 'summer',
        mapX: 320,
        mapY: 180,
        highlights: ['Ubud Monkey Forest', 'Tegallalang Rice Terraces', 'Tanah Lot Temple'],
        activities: ['Beach relaxation', 'Yoga classes', 'Temple visits']
    },
    {
        id: 4,
        name: 'New York, USA',
        emoji: '🗽',
        description: 'The city that never sleeps',
        budget: 2800,
        duration: 5,
        season: 'fall',
        mapX: 80,
        mapY: 110,
        highlights: ['Statue of Liberty', 'Times Square', 'Central Park'],
        activities: ['Broadway show', 'Museum visits', 'Street food tour']
    },
    {
        id: 5,
        name: 'Barcelona, Spain',
        emoji: '🏖️',
        description: 'Beach, architecture, and Mediterranean charm',
        budget: 2200,
        duration: 4,
        season: 'summer',
        mapX: 110,
        mapY: 110,
        highlights: ['Sagrada Familia', 'Park Güell', 'Gothic Quarter'],
        activities: ['Architecture tour', 'Beach day', 'Tapas night']
    },
    {
        id: 6,
        name: 'Dubai, UAE',
        emoji: '🏙️',
        description: 'Luxury shopping and futuristic architecture',
        budget: 3500,
        duration: 4,
        season: 'winter',
        mapX: 200,
        mapY: 150,
        highlights: ['Burj Khalifa', 'Palm Jumeirah', 'Gold Souk'],
        activities: ['Desert safari', 'Mall tour', 'Beachfront dining']
    },
    {
        id: 7,
        name: 'Sydney, Australia',
        emoji: '🦘',
        description: 'Iconic opera house and stunning beaches',
        budget: 2900,
        duration: 6,
        season: 'summer',
        mapX: 360,
        mapY: 200,
        highlights: ['Opera House', 'Bondi Beach', 'Blue Mountains'],
        activities: ['Beach swimming', 'Hiking', 'Coastal walks']
    },
    {
        id: 8,
        name: 'Rome, Italy',
        emoji: '🏛️',
        description: 'Ancient history and world-class cuisine',
        budget: 2400,
        duration: 5,
        season: 'spring',
        mapX: 130,
        mapY: 120,
        highlights: ['Colosseum', 'Vatican', 'Roman Forum'],
        activities: ['Historical tours', 'Wine tasting', 'Cooking class']
    },
    {
        id: 9,
        name: 'Santorini, Greece',
        emoji: '⛱️',
        description: 'White-washed buildings and azure seas',
        budget: 2600,
        duration: 4,
        season: 'summer',
        mapX: 150,
        mapY: 130,
        highlights: ['Caldera Views', 'Oia Village', 'Black Sand Beach'],
        activities: ['Sunset watching', 'Wine tasting', 'Island hopping']
    },
    {
        id: 10,
        name: 'Bangkok, Thailand',
        emoji: '🛕',
        description: 'Bustling markets and ornate temples',
        budget: 1200,
        duration: 4,
        season: 'winter',
        mapX: 280,
        mapY: 150,
        highlights: ['Grand Palace', 'Floating Markets', 'Wat Arun'],
        activities: ['Street food tour', 'Temple exploration', 'Muay Thai show']
    },
    {
        id: 11,
        name: 'Iceland',
        emoji: '❄️',
        description: 'Glaciers, waterfalls, and natural wonders',
        budget: 3000,
        duration: 5,
        season: 'winter',
        mapX: 100,
        mapY: 50,
        highlights: ['Golden Circle', 'Blue Lagoon', 'Black Beach'],
        activities: ['Glacier hiking', 'Hot spring bathing', 'Northern lights']
    },
    {
        id: 12,
        name: 'Morocco',
        emoji: '🏜️',
        description: 'Desert adventure and exotic markets',
        budget: 1800,
        duration: 6,
        season: 'fall',
        mapX: 90,
        mapY: 140,
        highlights: ['Sahara Desert', 'Marrakech Medina', 'Atlas Mountains'],
        activities: ['Desert camping', 'Market shopping', 'Mountain trekking']
    }
];

// ==================== State Management ====================
let selectedDestinations = [];
let filteredDestinations = [];
let generatedItinerary = null;

// ==================== Initialize ====================
document.addEventListener('DOMContentLoaded', () => {
    initializeDestinations();
    setupEventListeners();
    renderDestinations(destinations);
    filteredDestinations = [...destinations];
});

function setupEventListeners() {
    const budgetRange = document.getElementById('budget-range');
    const durationRange = document.getElementById('duration-range');
    const seasonSelect = document.getElementById('season');
    const resetBtn = document.getElementById('reset-filters');
    const generateBtn = document.getElementById('generate-itinerary');
    const downloadBtn = document.getElementById('download-itinerary');
    const clearBtn = document.getElementById('clear-itinerary');
    const modal = document.getElementById('itinerary-modal');
    const closeModal = document.querySelector('.close');

    budgetRange.addEventListener('input', applyFilters);
    durationRange.addEventListener('input', applyFilters);
    seasonSelect.addEventListener('change', applyFilters);
    resetBtn.addEventListener('click', resetFilters);
    generateBtn.addEventListener('click', generateItinerary);
    downloadBtn.addEventListener('click', downloadItinerary);
    clearBtn.addEventListener('click', clearItinerary);
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// ==================== Initialize Destinations ====================
function initializeDestinations() {
    updateMapMarkers();
}

// ==================== Filter Functions ====================
function applyFilters() {
    const budgetRange = document.getElementById('budget-range').value;
    const durationRange = document.getElementById('duration-range').value;
    const season = document.getElementById('season').value;

    document.getElementById('budget-value').textContent = `$${parseInt(budgetRange).toLocaleString()}`;
    document.getElementById('duration-value').textContent = durationRange;

    filteredDestinations = destinations.filter(dest => {
        const budgetMatch = dest.budget <= budgetRange;
        const durationMatch = dest.duration <= durationRange;
        const seasonMatch = season === 'all' || dest.season === season;
        return budgetMatch && durationMatch && seasonMatch;
    });

    renderDestinations(filteredDestinations);
}

function resetFilters() {
    document.getElementById('budget-range').value = 5000;
    document.getElementById('duration-range').value = 7;
    document.getElementById('season').value = 'all';

    document.getElementById('budget-value').textContent = '$5,000';
    document.getElementById('duration-value').textContent = '7';

    filteredDestinations = [...destinations];
    renderDestinations(destinations);
}

// ==================== Render Destinations ====================
function renderDestinations(destsToRender) {
    const grid = document.getElementById('destinations-grid');
    grid.innerHTML = '';

    destsToRender.forEach(destination => {
        const isSelected = selectedDestinations.some(d => d.id === destination.id);
        const card = createDestinationCard(destination, isSelected);
        grid.appendChild(card);
    });
}

function createDestinationCard(destination, isSelected) {
    const card = document.createElement('div');
    card.className = `destination-card ${isSelected ? 'selected' : ''}`;
    card.innerHTML = `
        <div class="destination-image">${destination.emoji}</div>
        <div class="destination-content">
            <div class="destination-title">${destination.name}</div>
            <p class="destination-description">${destination.description}</p>
            <div class="destination-details">
                <div class="detail">
                    <div class="detail-label">Budget</div>
                    <div class="detail-value">$${destination.budget}</div>
                </div>
                <div class="detail">
                    <div class="detail-label">Days</div>
                    <div class="detail-value">${destination.duration}</div>
                </div>
            </div>
            <button class="destination-button">
                ${isSelected ? '✓ Remove' : '+ Add to Trip'}
            </button>
        </div>
    `;

    card.addEventListener('click', (e) => {
        if (e.target.classList.contains('destination-button')) {
            toggleDestinationSelection(destination);
        }
    });

    return card;
}

// ==================== Selection Management ====================
function toggleDestinationSelection(destination) {
    const index = selectedDestinations.findIndex(d => d.id === destination.id);

    if (index > -1) {
        selectedDestinations.splice(index, 1);
    } else {
        selectedDestinations.push(destination);
    }

    renderDestinations(filteredDestinations);
    updateItinerary();
    updateMapMarkers();
}

// ==================== Update Itinerary ====================
function updateItinerary() {
    const count = selectedDestinations.length;
    const cost = selectedDestinations.reduce((sum, d) => sum + d.budget, 0);
    const duration = selectedDestinations.reduce((sum, d) => sum + d.duration, 0);

    document.getElementById('selected-count').textContent = count;
    document.getElementById('total-cost').textContent = `$${cost.toLocaleString()}`;
    document.getElementById('total-duration').textContent = `${duration} days`;

    renderItineraryList();
}

function renderItineraryList() {
    const list = document.getElementById('itinerary-list');
    list.innerHTML = '';

    if (selectedDestinations.length === 0) {
        list.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📍</div>No destinations selected</div>';
        return;
    }

    selectedDestinations.forEach((destination, index) => {
        const item = document.createElement('li');
        item.className = 'itinerary-item';
        item.innerHTML = `
            <div>
                <div class="itinerary-item-name">${index + 1}. ${destination.name}</div>
                <small>${destination.duration} days</small>
            </div>
            <div>
                <div class="itinerary-item-cost">$${destination.budget}</div>
                <button class="remove-btn">Remove</button>
            </div>
        `;

        item.querySelector('.remove-btn').addEventListener('click', () => {
            toggleDestinationSelection(destination);
        });

        list.appendChild(item);
    });
}

// ==================== Map Markers ====================
function updateMapMarkers() {
    const markersContainer = document.getElementById('map-markers');
    markersContainer.innerHTML = '';

    destinations.forEach(destination => {
        const isSelected = selectedDestinations.some(d => d.id === destination.id);
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', destination.mapX);
        circle.setAttribute('cy', destination.mapY);
        circle.setAttribute('r', isSelected ? '8' : '6');
        circle.setAttribute('fill', isSelected ? '#667eea' : '#90ee90');
        circle.setAttribute('stroke', isSelected ? '#764ba2' : '#333');
        circle.setAttribute('stroke-width', '2');
        circle.style.cursor = 'pointer';
        circle.style.transition = 'all 0.3s ease';

        const title = document.createElementNS('http://www.w3.org/2000/svg', 'title');
        title.textContent = destination.name;
        circle.appendChild(title);

        circle.addEventListener('click', () => toggleDestinationSelection(destination));
        circle.addEventListener('mouseover', () => {
            circle.setAttribute('r', isSelected ? '10' : '8');
        });
        circle.addEventListener('mouseout', () => {
            circle.setAttribute('r', isSelected ? '8' : '6');
        });

        markersContainer.appendChild(circle);
    });
}

// ==================== Itinerary Generation ====================
function generateItinerary() {
    if (selectedDestinations.length === 0) {
        alert('Please select at least one destination');
        return;
    }

    const totalDays = selectedDestinations.reduce((sum, d) => sum + d.duration, 0);
    const dailyActivities = generateDailyActivities(totalDays);
    
    generatedItinerary = {
        destinations: selectedDestinations,
        totalDays: totalDays,
        totalCost: selectedDestinations.reduce((sum, d) => sum + d.budget, 0),
        activities: dailyActivities,
        createdDate: new Date().toLocaleDateString()
    };

    displayItinerary();
}

function generateDailyActivities(totalDays) {
    const activities = [];
    let dayCounter = 0;

    selectedDestinations.forEach(destination => {
        for (let i = 0; i < destination.duration; i++) {
            dayCounter++;
            const activity = destination.activities[i % destination.activities.length];
            const highlight = destination.highlights[i % destination.highlights.length];

            activities.push({
                day: dayCounter,
                destination: destination.name,
                activity: activity,
                highlight: highlight
            });
        }
    });

    return activities;
}

function displayItinerary() {
    const modal = document.getElementById('itinerary-modal');
    const details = document.getElementById('itinerary-details');
    details.innerHTML = '';

    let currentDay = 1;
    let dayContent = null;

    generatedItinerary.activities.forEach(activityData => {
        if (activityData.day !== currentDay) {
            currentDay = activityData.day;
            dayContent = document.createElement('div');
            dayContent.className = 'itinerary-day';
            dayContent.innerHTML = `<h4>Day ${currentDay}</h4>`;
            details.appendChild(dayContent);
        }

        const activity = document.createElement('div');
        activity.className = 'itinerary-activity';
        activity.innerHTML = `
            <strong>${activityData.destination}</strong><br>
            🎯 Visit: ${activityData.highlight}<br>
            ✓ Activity: ${activityData.activity}
        `;
        dayContent.appendChild(activity);
    });

    const summary = document.createElement('div');
    summary.className = 'itinerary-day';
    summary.style.background = '#e8f4f8';
    summary.innerHTML = `
        <h4>Trip Summary</h4>
        <div class="itinerary-activity">
            <strong>Total Duration:</strong> ${generatedItinerary.totalDays} days<br>
            <strong>Destinations:</strong> ${generatedItinerary.destinations.map(d => d.name).join(', ')}<br>
            <strong>Total Cost:</strong> $${generatedItinerary.totalCost.toLocaleString()}<br>
            <strong>Created:</strong> ${generatedItinerary.createdDate}
        </div>
    `;
    details.appendChild(summary);

    modal.style.display = 'block';
}

// ==================== Download Itinerary ====================
function downloadItinerary() {
    if (!generatedItinerary) {
        alert('Please generate an itinerary first');
        return;
    }

    let content = '🌍 TRAVEL ITINERARY\n';
    content += '='.repeat(50) + '\n\n';
    content += `Created: ${generatedItinerary.createdDate}\n`;
    content += `Total Duration: ${generatedItinerary.totalDays} days\n`;
    content += `Total Cost: $${generatedItinerary.totalCost.toLocaleString()}\n`;
    content += `Destinations: ${generatedItinerary.destinations.map(d => d.name).join(', ')}\n\n`;
    content += '='.repeat(50) + '\n\n';

    let currentDay = 1;
    generatedItinerary.activities.forEach(activityData => {
        if (activityData.day !== currentDay) {
            currentDay = activityData.day;
            content += `\n--- DAY ${currentDay} ---\n`;
        }
        content += `📍 ${activityData.destination}\n`;
        content += `   🎯 Visit: ${activityData.highlight}\n`;
        content += `   ✓ Activity: ${activityData.activity}\n\n`;
    });

    content += '='.repeat(50) + '\n';
    content += 'Happy travels! 🚀\n';

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `itinerary-${new Date().getTime()}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// ==================== Clear Itinerary ====================
function clearItinerary() {
    selectedDestinations = [];
    renderDestinations(filteredDestinations);
    updateItinerary();
    updateMapMarkers();
    generatedItinerary = null;
}
