export type Extra = {
  title: string;
  description: string;
  python?: string;
  typescript?: string;
  guide?: string;
  docs?: string;
  lessons: string[];
};

export const extras: Extra[] = [
  {
    title: "Python environments with uv",
    description:
      "Check which Python runs your script and when to activate a virtual environment.",
    python: "uv",
    lessons: ["01"],
    guide: "/resources/languages#python-with-uv",
    docs: "https://docs.astral.sh/uv/pip/environments/#using-a-virtual-environment",
  },
  {
    title: "Zod",
    description:
      "Check tool arguments at runtime. Reject a string where the tool needs an integer and infer a TypeScript type from the same rules.",
    typescript: "zod",
    guide: "/resources/runtime-validation#typescript--zod",
    docs: "https://zod.dev/basics#handling-errors",
    lessons: ["06", "07", "08", "19"],
  },
  {
    title: "Pydantic",
    description:
      "Validate a record against a Python model. Use strict mode to catch unexpected types before the lookup runs.",
    python: "pydantic",
    guide: "/resources/runtime-validation#python--pydantic",
    docs: "https://docs.pydantic.dev/latest/concepts/strict_mode/#strict-mode-with-configdict",
    lessons: ["06", "07", "19"],
  },
  {
    title: "Bedrock Runtime",
    description:
      "Send messages to a model using Converse and inspect the response. The stored draft lets you practise without a paid request.",
    python: "boto3",
    typescript: "@aws-sdk/client-bedrock-runtime",
    docs: "https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html#bedrock-runtime_Converse-request-messages",
    lessons: ["05"],
  },
  {
    title: "Strands Agents SDK",
    description:
      "Give an agent read-only tools for metrics and deployment history. Trace which tool it requests and when the application runs it.",
    python: "strands-agents",
    typescript: "@strands-agents/sdk",
    docs: "https://strandsagents.com/docs/user-guide/sdk/tools/custom-tools/#basic-example",
    lessons: ["03", "04", "06", "07", "08", "09", "10", "12", "25"],
  },
  {
    title: "Async iteration",
    description:
      "Follow a progress update from a generator to the screen while the final reading is still pending.",
    python: "yield · async for",
    typescript: "yield · for await",
    guide: "/resources/async-iteration",
    lessons: ["07"],
  },
  {
    title: "Model Context Protocol (MCP)",
    description:
      "Discover and call the runbook lookup in another process. See how the client and server exchange messages.",
    python: "mcp",
    typescript: "@modelcontextprotocol/client · @modelcontextprotocol/server",
    docs: "https://modelcontextprotocol.io/specification/2025-11-25/server/tools#calling-tools",
    lessons: ["08", "13"],
  },
  {
    title: "Local files",
    description:
      "Save a preference, restart the program and read it back. Learn where the program looks for its files.",
    python: "pathlib",
    typescript: "node:fs",
    guide: "/resources/local-files",
    lessons: ["09", "11", "29", "30"],
  },
  {
    title: "Sets and duplicate trials",
    description:
      "Spot a repeated test result even when the report has the expected number of rows.",
    python: "set",
    typescript: "Set",
    guide: "/resources/languages#how-can-i-spot-a-repeated-trial",
    lessons: ["11"],
  },
  {
    title: "Child processes",
    description:
      "Run an agent from a web server and see which state disappears when the child process exits.",
    python: "subprocess",
    typescript: "node:child_process",
    guide: "/resources/languages#why-does-the-agent-run-in-a-child-process",
    lessons: ["12"],
  },
  {
    title: "Strands Harness",
    description:
      "Inspect the tools and memory settings a preconfigured agent starts with before using it for a handover.",
    python: "strands-harness",
    typescript: "@strands-agents/harness",
    docs: "https://strandsagents.com/docs/user-guide/harness/composing-with-sdk/#the-composition-model",
    lessons: ["25"],
  },
  {
    title: "Strands Shell",
    description:
      "Run a bounded log lookup to reproduce the difference between a missing feed and zero errors.",
    python: "strands-shell",
    typescript: "@strands-agents/shell",
    docs: "https://strandsagents.com/docs/user-guide/shell/quickstart/#programmatic-api",
    lessons: ["30"],
  },
  {
    title: "Strands Evals",
    description:
      "Compare a recorded answer with the expected result in Python. Lesson 35 uses direct comparisons for the TypeScript track.",
    python: "strands-agents-evals",
    docs: "https://strandsagents.com/docs/user-guide/evals-sdk/quickstart/#run-your-first-evaluation",
    lessons: ["35"],
  },
];

export const matchesExtra = (entry: Extra, query: string) =>
  [
    entry.title,
    entry.python,
    entry.typescript,
    entry.description,
    ...entry.lessons,
  ]
    .join(" ")
    .toLowerCase()
    .includes(query.trim().toLowerCase());

export const extraId = (entry: Extra) =>
  "extra-" +
  entry.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-$/, "");
