from typing import Dict, Any, List
from collections import Counter

class DataVisualizer:
    """
    Generates visualization data for charts.
    """

    @staticmethod
    def get_chart_data(data: List[Dict[str, Any]]) -> Dict[str, Any]:
        """
        Generate data for different chart types.

        Args:
            data (List[Dict]): Input data

        Returns:
            Dict: Chart data for frontend
        """
        if not data:
            return {'charts': {}}

        charts = {}

        # Get all columns
        all_columns = set()
        for row in data:
            all_columns.update(row.keys())

        # Find categorical columns (non-numeric)
        categorical_cols = []
        for col in all_columns:
            values = []
            for row in data:
                value = row.get(col)
                if value is not None and value != '':
                    values.append(value)

            # Check if mostly non-numeric
            numeric_count = 0
            for v in values[:10]:  # Sample first 10
                try:
                    float(v)
                    numeric_count += 1
                except (ValueError, TypeError):
                    pass

            if numeric_count < len(values[:10]) * 0.5:  # Less than 50% numeric
                categorical_cols.append(col)

        # Bar chart - for categorical data
        if categorical_cols:
            col = categorical_cols[0]
            values = []
            for row in data:
                value = row.get(col)
                if value is not None and value != '':
                    values.append(str(value))

            if values:
                value_counts = Counter(values)
                # Get top 10 most common
                top_items = value_counts.most_common(10)
                charts['bar'] = {
                    'labels': [item[0] for item in top_items],
                    'data': [item[1] for item in top_items],
                    'title': f'Distribution of {col}'
                }

        # Pie chart - for categorical data
        if categorical_cols and len(categorical_cols) > 0:
            col = categorical_cols[0] if len(categorical_cols) == 1 else categorical_cols[1]
            values = []
            for row in data:
                value = row.get(col)
                if value is not None and value != '':
                    values.append(str(value))

            if values:
                value_counts = Counter(values)
                # Get top 5 for pie chart
                top_items = value_counts.most_common(5)
                charts['pie'] = {
                    'labels': [item[0] for item in top_items],
                    'data': [item[1] for item in top_items],
                    'title': f'Pie Chart of {col}'
                }

        # Line chart - for numeric data trends (using row index)
        numeric_cols = []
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
                    numeric_cols.append((col, values))

        if numeric_cols:
            col, values = numeric_cols[0]
            # Sample every nth point for line chart
            sample_size = min(50, len(values))
            step = max(1, len(values) // sample_size)
            sample_values = values[::step]

            charts['line'] = {
                'labels': [f'Point {i*step}' for i in range(len(sample_values))],
                'data': sample_values,
                'title': f'Trend of {col}'
            }

        return {'charts': charts}