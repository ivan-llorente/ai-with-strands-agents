import sys
from pathlib import Path
from strands import Agent
from strands.models import Model
from strands.session import SnapshotSessionManager
from strands.storage import LocalFileStorage


class Replay(Model):
    """Report which previous messages the SDK actually supplied."""
    def get_config(self):
        return {"model_id": "classroom"}

    def update_config(self, **kwargs):
        raise NotImplementedError

    def structured_output(self, *args, **kwargs):
        raise NotImplementedError

    async def stream(self, messages, *args, **kwargs):
        prior = [block.get("text") for m in messages[:-1] for block in m["content"]]
        print("PRIOR", note if note in prior else "empty")
        yield {"messageStart": {"role": "assistant"}}
        yield {"contentBlockDelta": {"delta": {"text": "OK"}, "contentBlockIndex": 0}}
        yield {"contentBlockStop": {"contentBlockIndex": 0}}
        yield {"messageStop": {"stopReason": "end_turn"}}


note = "M1 4.2% | R1 investigate"
actor = "bea" if "--bea" in sys.argv else "alex"
incident = "b" if "--b" in sys.argv else "a"
root = Path(".course-state/python")
root.mkdir(parents=True, exist_ok=True)
preference = root / f"{actor}.txt"
if "--save" in sys.argv:
    preference.write_text("bullets", encoding="utf-8")
if "--forget" in sys.argv:
    preference.unlink(missing_ok=True)
print("FORMAT", preference.read_text(encoding="utf-8") if preference.exists() else "default")
key = f"{actor}-{incident}"
session = SnapshotSessionManager(session_id=key, storage=LocalFileStorage(str(root.resolve())))
agent = Agent(model=Replay(), session_manager=session, callback_handler=None)
agent(note if "--save" in sys.argv else "Resume")
print("SAVED", key)
