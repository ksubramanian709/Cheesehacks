# AI Carbon Receipt

This project calculates the carbon footprint of your grocery receipts. It consists of an ML pipeline for extracting data from receipts, a backend engine for calculating the carbon score, and a frontend user interface.

## ML Pipeline (AI Extraction)

The ML pipeline is responsible for taking a receipt image, parsing the text using Optical Character Recognition (OCR), and using an AI model to structure the data into a clean JSON format.

### Features
*   **Google Cloud Vision API:** Extracts raw text from uploaded images.
*   **OpenAI LLM (`gpt-4o-mini`):** Reads the extracted text and outputs a structured list of items and their quantities.
*   **Item Normalization:** Cleans up marketing terms (e.g., "Organic Grass-Fed Beef" becomes "Beef") so the backend carbon engine can easily identify the item.

### Setup and Requirements

1.  **Navigate to the ML directory:**
    ```bash
    cd ml_service
    ```

2.  **Install dependencies:**
    ```bash
    pip install -r requirements.txt
    ```

3.  **Environment Variables (`.env`):**
    Create a `.env` file in the `ml_service` directory and add your API keys:
    ```env
    OPENAI_API_KEY=your_openai_api_key_here
    GOOGLE_APPLICATION_CREDENTIALS=/path/to/your/google_service_account.json
    ```

### How to Run the API

To start the FastAPI server, run this command from inside the `ml_service` directory:
```bash
uvicorn main:app --port 8001 --reload
```

The server will start at `http://localhost:8001`.

### API Endpoints

*   **`GET /health`**: Health check to ensure the service is running.
*   **`POST /api/v1/extract`**: Upload a receipt image to this endpoint. The API will perform OCR, parse the items via the LLM, normalize the names, and return a clean JSON list for the backend.

### Testing Locally

You can run a local test to verify the LLM extraction logic (without needing an image or Google Vision setup). 
*Note: Make sure your `OPENAI_API_KEY` is set.*

```bash
python test_extraction.py
```
