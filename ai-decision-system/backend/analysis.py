from typing import Dict, Any, List
from collections import Counter
import statistics

class DataAnalyzer:
    """
    Performs statistical analysis on cleaned data.
    """

    @staticmethod
    def get_summary_stats(data: List[Dict[str, Any]]) -> Dict[str, Any]:
        """
        Get summary statistics for the data.

        Args:
            data (List[Dict]): Input data

        Returns:
            Dict: Summary statistics
        """
        if not data:
            return {
                'total_rows': 0,
                'total_columns': 0,
                'column_info': {}
            }

        # Get all columns
        all_columns = set()
        for row in data:
            all_columns.update(row.keys())

        summary = {
            'total_rows': len(data),
            'total_columns': len(all_columns),
            'column_info': {}
        }

        for column in all_columns:
            values = []
            missing_count = 0

            for row in data:
                value = row.get(column)
                if value is not None and value != '':
                    values.append(value)
                else:
                    missing_count += 1

            col_info = {
                'unique_values': len(set(values)),
                'missing_values': missing_count
            }

            # Determine type and calculate statistics
            if values:
                # Check if numeric
                numeric_values = []
                for v in values:
                    try:
                        numeric_values.append(float(v))
                    except (ValueError, TypeError):
                        pass

                if len(numeric_values) > 0:
                    col_info['type'] = 'numeric'
                    col_info['mean'] = statistics.mean(numeric_values)
                    col_info['median'] = statistics.median(numeric_values)
                    if len(numeric_values) > 1:
                        col_info['std'] = statistics.stdev(numeric_values)
                    col_info['min'] = min(numeric_values)
                    col_info['max'] = max(numeric_values)
                else:
                    col_info['type'] = 'string'
                    if values:
                        col_info['most_common'] = Counter(values).most_common(1)[0][0]
            else:
                col_info['type'] = 'unknown'

            summary['column_info'][column] = col_info

        return summary

    @staticmethod
    def get_correlations(data: List[Dict[str, Any]]) -> Dict[str, Any]:
        """
        Calculate correlations between numeric columns.

        Args:
            data (List[Dict]): Input data

        Returns:
            Dict: Correlation matrix
        """
        if not data:
            return {'correlations': {}}

        # Get numeric columns
        all_columns = set()
        for row in data:
            all_columns.update(row.keys())

        numeric_columns = []
        for col in all_columns:
            values = []
            for row in data:
                value = row.get(col)
                if value is not None and value != '':
                    try:
                        values.append(float(value))
                    except (ValueError, TypeError):
                        break
            else:
                if values:
                    numeric_columns.append((col, values))

        correlations = {}

        for i in range(len(numeric_columns)):
            for j in range(i+1, len(numeric_columns)):
                col1, values1 = numeric_columns[i]
                col2, values2 = numeric_columns[j]

                # Calculate correlation coefficient
                try:
                    corr = DataAnalyzer._pearson_correlation(values1, values2)
                    if abs(corr) > 0.5:  # Only significant correlations
                        correlations[f"{col1}_vs_{col2}"] = corr
                except:
                    pass

        return {'correlations': correlations}

    @staticmethod
    def _pearson_correlation(x: List[float], y: List[float]) -> float:
        """
        Calculate Pearson correlation coefficient.

        Args:
            x, y: Lists of numeric values

        Returns:
            float: Correlation coefficient
        """
        n = len(x)
        if n != len(y) or n < 2:
            return 0

        sum_x = sum(x)
        sum_y = sum(y)
        sum_xy = sum(xi * yi for xi, yi in zip(x, y))
        sum_x2 = sum(xi ** 2 for xi in x)
        sum_y2 = sum(yi ** 2 for yi in y)

        numerator = n * sum_xy - sum_x * sum_y
        denominator = ((n * sum_x2 - sum_x ** 2) * (n * sum_y2 - sum_y ** 2)) ** 0.5

        if denominator == 0:
            return 0

        return numerator / denominator