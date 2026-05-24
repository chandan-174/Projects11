from typing import List, Dict, Any

class RecommendationEngine:
    """
    Provides improvement suggestions for decision making.
    """

    GENERAL_RECOMMENDATIONS = [
        "Gather comprehensive data from multiple sources before making decisions",
        "Consider alternative perspectives and potential counterarguments",
        "Use structured decision-making frameworks like pros/cons analysis",
        "Consult with subject matter experts when possible",
        "Document your assumptions and revisit them periodically",
        "Consider the long-term implications of your decision",
        "Test your decision with small-scale experiments when feasible"
    ]

    BIAS_SPECIFIC_RECOMMENDATIONS = {
        'Confirmation Bias': [
            "Actively seek information that contradicts your current beliefs",
            "Use devil's advocate techniques in your decision process",
            "Set up systematic review processes for evidence evaluation"
        ],
        'Herd Bias': [
            "Evaluate options based on their individual merits",
            "Conduct independent research before following popular opinion",
            "Consider historical examples where crowd wisdom failed"
        ],
        'Anchoring Bias': [
            "Start with multiple reference points, not just one",
            "Use range estimates instead of single-point predictions",
            "Delay final decisions to allow time for broader consideration"
        ],
        'Availability Bias': [
            "Use statistical data and systematic sampling",
            "Consider base rates and long-term trends",
            "Document and categorize information systematically"
        ],
        'Overconfidence Bias': [
            "Use probabilistic thinking in predictions",
            "Seek external validation of your assessments",
            "Build in buffers for uncertainty and unexpected events"
        ]
    }

    @staticmethod
    def get_recommendations(detected_biases: List[Dict[str, Any]], score: int) -> List[str]:
        """
        Generate personalized recommendations based on detected biases and score.

        Args:
            detected_biases (List[Dict]): List of detected biases
            score (int): Decision quality score

        Returns:
            List[str]: List of recommendations
        """
        recommendations = []

        # Add bias-specific recommendations
        for bias in detected_biases:
            bias_name = bias['name']
            if bias_name in RecommendationEngine.BIAS_SPECIFIC_RECOMMENDATIONS:
                recommendations.extend(RecommendationEngine.BIAS_SPECIFIC_RECOMMENDATIONS[bias_name])

        # Add general recommendations if score is low
        if score < 70:
            recommendations.extend(RecommendationEngine.GENERAL_RECOMMENDATIONS[:3])
        elif score < 85:
            recommendations.extend(RecommendationEngine.GENERAL_RECOMMENDATIONS[:2])
        else:
            recommendations.extend(RecommendationEngine.GENERAL_RECOMMENDATIONS[:1])

        # Remove duplicates while preserving order
        seen = set()
        unique_recommendations = []
        for rec in recommendations:
            if rec not in seen:
                unique_recommendations.append(rec)
                seen.add(rec)

        return unique_recommendations[:5]  # Limit to top 5