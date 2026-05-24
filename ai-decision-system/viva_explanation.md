# AI Data & Decision Intelligence System - Viva Preparation

## Project Overview
This is a comprehensive web application that combines automated data analysis with explainable AI-powered decision intelligence. The system helps users make smarter, bias-free decisions by providing data insights and detecting cognitive biases in their decision-making process.

## Key Features & Technologies

### 1. Data Analysis Module
- **Backend**: Python with FastAPI, Pandas, NumPy
- **Features**: File upload (CSV/Excel), data cleaning, statistical analysis, interactive charts
- **Frontend**: Chart.js for visualizations

### 2. Decision Intelligence Module
- **AI Approach**: Rule-based explainable AI (not black-box)
- **Bias Detection**: 5 major cognitive biases with pattern matching
- **Scoring System**: 100-point scale with detailed breakdown
- **Recommendations**: Personalized improvement suggestions

### 3. User Interface
- **Design**: Clean, professional, SaaS-like
- **Features**: Dark mode, responsive design, smooth animations
- **Tech**: HTML5, CSS3 with variables, vanilla JavaScript

## Technical Architecture

### Backend Structure
```
main.py              - FastAPI application & routes
file_handler.py      - File upload & validation
data_cleaning.py     - Missing values & duplicates handling
analysis.py          - Statistical summaries & correlations
visualization.py     - Chart data generation
bias_detection.py    - Cognitive bias pattern matching
scoring.py           - Decision quality calculation
recommendations.py   - AI-powered suggestions
```

### Frontend Structure
```
landing.html         - Marketing page with features
dashboard.html       - Main application interface
css/style.css        - Modern styling with dark mode
js/app.js           - UI interactions & API calls
```

## AI Logic Explanation

### Bias Detection Algorithm
**Rule-based Pattern Matching:**
- Confirmation Bias: "I believe", "I think", "this proves"
- Herd Bias: "everyone is doing", "popular opinion"
- Anchoring Bias: "based on initial", "first impression"
- Availability Bias: "recently happened", "I remember"
- Overconfidence Bias: "definitely", "absolutely sure"

**Why Explainable AI?**
- Users can see exactly which patterns triggered detection
- Clear reasoning provided for each bias
- No black-box machine learning models
- Transparent decision-making process

### Scoring System
```
Base Score: 100 points
- Bias Penalty: -15 points per detected bias
- Risk Assessment: -10 points if no risk mention
- Evidence Check: -20 points if no data/evidence mention
- Minimum Score: 40 points
```

## Common Viva Questions & Answers

### Q1: What is the main innovation of this system?
A: The combination of automated data analysis with explainable AI bias detection in a single, user-friendly web application. Most decision support systems focus on either data analysis OR bias detection, but this integrates both with a clean UI.

### Q2: Why did you choose rule-based AI over machine learning?
A: For explainability and reliability. Rule-based systems are transparent - users can understand why biases are detected. ML models would be black-box and harder to explain, especially important for decision-making where trust is crucial.

### Q3: How does the bias detection work technically?
A: Uses regex pattern matching on decision text. Each bias has predefined patterns (e.g., "everyone is doing" → Herd Bias). When patterns match, the bias is flagged with explanation of which pattern triggered it.

### Q4: What technologies did you choose and why?
A:
- **FastAPI**: High performance, automatic API documentation, modern Python
- **Pandas**: Industry standard for data manipulation
- **Chart.js**: Lightweight, interactive, no server-side rendering needed
- **Vanilla JS**: No heavy frameworks, better performance, easier debugging

### Q5: How do you handle data security?
A: Files are validated by extension, processed in memory where possible, temporary files deleted after processing, no sensitive data stored permanently.

### Q6: What are the system's limitations?
A: Rule-based bias detection may miss nuanced biases, scoring system is simplified (real decision analysis is complex), no user accounts or data persistence.

### Q7: How would you improve the system?
A: Add more bias types, implement ML models for better detection while maintaining explainability, add user accounts for decision history, implement real-time collaboration features.

### Q8: What was the biggest technical challenge?
A: Integrating the frontend and backend smoothly, ensuring the AI logic was both accurate and explainable, creating a responsive design that works on all devices.

### Q9: How does the scoring algorithm work?
A: Starts at 100, deducts for detected biases and missing elements (risk assessment, evidence). This encourages comprehensive decision-making by penalizing incomplete analysis.

### Q10: Why is this relevant for business/education?
A: Helps develop critical thinking skills, reduces decision-making errors, provides data-driven insights, teaches about cognitive biases through practical application.

## Demo Script
1. Show landing page and features
2. Upload sample CSV file
3. Demonstrate data cleaning and preview
4. Show different chart types
5. Enter biased decision statement
6. Show bias detection and scoring
7. Demonstrate dark mode toggle

## Key Learning Outcomes
- Full-stack web development
- Data analysis with Python
- Explainable AI implementation
- Modern UI/UX design
- API design and integration
- Cognitive bias research application