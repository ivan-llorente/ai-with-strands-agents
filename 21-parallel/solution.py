import json
import sys
from pathlib import Path

cases = json.loads(Path(__file__).with_name("cases.json").read_text())
x = cases[int(sys.argv[1]) - 1]

import asyncio
import time

async def read(name):
    await asyncio.sleep(x["delay"][name] / 1000)
    return name

async def main():
    names = [s for s in ("M1","D1") if s in x["delay"]][:max(0,x["limit"])]
    start = time.perf_counter()
    sequential = [await read(s) for s in names]
    middle = time.perf_counter()
    parallel = await asyncio.gather(*(read(s) for s in names))
    print("seconds", middle-start, time.perf_counter()-middle, file=sys.stderr)
    assert parallel == sequential
    print(" ".join(parallel) or "STOP")

asyncio.run(main())
