from pydantic import BaseModel, ConfigDict, Field, ValidationError


class Query(BaseModel):
    model_config = ConfigDict(strict=True, extra="forbid")
    service: str = Field(min_length=1)
    minutes: int = Field(ge=1, le=60)


def lookup(query: Query) -> str:
    return "FOUND" if query.service == "checkout" else "UNKNOWN"


inputs = [
    {"service": "checkout", "minutes": 5},
    {"service": "checkout", "minutes": "5"},
    {"service": "checkout", "minutes": 0},
    {"service": "checkout", "minutes": 5, "extra": True},
    {"service": "catalog", "minutes": 5},
]
for item in inputs:
    try:
        query = Query.model_validate(item)
    except ValidationError as error:
        print("INVALID", error.errors()[0]["loc"][0])
    else:
        print(lookup(query))
