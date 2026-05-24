import csv
import io
from typing import Optional, List, Dict, Any

class FileHandler:
    """
    Handles file uploads and data loading for CSV files.
    """

    ALLOWED_EXTENSIONS = {'csv'}

    @staticmethod
    def allowed_file(filename: str) -> bool:
        """
        Check if the file extension is allowed.

        Args:
            filename (str): Name of the file

        Returns:
            bool: True if allowed, False otherwise
        """
        return '.' in filename and filename.rsplit('.', 1)[1].lower() in FileHandler.ALLOWED_EXTENSIONS

    @staticmethod
    def load_data(file_content: bytes) -> Optional[List[Dict[str, Any]]]:
        """
        Load data from CSV file content.

        Args:
            file_content (bytes): File content as bytes

        Returns:
            List[Dict] or None: Loaded data or None if error
        """
        try:
            # Decode bytes to string
            content = file_content.decode('utf-8')

            # Parse CSV
            csv_reader = csv.DictReader(io.StringIO(content))
            data = []

            for row in csv_reader:
                # Convert numeric strings to numbers where possible
                processed_row = {}
                for key, value in row.items():
                    # Try to convert to number
                    try:
                        # Check if it's a number
                        if '.' in value:
                            processed_row[key] = float(value)
                        else:
                            processed_row[key] = int(value)
                    except ValueError:
                        processed_row[key] = value
                data.append(processed_row)

            return data

        except Exception as e:
            print(f"Error loading file: {e}")
            return None

    @staticmethod
    def save_uploaded_file(file, filename: str) -> bytes:
        """
        Get file content as bytes.

        Args:
            file: Uploaded file object
            filename (str): Name to save as

        Returns:
            bytes: File content
        """
        return file.file.read()