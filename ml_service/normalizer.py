import re

def normalize_item_name(item_name: str) -> str:
    """
    Cleans up the LLM output.
    Removes extraneous adjectives and standardizes naming conventions.
    """
    name = item_name.lower().strip()
    
    # Common marketing terms to strip out
    marketing_terms = [
        "organic", "grass-fed", "free-range", "natural", 
        "100%", "premium", "fresh", "frozen", "canned",
        "lean", "raw", "wild-caught", "farm-raised"
    ]
    
    for term in marketing_terms:
        # replace the term as a whole word
        name = re.sub(rf'\b{term}\b', '', name)
        
    # Remove numbers and % signs (e.g., "85% lean")
    name = re.sub(r'\d+%?', '', name)
    
    # Remove any extra spaces left behind
    name = re.sub(r'\s+', ' ', name).strip()
    
    return name
