"""A scripted stand-in for a model, with a separate host loop."""
import sys


def metrics(missing):
    return "unknown" if missing else f"{100 * 42 / 1000:.1f}% (M1)"


def choose(history):
    if "metrics" not in history:
        return "metrics"
    if history["metrics"] == "unknown":
        return "Health unknown. Restore the metrics feed."
    if "deployments" not in history:
        return "deployments"
    return "Investigate. Cause unknown. No rollback authorized."


def run(missing=False, budget=2):
    tools = {"metrics": lambda: metrics(missing), "deployments": lambda: "08:55 UTC (D1)"}
    history = {}
    calls = 0
    while True:
        action = choose(history)
        if action not in tools:
            print("ANSWER", action)
            return
        print("REQUEST", action)
        if calls >= budget:
            print("STOP tool budget reached")
            return
        calls += 1
        history[action] = tools[action]()
        print("RESULT", history[action])


if __name__ == "__main__":
    run("--missing" in sys.argv, 1 if "--limit" in sys.argv else 2)
