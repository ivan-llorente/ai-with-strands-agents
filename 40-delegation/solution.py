import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

from strands import Agent, tool
from strands.models import Model

class ScriptedModel(Model):
    """Emit one planned tool request per turn, then end the turn."""
    text = "Done"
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
            delta = {"text": self.text}
        yield {"contentBlockDelta": {"delta": delta, "contentBlockIndex": 0}}
        yield {"contentBlockStop": {"contentBlockIndex": 0}}
        yield {"messageStop": {"stopReason": "tool_use" if step else "end_turn"}}


def worker(name, text):
    model = ScriptedModel([])
    model.text = text
    return Agent(name=name, model=model, callback_handler=None)

reviews = []

@tool
def review(rule: str) -> str:
    """Check one runbook ID."""
    reviewer = worker("reviewer", "VERIFIED" if rule == "R1" else "REJECT")
    verdict = str(reviewer(rule)).strip()
    reviews.append(verdict)
    return verdict

plan = [("review", {"rule":x["rule"]})] if x["delegate"] else []
coordinator = Agent(model=ScriptedModel(plan), tools=[review], callback_handler=None)
coordinator("Check the draft", limits={"turns":2})
print(x["rule"], reviews[0] if reviews else "UNCHECKED")
