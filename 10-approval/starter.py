import json
import sys
from strands import Agent, tool
from strands.hooks import BeforeToolCallEvent
from strands.models import Model

tickets = {}
role = "lead" if "--lead" in sys.argv else "viewer"
preview = "Investigate checkout M1 under R1"
print("PREVIEW", preview)
approved = False
if role == "lead":
    try:
        approved = input("Type yes to approve this draft: ").strip() == "yes"
    except EOFError:
        pass
    print()


def allowed(title):
    return False  # TODO: check role, decision and exact draft


def gate(event: BeforeToolCallEvent):
    if event.tool_use["name"] == "submit_ticket":
        title = event.tool_use["input"].get("title")
        if not allowed(title):
            event.cancel_tool = "No matching approval"
            print("AUDIT denied", role)
        else:
            print("AUDIT allowed", role)


@tool
def submit_ticket(title: str) -> str:
    """Create one simulated investigation ticket for the approved title."""
    if not allowed(title):
        return "denied"
    key = "incident-a:investigate:v1"
    if key in tickets:
        print("REUSED", tickets[key])
    else:
        tickets[key] = "T-1"
        print("CREATED", tickets[key])
    return tickets[key]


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


title = "Different action" if "--changed" in sys.argv else preview
plan = [("submit_ticket", {"title": title})] * 2
agent = Agent(model=ScriptedModel(plan), tools=[submit_ticket], callback_handler=None)
agent.add_hook(gate)
agent("Open an investigation ticket", limits={"turns": 3})
print("COUNT", len(tickets))
