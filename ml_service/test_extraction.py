import asyncio
from models import ExtractedItem
from llm_extractor import extract_items_from_text
from normalizer import normalize_item_name

def test_mock_pipeline():
    # Mock OCR output simulating a grocery receipt
    mock_ocr = """
    WHOLE FOODS MARKET
    Austin, TX
    
    1  Organic Grass-Fed Ground Beef 85% Lean      $8.99
    2  Horizon Organic Whole Milk                  $4.50
    1  Farm-Raised Atlantic Salmon                 $12.99
    3  Fuji Apples                                 $2.10
    
    TOTAL                                       $28.58
    """
    
    print("--- 1. Raw OCR Input ---")
    print(mock_ocr.strip())
    
    print("\n--- 2. LLM Extraction ---")
    extracted = extract_items_from_text(mock_ocr)
    
    for item in extracted:
        print(f"Name: {item.name} | Qty: {item.quantity}")
        
    print("\n--- 3. Normalization ---")
    for item in extracted:
        clean_name = normalize_item_name(item.name)
        print(f"Original: '{item.name}' -> Cleaned: '{clean_name}'")

if __name__ == "__main__":
    print("Testing ML Pipeline logic (requires OPENAI_API_KEY to be set in environment)...")
    try:
        test_mock_pipeline()
        print("\nTest completed.")
    except Exception as e:
        print(f"\nTest failed: {e}")
