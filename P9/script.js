// Main chart in hero section
const mainChartCtx = document.getElementById('mainChart').getContext('2d');
const mainChart = new Chart(mainChartCtx, {
    type: 'line',
    data: {
        labels: Array.from({length: 20}, (_, i) => `Day ${i+1}`),
        datasets: [{
            label: 'Portfolio Value',
            data: Array.from({length: 20}, () => Math.random() * 1000 + 5000),
            borderColor: 'rgba(255, 255, 255, 1)',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            tension: 0.4,
            fill: true
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            x: {
                display: false
            },
            y: {
                display: false
            }
        },
        elements: {
            point: {
                radius: 0
            }
        }
    }
});

// Stock chart
const stockChartCtx = document.getElementById('stockChart').getContext('2d');
let stockData = Array.from({length: 50}, () => Math.random() * 100 + 100);
const stockChart = new Chart(stockChartCtx, {
    type: 'line',
    data: {
        labels: Array.from({length: 50}, (_, i) => `${i}:00`),
        datasets: [{
            label: 'Stock Price',
            data: stockData,
            borderColor: '#4a90e2',
            backgroundColor: 'rgba(74, 144, 226, 0.1)',
            tension: 0.4,
            fill: true
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            x: {
                display: false
            },
            y: {
                display: false
            }
        },
        elements: {
            point: {
                radius: 0
            }
        },
        animation: {
            duration: 300, // Reduced from 1000ms to 300ms for less disturbance
            easing: 'easeOutQuad' // Changed to less aggressive easing
        }
    }
});

// Portfolio chart
const portfolioChartCtx = document.getElementById('portfolioChart').getContext('2d');
const portfolioChart = new Chart(portfolioChartCtx, {
    type: 'doughnut',
    data: {
        labels: ['Stocks', 'Bonds', 'Crypto', 'Cash'],
        datasets: [{
            data: [45, 25, 20, 10],
            backgroundColor: [
                '#4a90e2',
                '#50c878',
                '#ff6b6b',
                '#ffd93d'
            ],
            borderWidth: 0
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom'
            }
        }
    }
});

// Transaction history
const transactionHistory = document.getElementById('transactionHistory');
const transactions = [
    { type: 'Buy', symbol: 'AAPL', amount: 1000, date: '2024-04-19' },
    { type: 'Sell', symbol: 'GOOGL', amount: 1500, date: '2024-04-18' },
    { type: 'Buy', symbol: 'TSLA', amount: 800, date: '2024-04-17' },
    { type: 'Dividend', symbol: 'MSFT', amount: 50, date: '2024-04-16' },
    { type: 'Buy', symbol: 'AMZN', amount: 1200, date: '2024-04-15' }
];

transactions.forEach(transaction => {
    const item = document.createElement('div');
    item.className = 'transaction-item';
    item.innerHTML = `
        <span>${transaction.type} ${transaction.symbol}</span>
        <span>$${transaction.amount}</span>
        <span>${transaction.date}</span>
    `;
    transactionHistory.appendChild(item);
});

// Live update controls
let isLive = true;
const toggleBtn = document.getElementById('toggleLive');

toggleBtn.addEventListener('click', () => {
    isLive = !isLive;
    toggleBtn.textContent = isLive ? '⏸️ Pause Live Updates' : '▶️ Resume Live Updates';
    toggleBtn.classList.toggle('paused', !isLive);
});

// Simulate real-time updates
function updateCharts() {
    if (!isLive) return; // Skip updates if paused

    // Update main chart
    const mainData = mainChart.data.datasets[0].data;
    mainData.shift();
    mainData.push(Math.random() * 1000 + 5000);
    mainChart.update('none'); // Update without animation for smoother look

    // Update stock chart with constrained volatility
    stockData.shift();
    let newPrice = stockData[stockData.length - 1] + (Math.random() - 0.5) * 1.5;
    // Constrain price between 80 and 220 to prevent extreme values
    newPrice = Math.max(80, Math.min(220, newPrice));
    stockData.push(newPrice);
    stockChart.update();

    // Update portfolio data occasionally
    if (Math.random() < 0.05) { // Reduced frequency from 10% to 5%
        const portfolioData = portfolioChart.data.datasets[0].data;
        portfolioData[0] += Math.random() * 1 - 0.5; // Smaller changes
        portfolioData[1] += Math.random() * 1 - 0.5;
        portfolioData[2] += Math.random() * 1 - 0.5;
        portfolioData[3] += Math.random() * 1 - 0.5;
        // Ensure non-negative
        portfolioData.forEach((val, i) => {
            if (val < 0) portfolioData[i] = 0;
        });
        portfolioChart.update();
    }
}

// Update every 5 seconds instead of 2
setInterval(updateCharts, 5000);

// Initial update
updateCharts();