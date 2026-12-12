import json
import os
import sys
from strands import Agent, tool
from strands.models import BedrockModel, Model


@tool
def metrics(service: str) -> str:
    """Read the current error rate for a named service."""
    errors, requests = (42, 1000) if service == "checkout" else (None, None)
    value = "unknown"
    if requests and errors is not None and 0 <= errors <= requests:
        value = f"{100 * errors / requests:.1f}% M1"
    print("RESULT metrics", value)
    return value


@tool
def deployments(service: str) -> str:
    """Read the latest deployment time for a named service."""
    value = "08:55 UTC D1" if service == "checkout" else "unknown"
    print("RESULT deployments", value)
    return value


class ScriptedModel(Model):
    """Emit one planned tool request per turn, then end the turn."""
    def __init__(self, plan):
        self.plan = iter(plan)

    def get_config(self):
        return {"model_id": "classroom"}

    def update_config(self, **kwargs):
        raise NotImplementedError

    def structured_output(self, *args, **kwargs):
        raise NotImplementedError

    async def stream(self, messages, *args, **kwargs):
        step = next(self.plan, None)
        yield {"messageStart": {"role": "assistant"}}
        if step:
            name, args = step
            print("REQUEST", name)
            use = {"name": name, "toolUseId": f"call{len(messages)}"}
            yield {"contentBlockStart": {"start": {"toolUse": use}, "contentBlockIndex": 0}}
            delta = {"toolUse": {"input": json.dumps(args)}}
        else:
            delta = {"text": "End of exercise."}
        yield {"contentBlockDelta": {"delta": delta, "contentBlockIndex": 0}}
        yield {"contentBlockStop": {"contentBlockIndex": 0}}
        yield {"messageStop": {"stopReason": "tool_use" if step else "end_turn"}}


service = "catalog" if "--unknown" in sys.argv else "checkout"
if "--live" in sys.argv:
    model = BedrockModel(model_id=os.environ["MODEL_ID"], region_name=os.environ["AWS_REGION"])
else:
    model = ScriptedModel([(name, {"service": service}) for name in ("metrics", "deployments")])

agent = Agent(model=model, tools=[metrics, deployments], callback_handler=None)
prompt = f"Look up both error rate and latest deployment for {service}. Cite IDs. Never infer cause."
result = agent(prompt, limits={"turns": 1 if "--limit" in sys.argv else 3})
print("STOP", result.stop_reason)
if result.stop_reason == "end_turn":
    print("DRAFT", str(result))
