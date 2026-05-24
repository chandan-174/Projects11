// Player data for leaderboard
const playerData = [
    { rank: 1, name: 'ShadowKnight', score: 125840, level: 87 },
    { rank: 2, name: 'NovaStrike', score: 118920, level: 85 },
    { rank: 3, name: 'PhoenixFire', score: 112650, level: 83 },
    { rank: 4, name: 'VortexMaster', score: 108320, level: 81 },
    { rank: 5, name: 'CrimsonBlade', score: 105420, level: 79 },
    { rank: 6, name: 'EchoVoid', score: 102150, level: 77 },
    { rank: 7, name: 'ZephyrWind', score: 98760, level: 75 },
    { rank: 8, name: 'SilentHunter', score: 95340, level: 73 },
    { rank: 9, name: 'IceWyvern', score: 92180, level: 71 },
    { rank: 10, name: 'StormRider', score: 89560, level: 69 },
];

// Game multipliers for difficulty
const difficultyMultipliers = {
    easy: 1,
    medium: 1.5,
    hard: 2.5,
    insane: 4
};

// Animated counter function
function animateCounter(element, target) {
    const duration = 2000;
    const start = 0;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const value = Math.floor(start + (target - start) * progress);
        
        element.textContent = value.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// Initialize animated counters
function initializeCounters() {
    const statValues = document.querySelectorAll('.stat-value');
    statValues.forEach(element => {
        const target = parseInt(element.getAttribute('data-target'));
        animateCounter(element, target);
    });
}

// Populate leaderboard
function populateLeaderboard() {
    const leaderboardBody = document.getElementById('leaderboardBody');
    leaderboardBody.innerHTML = '';

    playerData.forEach(player => {
        const row = document.createElement('div');
        row.className = 'leaderboard-row';
        
        let rankClass = '';
        if (player.rank === 1) rankClass = ' top-1';
        else if (player.rank === 2) rankClass = ' top-2';
        else if (player.rank === 3) rankClass = ' top-3';

        const avatar = getPlayerAvatar(player.name);

        row.innerHTML = `
            <div class="rank${rankClass}">${getRankBadge(player.rank)}</div>
            <div class="player-name">
                <div class="player-avatar">${avatar}</div>
                <span>${player.name}</span>
            </div>
            <div class="score">${player.score.toLocaleString()}</div>
            <div class="level">Lvl ${player.level}</div>
        `;

        leaderboardBody.appendChild(row);
    });
}

// Get rank badge
function getRankBadge(rank) {
    const badges = {
        1: '🥇',
        2: '🥈',
        3: '🥉',
    };
    return badges[rank] || rank;
}

// Get player avatar initials
function getPlayerAvatar(name) {
    return name.split('').slice(0, 2).join('').toUpperCase();
}

// Shuffle leaderboard (simulate refresh)
function refreshLeaderboard() {
    const btn = document.getElementById('refreshBtn');
    btn.style.animation = 'none';
    
    setTimeout(() => {
        btn.style.animation = '';
    }, 10);

    // Shuffle scores slightly for visual effect
    playerData.forEach(player => {
        player.score += Math.floor(Math.random() * 500) - 250;
        player.score = Math.max(player.score, 1000);
    });

    // Re-sort by score
    playerData.sort((a, b) => b.score - a.score);

    // Update ranks
    playerData.forEach((player, index) => {
        player.rank = index + 1;
    });

    populateLeaderboard();
}

// Score simulation
function simulateGame() {
    const gameSelect = document.getElementById('gameSelect');
    const difficultySelect = document.getElementById('difficultySelect');
    const resultDiv = document.getElementById('simulatorResult');
    const resultScore = document.getElementById('resultScore');
    const resultStatus = document.getElementById('resultStatus');
    const resultMultiplier = document.getElementById('resultMultiplier');

    const game = gameSelect.value;
    const difficulty = difficultySelect.value;

    // Simulate game
    const baseScore = Math.floor(Math.random() * 50000) + 10000;
    const multiplier = difficultyMultipliers[difficulty];
    const finalScore = Math.floor(baseScore * multiplier);
    const bonusPercent = Math.floor(Math.random() * 50) + 50;

    // Determine status
    const statuses = [
        '🔥 Legendary Performance!',
        '⭐ Excellent Work!',
        '✨ Great Job!',
        '🎯 Good Try!',
        '💪 Keep Playing!'
    ];
    const status = statuses[Math.floor(Math.random() * statuses.length)];

    // Animate result
    resultScore.textContent = '0';
    resultStatus.textContent = status;
    resultMultiplier.textContent = `${multiplier}x`;
    resultDiv.style.display = 'block';

    animateCounter(resultScore, finalScore);

    // Update player stats
    updatePlayerStats(finalScore);
}

// Update player stats
function updatePlayerStats(scoreGained) {
    const totalGamesEl = document.querySelector('[data-target="2847"]');
    const winEl = document.querySelector('[data-target="1523"]');
    const streakEl = document.querySelector('[data-target="47"]');

    const currentGames = parseInt(totalGamesEl.textContent.replace(/,/g, '')) || 2847;
    const currentWins = parseInt(winEl.textContent.replace(/,/g, '')) || 1523;
    const currentStreak = parseInt(streakEl.textContent.replace(/,/g, '')) || 47;

    const newGames = currentGames + 1;
    const newWins = Math.random() > 0.3 ? currentWins + 1 : currentWins;
    const newStreak = currentStreak + (Math.random() > 0.3 ? 1 : -Math.floor(Math.random() * 5));

    animateCounter(totalGamesEl, newGames);
    animateCounter(winEl, newWins);
    animateCounter(streakEl, Math.max(newStreak, 0));
}

// Close result
function closeResult() {
    document.getElementById('simulatorResult').style.display = 'none';
}

// Filter leaderboard
function setupFilterButtons() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // In a real app, this would fetch different leaderboards
            // For now, just refresh the visual
            populateLeaderboard();
        });
    });
}

