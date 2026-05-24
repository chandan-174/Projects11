// AI Data & Decision Intelligence System Frontend
// Handles UI interactions, API calls, and data visualization

class App {
    constructor() {
        this.apiBase = 'http://localhost:8000';
        this.currentChart = null;
        this.init();
    }

    init() {
        this.setupTheme();
        this.setupEventListeners();
        this.loadSavedTheme();
    }

    setupTheme() {
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }
    }

    toggleTheme() {
        const html = document.documentElement;
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);

        const themeIcon = document.querySelector('#theme-toggle i');
        themeIcon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    loadSavedTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);

        const themeIcon = document.querySelector('#theme-toggle i');
        if (themeIcon) {
            themeIcon.className = savedTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
    }

    setupEventListeners() {
        // File upload
        const uploadArea = document.getElementById('upload-area');
        const fileInput = document.getElementById('file-input');
        const fileSelect = document.getElementById('file-select');

        if (uploadArea && fileInput) {
            uploadArea.addEventListener('click', () => fileInput.click());
            uploadArea.addEventListener('dragover', this.handleDragOver.bind(this));
            uploadArea.addEventListener('drop', this.handleFileDrop.bind(this));
            fileInput.addEventListener('change', this.handleFileSelect.bind(this));
        }

        if (fileSelect) {
            fileSelect.addEventListener('click', () => fileInput.click());
        }

        // Chart tabs
        const chartTabs = document.querySelectorAll('.chart-tab');
        chartTabs.forEach(tab => {
            tab.addEventListener('click', () => this.switchChart(tab));
        });

        // Decision analysis
        const analyzeButton = document.getElementById('analyze-button');
        if (analyzeButton) {
            analyzeButton.addEventListener('click', () => this.analyzeDecision());
        }
    }

    handleDragOver(e) {
        e.preventDefault();
        e.currentTarget.classList.add('drag-over');
    }

    handleFileDrop(e) {
        e.preventDefault();
        e.currentTarget.classList.remove('drag-over');

        const files = e.dataTransfer.files;
        if (files.length > 0) {
            this.processFile(files[0]);
        }
    }

    handleFileSelect(e) {
        const files = e.target.files;
        if (files.length > 0) {
            this.processFile(files[0]);
        }
    }

    async processFile(file) {
        const uploadStatus = document.getElementById('upload-status');
        const uploadSpinner = document.getElementById('upload-spinner');
        const uploadMessage = document.getElementById('upload-message');

        uploadStatus.style.display = 'block';
        uploadSpinner.style.display = 'block';
        uploadMessage.textContent = 'Uploading and processing file...';

        try {
            const formData = new FormData();
            formData.append('file', file);

            const response = await fetch(`${this.apiBase}/upload`, {
                method: 'POST',
                body: formData
            });

            if (!response.ok) {
                throw new Error(`Upload failed: ${response.statusText}`);
            }

            const result = await response.json();

            uploadSpinner.style.display = 'none';
            uploadMessage.textContent = result.message;
            uploadMessage.style.color = 'var(--accent-color)';

            // Update data preview
            this.updateDataPreview(result.preview, result.columns);

            // Load charts
            await this.loadCharts();

            // Load summary
            await this.loadSummary();

        } catch (error) {
            console.error('Upload error:', error);
            uploadSpinner.style.display = 'none';
            uploadMessage.textContent = `Error: ${error.message}`;
            uploadMessage.style.color = 'var(--danger-color)';
        }
    }

    updateDataPreview(preview, columns) {
        const dataPreview = document.getElementById('data-preview');

        if (!preview || preview.length === 0) {
            dataPreview.innerHTML = '<p class="no-data">No data to display</p>';
            return;
        }

        let html = '<table>';
        html += '<thead><tr>';
        columns.forEach(col => {
            html += `<th>${col}</th>`;
        });
        html += '</tr></thead><tbody>';

        preview.forEach(row => {
            html += '<tr>';
            columns.forEach(col => {
                html += `<td>${row[col] || ''}</td>`;
            });
            html += '</tr>';
        });

        html += '</tbody></table>';
        dataPreview.innerHTML = html;
    }

    async loadCharts() {
        try {
            const response = await fetch(`${this.apiBase}/charts`);
            if (!response.ok) {
                throw new Error('Failed to load charts');
            }

            const result = await response.json();
            this.renderCharts(result.charts);
        } catch (error) {
            console.error('Charts error:', error);
            this.showError('Failed to load charts: ' + error.message);
        }
    }

    renderCharts(charts) {
        const noChart = document.getElementById('no-chart');
        const canvas = document.getElementById('main-chart');

        if (!charts || Object.keys(charts).length === 0) {
            noChart.style.display = 'block';
            canvas.style.display = 'none';
            return;
        }

        noChart.style.display = 'none';
        canvas.style.display = 'block';

        // Default to bar chart
        this.renderChart('bar', charts);
    }

    renderChart(type, charts) {
        const canvas = document.getElementById('main-chart');
        const ctx = canvas.getContext('2d');

        if (this.currentChart) {
            this.currentChart.destroy();
        }

        const chartData = charts[type];
        if (!chartData) {
            document.getElementById('no-chart').style.display = 'block';
            canvas.style.display = 'none';
            return;
        }

        document.getElementById('no-chart').style.display = 'none';
        canvas.style.display = 'block';

        let chartConfig = {};

        switch (type) {
            case 'bar':
                chartConfig = {
                    type: 'bar',
                    data: {
                        labels: chartData.labels,
                        datasets: [{
                            label: chartData.title,
                            data: chartData.data,
                            backgroundColor: 'rgba(99, 102, 241, 0.8)',
                            borderColor: 'rgba(99, 102, 241, 1)',
                            borderWidth: 1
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
                            y: {
                                beginAtZero: true
                            }
                        }
                    }
                };
                break;

            case 'pie':
                chartConfig = {
                    type: 'pie',
                    data: {
                        labels: chartData.labels,
                        datasets: [{
                            data: chartData.data,
                            backgroundColor: [
                                'rgba(99, 102, 241, 0.8)',
                                'rgba(16, 185, 129, 0.8)',
                                'rgba(245, 158, 11, 0.8)',
                                'rgba(239, 68, 68, 0.8)',
                                'rgba(168, 85, 247, 0.8)'
                            ],
                            borderWidth: 1
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false
                    }
                };
                break;

            case 'line':
                chartConfig = {
                    type: 'line',
                    data: {
                        labels: chartData.labels,
                        datasets: [{
                            label: chartData.title,
                            data: chartData.data,
                            borderColor: 'rgba(99, 102, 241, 1)',
                            backgroundColor: 'rgba(99, 102, 241, 0.1)',
                            tension: 0.4
                        }]
                    },
                    options: {
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                            legend: {
                                display: false
                            }
                        }
                    }
                };
                break;
        }

        this.currentChart = new Chart(ctx, chartConfig);
    }

    switchChart(tab) {
        const chartType = tab.getAttribute('data-chart');

        // Update active tab
        document.querySelectorAll('.chart-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        // Load chart data and render
        this.loadCharts().then(() => {
            // The renderCharts method will be called again, but we need to ensure it renders the correct type
            // For now, we'll modify renderCharts to accept a type parameter
            this.loadChartsForType(chartType);
        });
    }

    async loadChartsForType(type) {
        try {
            const response = await fetch(`${this.apiBase}/charts`);
            if (!response.ok) {
                throw new Error('Failed to load charts');
            }

            const result = await response.json();
            this.renderChart(type, result.charts);
        } catch (error) {
            console.error('Charts error:', error);
        }
    }

    async analyzeDecision() {
        const decisionText = document.getElementById('decision-text').value.trim();
        const analyzeButton = document.getElementById('analyze-button');

        if (!decisionText) {
            this.showError('Please enter a decision statement to analyze.');
            return;
        }

        // Show loading
        const loadingModal = document.getElementById('loading-modal');
        loadingModal.style.display = 'flex';
        analyzeButton.disabled = true;
        analyzeButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';

        try {
            const response = await fetch(`${this.apiBase}/analyze`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ decision: decisionText })
            });

            if (!response.ok) {
                throw new Error(`Analysis failed: ${response.statusText}`);
            }

            const result = await response.json();
            this.displayAnalysisResults(result);

        } catch (error) {
            console.error('Analysis error:', error);
            this.showError('Failed to analyze decision: ' + error.message);
        } finally {
            loadingModal.style.display = 'none';
            analyzeButton.disabled = false;
            analyzeButton.innerHTML = '<i class="fas fa-search"></i> Analyze Decision';
        }
    }

    displayAnalysisResults(result) {
        const analysisResults = document.getElementById('analysis-results');
        analysisResults.style.display = 'block';

        // Update score
        const scoreValue = document.getElementById('score-value');
        const scoreFill = document.getElementById('score-fill');
        const score = result.score.score;

        scoreValue.textContent = score;
        scoreFill.style.width = `${score}%`;

        // Update score circle
        const scoreCircle = document.querySelector('.score-circle');
        const percentage = (score / 100) * 360;
        scoreCircle.style.background = `conic-gradient(var(--primary-color) ${percentage}deg, var(--bg-tertiary) ${percentage}deg)`;

        // Update biases
        const biasesList = document.getElementById('biases-list');
        if (result.biases && result.biases.length > 0) {
            let html = '';
            result.biases.forEach(bias => {
                html += `
                    <div class="bias-card">
                        <h4>${bias.name}</h4>
                        <p><strong>Why detected:</strong> ${bias.why_detected}</p>
                        <p class="bias-risk"><strong>Risk:</strong> ${bias.risk}</p>
                        <p class="bias-suggestion"><strong>Suggestion:</strong> ${bias.suggestion}</p>
                    </div>
                `;
            });
            biasesList.innerHTML = html;
        } else {
            biasesList.innerHTML = '<p class="no-biases">No biases detected in your decision statement.</p>';
        }

        // Update suggestions
        const suggestionsList = document.getElementById('suggestions-list');
        if (result.suggestions && result.suggestions.length > 0) {
            let html = '';
            result.suggestions.forEach(suggestion => {
                html += `<li>${suggestion}</li>`;
            });
            suggestionsList.innerHTML = html;
        } else {
            suggestionsList.innerHTML = '<li>No specific suggestions available.</li>';
        }
    }

    showError(message) {
        const errorModal = document.getElementById('error-modal');
        const errorMessage = document.getElementById('error-message');
        errorMessage.textContent = message;
        errorModal.style.display = 'flex';
    }

    async loadSummary() {
        try {
            const response = await fetch(`${this.apiBase}/summary`);
            if (!response.ok) {
                throw new Error('Failed to load summary');
            }

            const result = await response.json();
            console.log('Summary loaded:', result);
        } catch (error) {
            console.error('Summary error:', error);
        }
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new App();
});

// Global function for closing error modal
function closeErrorModal() {
    document.getElementById('error-modal').style.display = 'none';
}