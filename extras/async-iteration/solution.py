import asyncio


async def updates():
    yield "Checking"
    await asyncio.sleep(0.5)
    yield "Reading received"


async def main():
    async for message in updates():
        print(message, flush=True)


asyncio.run(main())
