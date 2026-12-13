import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

from pydantic import BaseModel, ConfigDict, Field, ValidationError

class Claim(BaseModel):
    model_config = ConfigDict(strict=True, extra="forbid")
    source: str
    rate: float = Field(ge=0, le=100)

try:
    claim = Claim.model_validate(x)
    print("ACCEPT" if claim.source == "M1" and claim.rate == 4.2 else "EVIDENCE")
except ValidationError:
    print("SCHEMA")
