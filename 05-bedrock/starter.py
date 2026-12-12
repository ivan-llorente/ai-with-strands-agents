import json
import os
import sys
import boto3

facts = {"M1": "4.2% errors", "D1": "08:55 UTC deployment"}
if "--omit" in sys.argv:
    del facts["D1"]

prompt = (
    'Return only JSON with keys observations and cause. '
    'Copy the following entire ID-to-text object into observations. '
    'Use the string "unknown" for cause. Evidence: ' + json.dumps(facts)
)


def validate(raw):
    try:
        report = json.loads(raw)
    except json.JSONDecodeError:
        return False
    return False  # TODO: compare the parsed report with the evidence.

if "--live" in sys.argv:
    client = boto3.client("bedrock-runtime", region_name=os.environ["AWS_REGION"])
    response = client.converse(
        modelId=os.environ["MODEL_ID"],
        messages=[{"role": "user", "content": [{"text": prompt}]}],
        inferenceConfig={"maxTokens": 160},
    )
    print("USAGE", response["usage"])
    if response["stopReason"] != "end_turn":
        sys.exit("REJECT incomplete turn")
    blocks = response["output"]["message"]["content"]
    raw = "".join(block.get("text", "") for block in blocks)
else:
    # A synthetic draft keeps D1 even if the request omitted it.
    raw = '{"observations":{"M1":"4.2% errors","D1":"08:55 UTC deployment"},"cause":"unknown"}'

print("INPUT", prompt)
print("DRAFT", raw)
print("ACCEPT" if validate(raw) else "REJECT")
