from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv

from models import ExtractionResponse, ExtractedItem
from ocr_service import perform_ocr_on_image
from llm_extractor import extract_items_from_text
from normalizer import normalize_item_name

# Load environment variables
load_dotenv()

app = FastAPI(title="AI Carbon Receipt - ML Extraction API")

# Add CORS middleware to allow the backend or frontend to call it directly
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
async def health_check():
    return {"status": "healthy"}

@app.post("/api/v1/extract", response_model=ExtractionResponse)
async def extract_receipt(file: UploadFile = File(...)):
    """
    Endpoint to receive a receipt image, perform OCR, and extract structured items.
    """
    if not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="File must be an image.")
        
    try:
        # Read the image file into memory
        image_bytes = await file.read()
        
        # 1. Perform OCR
        raw_text = perform_ocr_on_image(image_bytes)
        
        if not raw_text:
            raise HTTPException(status_code=400, detail="No text could be extracted from the image.")
            
        # 2. Extract structured data via LLM
        extracted_items = extract_items_from_text(raw_text)
        
        # 3. Clean and normalize the extracted items
        normalized_items = []
        for item in extracted_items:
            clean_name = normalize_item_name(item.name)
            # Only add items that aren't empty after normalization
            if clean_name:
                normalized_items.append(ExtractedItem(
                    name=clean_name,
                    quantity=item.quantity
                ))
                
        return ExtractionResponse(items=normalized_items)

    except HTTPException as he:
        # Re-raise HTTP exceptions to maintain status codes
        raise he
    except Exception as e:
        print(f"General Extraction Error: {e}")
        raise HTTPException(status_code=500, detail="An error occurred during extraction processing.")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
