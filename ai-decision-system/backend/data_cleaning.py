from typing import Dict, Any, List

class DataCleaner:
    """
    Handles data cleaning operations: missing values, duplicates, etc.
    """

    @staticmethod
    def clean_data(data: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """
        Clean the data by handling missing values and duplicates.

        Args:
            data (List[Dict]): Input data

        Returns:
            List[Dict]: Cleaned data
        """
        if not data:
            return data

        # Remove duplicates (simple approach - compare all fields)
        seen = set()
        cleaned_data = []

        for row in data:
            # Create a hashable representation
            row_tuple = tuple(sorted(row.items()))
            if row_tuple not in seen:
                seen.add(row_tuple)
                cleaned_data.append(row.copy())

        # Handle missing values - fill with appropriate defaults
        if cleaned_data:
            # Get all keys
            all_keys = set()
            for row in cleaned_data:
                all_keys.update(row.keys())

            # For each column, determine type and fill missing
            column_types = {}
            column_values = {key: [] for key in all_keys}

            for row in cleaned_data:
                for key in all_keys:
                    value = row.get(key)
                    if value is not None and value != '':
                        column_values[key].append(value)

            # Determine column types and defaults
            for key in all_keys:
                values = column_values[key]
                if values:
                    # Check if numeric
                    try:
                        float(values[0])
                        is_numeric = True
                    except (ValueError, TypeError):
                        is_numeric = False

                    if is_numeric:
                        # Calculate mean for numeric columns
                        numeric_values = []
                        for v in values:
                            try:
                                numeric_values.append(float(v))
                            except (ValueError, TypeError):
                                pass
                        if numeric_values:
                            column_types[key] = ('numeric', sum(numeric_values) / len(numeric_values))
                        else:
                            column_types[key] = ('string', 'Unknown')
                    else:
                        # Use most common value for strings
                        from collections import Counter
                        most_common = Counter(values).most_common(1)
                        column_types[key] = ('string', most_common[0][0] if most_common else 'Unknown')
                else:
                    column_types[key] = ('string', 'Unknown')

            # Fill missing values
            for row in cleaned_data:
                for key in all_keys:
                    if key not in row or row[key] is None or row[key] == '':
                        _, default_value = column_types[key]
                        row[key] = default_value

        return cleaned_data

    @staticmethod
    def get_cleaning_summary(original_data: List[Dict[str, Any]], cleaned_data: List[Dict[str, Any]]) -> Dict[str, Any]:
        """
        Get summary of cleaning operations.

        Args:
            original_data (List[Dict]): Original data
            cleaned_data (List[Dict]): Cleaned data

        Returns:
            Dict: Summary statistics
        """
        original_count = len(original_data)
        cleaned_count = len(cleaned_data)

        # Count missing values in original
        missing_original = 0
        for row in original_data:
            for value in row.values():
                if value is None or value == '':
                    missing_original += 1

        # Count missing values in cleaned
        missing_cleaned = 0
        for row in cleaned_data:
            for value in row.values():
                if value is None or value == '':
                    missing_cleaned += 1

        summary = {
            'original_rows': original_count,
            'cleaned_rows': cleaned_count,
            'duplicates_removed': original_count - cleaned_count,
            'missing_values_filled': missing_original - missing_cleaned
        }
        return summary