from google.cloud import vision
import os

def perform_ocr_on_image(image_bytes: bytes) -> str:
    """
    Takes raw image bytes and uses Google Cloud Vision API to extract text.
    Returns a single string containing all detected text.
    """
    # Initialize the client. It will automatically look for GOOGLE_APPLICATION_CREDENTIALS
    # environment variable set to the path of the service account JSON key.
    try:
        client = vision.ImageAnnotatorClient()
        
        image = vision.Image(content=image_bytes)
        response = client.text_detection(image=image)
        
        if response.error.message:
            raise Exception(f"{response.error.message}")
            
        texts = response.text_annotations
        
        if not texts:
            return ""
            
        # The first element inherently contains the entire parsed text concatenated
        return texts[0].description
        
    except Exception as e:
        print(f"OCR Error: {e}")
        return ""
