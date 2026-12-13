import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

from strands import Agent, tool
from strands.models import Model
from strands.hooks import BeforeToolCallEvent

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
            use = {"name": name, "toolUseId": f"call{len(messages)}"}
            yield {"contentBlockStart": {"start": {"toolUse": use}, "contentBlockIndex": 0}}
            delta = {"toolUse": {"input": json.dumps(args)}}
        else:
            delta = {"text": "End of exercise."}
        yield {"contentBlockDelta": {"delta": delta, "contentBlockIndex": 0}}
        yield {"contentBlockStop": {"contentBlockIndex": 0}}
        yield {"messageStop": {"stopReason": "tool_use" if step else "end_turn"}}


effects = []

@tool
def operation(kind: str) -> str:
    """Record a simulated operation."""
    effects.append(kind)
    return "done"

def gate(event: BeforeToolCallEvent):
    if event.tool_use["input"].get("kind") != "read":
        event.cancel_tool = "read only"

feedback = "REVISE" if x["claim"] == "caused" else "OK"
agent = Agent(model=ScriptedModel([("operation", {"kind":x["tool"]})]),
              tools=[operation], callback_handler=None)
agent.add_hook(gate)
agent(feedback, limits={"turns":2})
print(feedback, len(effects))
