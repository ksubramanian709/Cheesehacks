import os
import json
from openai import OpenAI
from typing import List, Dict, Any

from models import ExtractedItem

def extract_items_from_text(ocr_text: str) -> List[ExtractedItem]:
    """
    Takes the raw OCR text string and uses an LLM to extract grocery items and quantities.
    Returns a list of ExtractedItem models.
    """
    if not ocr_text.strip():
        return []
        
    # Initialize OpenAI client. Looks for OPENAI_API_KEY environment variable.
    try:
        client = OpenAI()
        
        prompt = f"""
        Extract grocery item names and quantities from the following receipt text. 
        Return ONLY a JSON array of objects, where each object has a 'name' (string) and 'quantity' (number).
        If the quantity is not clearly specified, assume it is 1.0.
        Output ONLY valid JSON, do not include markdown formatting or other text.
        
        --- RECEIPT TEXT ---
        {ocr_text}
        """
        
        response = client.chat.completions.create(
            model="gpt-4o-mini", # Using a fast, lightweight model for processing
            messages=[
                {"role": "system", "content": "You are a helpful assistant that strictly extracts data into JSON arrays."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.0
        )
        
        response_content = response.choices[0].message.content.strip()
        
        # Clean up any potential markdown formatting the LLM might have ignored instructions on
        if response_content.startswith("```json"):
            response_content = response_content[7:]
        if response_content.endswith("```"):
            response_content = response_content[:-3]
            
        items_json = json.loads(response_content)
        
        extracted_items = []
        for item in items_json:
            extracted_items.append(ExtractedItem(
                name=item.get("name", "Unknown Item"),
                quantity=float(item.get("quantity", 1.0))
            ))
            
        return extracted_items
        
    except Exception as e:
        print(f"LLM Extraction Error: {e}")
        return []
