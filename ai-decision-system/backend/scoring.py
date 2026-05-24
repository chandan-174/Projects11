from typing import Dict, Any, List

class DecisionScorer:
    """
    Calculates decision quality score based on biases and other factors.
    """

    BASE_SCORE = 100
    BIAS_PENALTY = 15
    NO_RISK_PENALTY = 10
    NO_DATA_PENALTY = 20
    MIN_SCORE = 40

    @staticmethod
    def calculate_score(decision_text: str, detected_biases: List[Dict[str, Any]]) -> Dict[str, Any]:
        """
        Calculate the decision quality score.

        Args:
            decision_text (str): The decision statement
            detected_biases (List[Dict]): List of detected biases

        Returns:
            Dict: Score details
        """
        score = DecisionScorer.BASE_SCORE

        # Deduct for each detected bias
        bias_deductions = len(detected_biases) * DecisionScorer.BIAS_PENALTY
        score -= bias_deductions

        # Check for risk assessment
        risk_keywords = ['risk', 'uncertainty', 'probability', 'chance', 'likely', 'possible']
        has_risk_mention = any(keyword in decision_text.lower() for keyword in risk_keywords)
        if not has_risk_mention:
            score -= DecisionScorer.NO_RISK_PENALTY

        # Check for data/evidence mention
        data_keywords = ['data', 'evidence', 'statistics', 'research', 'analysis', 'study', 'facts']
        has_data_mention = any(keyword in decision_text.lower() for keyword in data_keywords)
        if not has_data_mention:
            score -= DecisionScorer.NO_DATA_PENALTY

        # Ensure minimum score
        score = max(score, DecisionScorer.MIN_SCORE)

        score_details = {
            'score': score,
            'base_score': DecisionScorer.BASE_SCORE,
            'bias_deductions': bias_deductions,
            'no_risk_penalty': DecisionScorer.NO_RISK_PENALTY if not has_risk_mention else 0,
            'no_data_penalty': DecisionScorer.NO_DATA_PENALTY if not has_data_mention else 0,
            'has_risk_assessment': has_risk_mention,
            'has_data_evidence': has_data_mention
        }

        return score_details