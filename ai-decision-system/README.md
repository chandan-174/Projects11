# AI Data & Decision Intelligence System

A comprehensive web application that combines automated data analysis with explainable AI-powered decision intelligence to help users make smarter, bias-free decisions.

## 🚀 Features

### 📊 Automated Data Analysis
- **File Upload**: Support for CSV and Excel files
- **Data Cleaning**: Automatic handling of missing values and duplicates
- **Statistical Analysis**: Comprehensive summary statistics and correlations
- **Interactive Visualizations**: Bar charts, pie charts, and line graphs
- **Data Preview**: Clean table view of uploaded data

### 🧠 Decision Intelligence (Explainable AI)
- **Cognitive Bias Detection**: Identifies 5 major cognitive biases
  - Confirmation Bias
  - Herd Bias
  - Anchoring Bias
  - Availability Bias
  - Overconfidence Bias
- **Decision Quality Scoring**: 100-point scoring system with detailed breakdown
- **Personalized Recommendations**: AI-generated improvement suggestions
- **Explainable AI**: Rule-based system with clear reasoning

### 🎨 Modern UI/UX
- **Clean Design**: Professional, SaaS-like interface
- **Dark Mode**: Toggle between light and dark themes
- **Responsive**: Works on desktop and mobile devices
- **Smooth Animations**: Polished user experience

## 🛠️ Technology Stack

### Backend
- **Python 3.8+**
- **FastAPI**: High-performance web framework
- **Pandas**: Data manipulation and analysis
- **NumPy**: Numerical computing
- **Matplotlib & Seaborn**: Data visualization
- **OpenPyXL**: Excel file processing

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables
- **JavaScript (ES6+)**: Interactive functionality
- **Chart.js**: Data visualization library
- **Fetch API**: Modern HTTP requests

## 📁 Project Structure

```
ai-decision-system/
├── backend/
│   ├── main.py                 # FastAPI application
│   ├── file_handler.py         # File upload handling
│   ├── data_cleaning.py        # Data preprocessing
│   ├── analysis.py             # Statistical analysis
│   ├── visualization.py        # Chart generation
│   ├── bias_detection.py       # Cognitive bias detection
│   ├── scoring.py              # Decision quality scoring
│   ├── recommendations.py      # AI recommendations
│   ├── requirements.txt        # Python dependencies
│   └── uploads/                # Temporary file storage
├── frontend/
│   ├── landing.html            # Landing page
│   ├── dashboard.html          # Main application
│   ├── css/
│   │   └── style.css           # Stylesheets
│   └── js/
│       └── app.js              # Frontend logic
├── sample_data.csv             # Sample dataset
└── README.md                   # This file
```

## 🚀 Quick Start

### Prerequisites
- Python 3.8 or higher
- Modern web browser with JavaScript enabled

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd ai-decision-system/backend
   ```

2. **Create virtual environment:**
   ```bash
   python -m venv venv
   ```

3. **Activate virtual environment:**
   - Windows:
     ```bash
     venv\Scripts\activate
     ```
   - macOS/Linux:
     ```bash
     source venv/bin/activate
     ```

4. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

5. **Start the backend server:**
   ```bash
   python main.py
   ```

   The API will be available at `http://localhost:8000`

### Frontend Setup

1. **Open the landing page:**
   - Open `ai-decision-system/frontend/landing.html` in your web browser
   - Or serve the frontend files using a local web server

2. **Access the dashboard:**
   - Click "Get Started" or navigate to `dashboard.html`

## 📊 API Endpoints

### File Upload
```http
POST /upload
Content-Type: multipart/form-data

Upload CSV or Excel file for processing
```

### Data Summary
```http
GET /summary
```
Returns statistical summary and correlations

### Chart Data
```http
GET /charts
```
Returns data for chart visualization

### Decision Analysis
```http
POST /analyze
Content-Type: application/json

{
  "decision": "Your decision statement here"
}
```

## 🧠 AI Logic Explanation

### Bias Detection Algorithm
The system uses rule-based pattern matching to detect cognitive biases:

1. **Confirmation Bias**: Detects phrases like "I believe", "I think", "this proves"
2. **Herd Bias**: Identifies "everyone is doing", "popular opinion", "most people"
3. **Anchoring Bias**: Finds "based on initial", "starting from", "first impression"
4. **Availability Bias**: Recognizes "recently happened", "I remember", "vivid memory"
5. **Overconfidence Bias**: Catches "definitely", "absolutely sure", "guaranteed"

### Scoring System
- **Base Score**: 100 points
- **Bias Penalty**: -15 points per detected bias
- **Risk Assessment Bonus**: -10 points if no risk mention detected
- **Evidence Bonus**: -20 points if no data/evidence mention detected
- **Minimum Score**: 40 points

### Recommendations Engine
Provides personalized suggestions based on:
- Detected biases
- Score level (< 70, < 85, >= 85)
- General best practices

## 📈 Sample Dataset

The included `sample_data.csv` contains fictional sales data with:
- Customer information
- Product categories
- Sales amounts
- Dates
- Regions

Use this to test the data analysis features.

## 🎓 Academic Project Information

### Viva Questions & Answers

**Q: What is the main purpose of this system?**
A: This system combines automated data analysis with AI-powered decision intelligence to help users make smarter, bias-free decisions by providing data insights and detecting cognitive biases.

**Q: How does the bias detection work?**
A: The system uses rule-based pattern matching with predefined patterns for each cognitive bias. It's explainable AI - not a black box - as users can see exactly which patterns triggered each bias detection.

**Q: What technologies did you use for the backend?**
A: Python with FastAPI for the web framework, Pandas for data manipulation, NumPy for numerical computing, and Matplotlib/Seaborn for visualizations.

**Q: How is the decision scoring calculated?**
A: Starting from 100 points, the system deducts 15 points per detected bias, plus penalties for missing risk assessment (-10) and lack of evidence (-20), with a minimum score of 40.

**Q: What makes this different from other decision support systems?**
A: The combination of automated data analysis with explainable AI bias detection, plus the clean, professional UI that makes complex AI concepts accessible to regular users.

## 🔧 Development Notes

### Code Quality
- Fully commented and documented
- Modular function design
- Clean separation of concerns
- Error handling and validation
- Responsive design principles

### Security Considerations
- File type validation
- Input sanitization
- CORS configuration
- No sensitive data storage

### Performance Optimizations
- Efficient data processing with Pandas
- Lazy loading of visualizations
- Minimal API calls
- Optimized frontend bundle

## 🤝 Contributing

This is an academic project. For improvements:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is created for academic purposes and is available under the MIT License.

## 🙏 Acknowledgments

- Built with FastAPI, Pandas, and Chart.js
- Inspired by cognitive bias research and data science best practices
- Designed for educational excellence

---

**Built for academic excellence with modern web technologies**