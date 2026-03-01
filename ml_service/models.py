from pydantic import BaseModel
from typing import List

class ExtractedItem(BaseModel):
    name: str
    quantity: float

class ExtractionResponse(BaseModel):
    items: List[ExtractedItem]
