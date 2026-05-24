from typing import List, Dict, Any
import re

class BiasDetector:
    """
    Detects cognitive biases in decision statements using rule-based patterns.
    """

    BIAS_PATTERNS = {
        'confirmation_bias': {
            'patterns': [
                r'\bI believe\b.*\bwithout\b.*\bdata\b',
                r'\bI think\b.*\bbecause\b.*\balways\b',
                r'\bthis proves\b.*\bmy point\b',
                r'\bI knew it\b',
                r'\bthis confirms\b'
            ],
            'name': 'Confirmation Bias',
            'description': 'Seeking or interpreting information in a way that confirms preconceptions',
            'risk': 'Leads to ignoring contradictory evidence and poor decision quality',
            'suggestion': 'Actively seek out opposing viewpoints and contradictory evidence'
        },
        'herd_bias': {
            'patterns': [
                r'\beveryone is doing\b',
                r'\beverybody thinks\b',
                r'\bpopular opinion\b',
                r'\bmost people\b.*\bchoose\b',
                r'\bfollowing the crowd\b'
            ],
            'name': 'Herd Bias',
            'description': 'Following the majority without critical evaluation',
            'risk': 'Can lead to suboptimal decisions based on groupthink',
            'suggestion': 'Evaluate decisions based on individual merits, not popularity'
        },
        'anchoring_bias': {
            'patterns': [
                r'\bbased on\b.*\binitial\b',
                r'\bstarting from\b.*\bprice\b',
                r'\bfirst impression\b',
                r'\banchor\b.*\bvalue\b',
                r'\bbeginning with\b.*\band\b'
            ],
            'name': 'Anchoring Bias',
            'description': 'Relying too heavily on the first piece of information encountered',
            'risk': 'Initial information unduly influences final decisions',
            'suggestion': 'Consider multiple reference points and gather comprehensive data'
        },
        'availability_bias': {
            'patterns': [
                r'\brecently\b.*\bhappened\b',
                r'\bI remember\b.*\bcase\b',
                r'\beasy to recall\b',
                r'\bcomes to mind\b',
                r'\bvivid memory\b'
            ],
            'name': 'Availability Bias',
            'description': 'Overestimating likelihood based on how easily examples come to mind',
            'risk': 'Recent or memorable events disproportionately influence judgments',
            'suggestion': 'Use statistical data and systematic analysis instead of memory'
        },
        'overconfidence_bias': {
            'patterns': [
                r'\bdefinitely\b',
                r'\babsolutely sure\b',
                r'\bno doubt\b',
                r'\b100% certain\b',
                r'\bguaranteed\b'
            ],
            'name': 'Overconfidence Bias',
            'description': 'Overestimating one\'s ability to predict outcomes accurately',
            'risk': 'Leads to taking excessive risks and poor risk assessment',
            'suggestion': 'Use probabilistic thinking and consider uncertainty in predictions'
        }
    }

    @staticmethod
    def detect_biases(decision_text: str) -> List[Dict[str, Any]]:
        """
        Detect cognitive biases in the decision statement.

        Args:
            decision_text (str): The decision statement to analyze

        Returns:
            List[Dict]: List of detected biases with details
        """
        detected_biases = []
        text_lower = decision_text.lower()

        for bias_key, bias_info in BiasDetector.BIAS_PATTERNS.items():
            for pattern in bias_info['patterns']:
                if re.search(pattern, text_lower, re.IGNORECASE):
                    detected_bias = {
                        'name': bias_info['name'],
                        'why_detected': f"Pattern '{pattern}' found in decision statement",
                        'risk': bias_info['risk'],
                        'suggestion': bias_info['suggestion']
                    }
                    detected_biases.append(detected_bias)
                    break  # Only add each bias type once

        return detected_biases