// Play button interactions
function setupPlayButtons() {
    const playBtns = document.querySelectorAll('.play-btn');
    playBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const originalText = this.textContent;
            this.textContent = '🎮 Launching...';
            this.style.pointerEvents = 'none';

            setTimeout(() => {
                this.textContent = originalText;
                this.style.pointerEvents = 'auto';
            }, 1500);
        });
    });
}

// CTA button interaction
function setupCTAButton() {
    const ctaBtn = document.querySelector('.cta-button');
    ctaBtn.addEventListener('click', () => {
        const originalText = ctaBtn.textContent;
        ctaBtn.textContent = '✨ Starting Adventure...';
        
        setTimeout(() => {
            ctaBtn.textContent = originalText;
        }, 2000);
    });
}

// Refresh button
function setupRefreshButton() {
    const refreshBtn = document.getElementById('refreshBtn');
    refreshBtn.addEventListener('click', refreshLeaderboard);
}

// Simulate button
function setupSimulateButton() {
    const simulateBtn = document.getElementById('simulateBtn');
    simulateBtn.addEventListener('click', simulateGame);
}

// Add scroll animations
function setupScrollAnimations() {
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

    const elements = document.querySelectorAll('.stat-card, .game-card, .leaderboard-row');
    elements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Mouse follow effect on hero
function setupMouseFollowEffect() {
    const cube = document.querySelector('.cube');
    if (!cube) return;

    document.addEventListener('mousemove', (e) => {
        const rect = cube.parentElement.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) / 20;
        const y = (e.clientY - rect.top - rect.height / 2) / 20;
        
        cube.style.transform = `perspective(1000px) rotateX(${y}deg) rotateY(${x}deg) translateY(var(--float-offset, 0px))`;
    });
}

// Smooth scroll for navigation
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// Add glow effect to elements on hover
function setupGlowEffect() {
    const cards = document.querySelectorAll('.game-card, .stat-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', x + 'px');
            card.style.setProperty('--mouse-y', y + 'px');
        });
    });
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Initialize all features
    setTimeout(initializeCounters, 500);
    populateLeaderboard();
    setupFilterButtons();
    setupPlayButtons();
    setupCTAButton();
    setupRefreshButton();
    setupSimulateButton();
    setupScrollAnimations();
    setupMouseFollowEffect();
    setupSmoothScroll();
    setupGlowEffect();

    // Auto-refresh leaderboard every 10 seconds (optional)
    // setInterval(refreshLeaderboard, 10000);

    // Add some random player position changes for realism
    setInterval(() => {
        const randomIndex = Math.floor(Math.random() * playerData.length);
        playerData[randomIndex].score += Math.floor(Math.random() * 200) - 100;
    }, 3000);
});

// Prevent right-click context menu on interactive elements (optional)
document.addEventListener('contextmenu', (e) => {
    if (e.target.closest('.play-btn, .simulate-btn, .cta-button')) {
        e.preventDefault();
    }
});

// Log stats to console for debugging
window.getGameStats = function() {
    console.log('🎮 GameVerse Platform Stats');
    console.log('Players in Leaderboard:', playerData.length);
    console.log('Top Player:', playerData[0]);
    console.log('All Players:', playerData);
};

// Easter egg - click logo for fun effect
document.addEventListener('DOMContentLoaded', () => {
    const logo = document.querySelector('.logo');
    let clickCount = 0;
    
    logo.addEventListener('click', () => {
        clickCount++;
        if (clickCount === 5) {
            document.body.style.filter = 'hue-rotate(360deg)';
            setTimeout(() => {
                document.body.style.filter = 'hue-rotate(0deg)';
                clickCount = 0;
            }, 1000);
        }
    });
});
