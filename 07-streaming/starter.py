import asyncio
import json
import sys
import threading
from strands import Agent, tool
from strands.models import Model

cancel = threading.Event()
observation = None


def progress(*parts):
    if "--final-only" not in sys.argv:
        print(*parts, flush=True)


@tool
async def metrics() -> str:
    """Read checkout metrics with at most two attempts."""
    global observation
    for attempt in (1,):
        progress("READ", attempt)
        slow = "--timeout" in sys.argv or ("--retry" in sys.argv and attempt == 1)
        if "--cancel" in sys.argv:
            asyncio.get_running_loop().call_later(0.01, cancel.set)
        try:
            async with asyncio.timeout(0.15):
                await asyncio.sleep(0.5 if slow else 0.06)
        except TimeoutError:
            progress("TIMEOUT", attempt)
            if cancel.is_set():
                break
            continue
        if not cancel.is_set():
            observation = "4.2% M1"
            return observation
        break
    return "unknown"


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
            progress("REQUEST", name)
            use = {"name": name, "toolUseId": f"call{len(messages)}"}
            yield {"contentBlockStart": {"start": {"toolUse": use}, "contentBlockIndex": 0}}
            delta = {"toolUse": {"input": json.dumps(args)}}
            yield {"contentBlockDelta": {"delta": delta, "contentBlockIndex": 0}}
        else:
            for part in ("Checkout", "lookup", "finished."):
                await asyncio.sleep(0.35)
                yield {"contentBlockDelta": {"delta": {"text": part + " "}, "contentBlockIndex": 0}}
        yield {"contentBlockStop": {"contentBlockIndex": 0}}
        yield {"messageStop": {"stopReason": "tool_use" if step else "end_turn"}}


async def main():
    agent = Agent(model=ScriptedModel([("metrics", {})]), tools=[metrics], callback_handler=None)
    async for event in agent.stream_async("Check checkout", cancel_signal=cancel, limits={"turns": 2}):
        if "data" in event:
            pass  # TODO 1: show this fragment through progress()
        if "result" in event:
            progress("STOP", event["result"].stop_reason)
    if cancel.is_set():
        print("CANCELLED")
    elif True:  # TODO 2: require evidence
        print("VERIFIED", observation)
    else:
        print("UNKNOWN metrics unavailable")


try:
    asyncio.run(main())
except KeyboardInterrupt:
    print("CANCELLED")
