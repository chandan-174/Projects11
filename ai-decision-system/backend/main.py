from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from typing import Dict, Any, List
import os

from file_handler import FileHandler
from data_cleaning import DataCleaner
from analysis import DataAnalyzer
from visualization import DataVisualizer
from bias_detection import BiasDetector
from scoring import DecisionScorer
from recommendations import RecommendationEngine

app = FastAPI(title="AI Data & Decision Intelligence System", version="1.0.0")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global variable to store current data
current_data = None

@app.post("/upload")
async def upload_file(file: UploadFile = File(...)):
    """
    Upload and process CSV file.
    Returns preview of the data.
    """
    global current_data

    if not FileHandler.allowed_file(file.filename):
        raise HTTPException(status_code=400, detail="File type not allowed. Only CSV files are supported.")

    try:
        # Read file content
        file_content = FileHandler.save_uploaded_file(file, file.filename)

        # Load data
        data = FileHandler.load_data(file_content)
        if data is None:
            raise HTTPException(status_code=400, detail="Could not load file. Check CSV format.")

        # Clean data
        cleaned_data = DataCleaner.clean_data(data)

        # Store cleaned data
        current_data = cleaned_data

        # Get preview (first 10 rows)
        preview = cleaned_data[:10]

        # Get all columns
        columns = set()
        for row in cleaned_data:
            columns.update(row.keys())
        columns = sorted(list(columns))

        # Get cleaning summary
        summary = DataCleaner.get_cleaning_summary(data, cleaned_data)

        return {
            "message": "File uploaded and processed successfully",
            "preview": preview,
            "summary": summary,
            "columns": columns,
            "total_rows": len(cleaned_data)
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing file: {str(e)}")

@app.get("/summary")
def get_data_summary():
    """
    Get statistical summary of the uploaded data.
    """
    global current_data

    if current_data is None:
        raise HTTPException(status_code=400, detail="No data uploaded yet. Please upload a file first.")

    try:
        summary_stats = DataAnalyzer.get_summary_stats(current_data)
        correlations = DataAnalyzer.get_correlations(current_data)

        return {
            "summary_stats": summary_stats,
            "correlations": correlations
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating summary: {str(e)}")

@app.get("/charts")
def get_chart_data():
    """
    Get data for charts visualization.
    """
    global current_data

    if current_data is None:
        raise HTTPException(status_code=400, detail="No data uploaded yet. Please upload a file first.")

    try:
        result = DataVisualizer.get_chart_data(current_data)
        return result

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error generating charts: {str(e)}")

@app.post("/analyze")
def analyze_decision(decision_data: Dict[str, str]):
    """
    Analyze decision statement for cognitive biases and provide score.
    """
    decision_text = decision_data.get("decision", "").strip()

    if not decision_text:
        raise HTTPException(status_code=400, detail="Decision text is required.")

    try:
        # Detect biases
        detected_biases = BiasDetector.detect_biases(decision_text)

        # Calculate score
        score_details = DecisionScorer.calculate_score(decision_text, detected_biases)

        # Get recommendations
        recommendations = RecommendationEngine.get_recommendations(detected_biases, score_details['score'])

        return {
            "biases": detected_biases,
            "score": score_details,
            "suggestions": recommendations
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error analyzing decision: {str(e)}")

@app.get("/")
def root():
    """
    Root endpoint with API information.
    """
    return {
        "message": "AI Data & Decision Intelligence System API",
        "version": "1.0.0",
        "endpoints": {
            "POST /upload": "Upload CSV file",
            "GET /summary": "Get data summary statistics",
            "GET /charts": "Get chart data for visualization",
            "POST /analyze": "Analyze decision statement for biases"
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)