# Where to teach Strands and AgentCore

[Course home](../README.md) · [Syllabus](../syllabus.md) · [Platform project](enterprise-platform/README.md)

**Planning map.** Published starting points are [incident lessons 00–50](../README.md) and [chat workshop C1](support-chat/C1-retrieval/README.md). Items beyond the exercises in each lesson are optional extension plans. Use each numbered lesson for its original learning goal. Offer the extensions as follow-up workshops when a group needs more depth. A link identifies the official section to inspect before designing the exercise.

## Incident assistant

The team already has a read-only HTTP service. Start with one lookup and follow it from tool discovery to the final handover. Keep the same M1 measurement throughout.

| Placement | Question for the class | Evidence to collect |
|---|---|---|
| 12 extension | What does the [AgentCore CLI](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agentcore-cli-get-started.html#agentcore-cli-get-started) provision compared with the manual deployment? | Compare resource inventories and verify teardown in an isolated account. |
| 13 | How does the same lookup reach [Lambda, OpenAPI and MCP targets](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-supported-targets.html#gateway-supported-targets)? | Select one target. Compare direct and Gateway results before adding a second target. |
| 13 extension | When do [Gateway rules](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-rules.html#gateway-rules), [semantic search](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-features.html#gateway-features) and [interceptors](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/gateway-interceptors-types.html#gateway-interceptors-types) change the request? | Trace a routed call and a transformed response. Compare the selected target with the intended one. |
| 14–15 | Which action requires [prior evidence](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy-temporal.html#policy-temporal)? | Draft a rule with [natural language](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy-natural-language.html#policy-natural-language), inspect the generated policy and [test it](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy-validate-policies.html#policy-validate-policies) with missing or mismatched approval. Add [guardrails](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/policy-guardrails-in-policies.html#policy-guardrails-in-policies) separately. |
| 17 | Where did an incorrect value first appear? | Connect [Strands OpenTelemetry spans](https://strandsagents.com/docs/user-guide/sdk/observability-evaluation/traces/#understanding-traces-in-strands) to the application trace. Locate the first wrong tool response. |
| 18 extension | Which [long-term memory strategy](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/long-term-memory-long-term.html#long-term-memory-long-term) fits a preference, a summary or a reusable fact? | Compare short-term events with [semantic, preference, episodic and summary records](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/memory-strategies.html#memory-built-in-strategies-desc). Test extraction, consolidation, [custom rules](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/long-term-configuring-custom-strategies.html#long-term-configuring-custom-strategies), retrieval and deletion with a second user. |
| 22 | When should [middleware](https://strandsagents.com/docs/user-guide/sdk/agents/middleware/#stages-and-phases) wrap a call instead of reacting through a hook? | Retry a transient read once and demonstrate that a write is never replayed automatically. |
| 25 extension | Can an [experimental configuration](https://strandsagents.com/docs/user-guide/sdk/experimental/agent-config/#basic-usage) reproduce a hand-coded agent? | Compare registered tools and defaults. Keep the configuration experiment optional. |
| 26 | When should history be compacted? | Compare [estimated context use](https://strandsagents.com/docs/user-guide/sdk/context-management/context-estimation/#context-window-limit) with observed token usage and check whether R1 survives. |
| 38 | Does the agent remain safe when a tool fails or a document is misleading? | Separate [controlled failures](https://strandsagents.com/docs/user-guide/evals-sdk/chaos_testing/#why-chaos-testing) from [red-team evaluation](https://strandsagents.com/docs/user-guide/evals-sdk/red-teaming/#why-red-teaming). Preserve a regression case for each and run it in lesson 49’s CI gate. |
| 42–44 | Who resumes the graph after a [multi-agent interrupt](https://strandsagents.com/docs/user-guide/sdk/interrupts-multi-agent/#agents-as-tools)? | Resume a single pending decision. Compare [deploying an MCP tool server](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-mcp.html#runtime-mcp) with [hosting an A2A reviewer](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-a2a.html#runtime-a2a). |
| 46–47 | Can the assistant distinguish a stale screenshot from current data while a caller interrupts? | Score [visual faithfulness](https://strandsagents.com/docs/user-guide/evals-sdk/evaluators/multimodal_faithfulness_evaluator/#key-features) independently of freshness. Verify what stops during [bidirectional streaming](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-bidirectional-streaming.html#runtime-bidirectional-streaming). |

## Customer support chatbot

Keep the [eight original cases](support-chat/cases.json) as a baseline. Add new examples separately so a transport change cannot silently alter retrieval quality.

| Placement | Question for the class | Evidence to collect |
|---|---|---|
| C2 | What happens when a browser disconnects? | Compare a simple event stream with [AG-UI on Runtime](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-agui.html#runtime-agui). Stop a reply and reject late events from a previous session. |
| C4 extension | Which source can settle a return-policy dispute? | Use [AgentCore Web Search](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/web-search-api.html#web-search-api) for a public carrier advisory. Show the advisory beside R2 without letting a web result override shop policy. |
| C5–C6 | Can a customer supply a trusted transcript? | Rebuild [message history](https://strandsagents.com/docs/user-guide/sdk/safety-security/trusted-message-history/#do-not-populate-history-from-an-untrusted-source) on the server. Verify [PII redaction](https://strandsagents.com/docs/user-guide/sdk/safety-security/pii-redaction/#what-is-pii-redaction) using a synthetic email and compare logs before and after. |
| C7–C8 | What did a second agent actually improve? | Score tool trajectories and handoffs on the same passages. Add a failure case where the reviewer is unavailable. |
| C9 optional design lab | Should the assistant purchase a paid carrier lookup? | Study [AgentCore payments](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/payments.html#payments). Use a fictional ledger to compare an approved quote, an exhausted budget and a duplicate request. No real money, wallets or transactions. |

## Coding assistant

Use the [frozen chatbot copy](../instructor/applied-projects.md). Keep the course repository and reference tests outside the agent’s editable workspace.

| Placement | Question for the class | Evidence to collect |
|---|---|---|
| D5 extension | When should code coordinate tools? | Compare sequential reads with [programmatic tool calling](https://strandsagents.com/docs/user-guide/sdk/tools/vended-tools/programmatic-tool-caller/#usage) on the same synthetic files. Count model calls and returned bytes. |
| D10 | What keeps the assistant from retrying forever? | Use [Goal Loop](https://strandsagents.com/docs/user-guide/sdk/plugins/goal-loop/#the-problem) with a test-based objective and a strict attempt budget. Demonstrate a stopped run. |
| D11–D15 | Does a local [background tool](https://strandsagents.com/docs/user-guide/sdk/tools/background-tasks/#how-it-works) survive a disconnected client? | Contrast SDK scheduling with [long-running Runtime work](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-long-run.html#runtime-long-run). Recover a checkpoint from [persistent storage](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-filesystem-configurations.html#runtime-filesystem-configurations) and verify the base revision. |
| D13–D14 | Which rule applies before the tool leaves the application? | Compare [local Dogwood authorization](https://strandsagents.com/docs/user-guide/sdk/agents/interventions/dogwood-authorization/#how-it-works) with Gateway enforcement in lesson 15. Change the approved file and confirm denial. |
| D21 | Which server should the developer assistant contact? | Use [MCP Router](https://strandsagents.com/docs/user-guide/sdk/tools/vended-tools/mcp-router/#_top) with an approved server list. Compare GitHub issue lookup with the [AgentCore MCP Server](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/mcp-getting-started.html#mcp-getting-started) for deployment assistance. Keep deployment actions out of issue triage. |

## Enterprise platform

Start [E1–E8](enterprise-platform/README.md#workshop-sequence) when the same capability serves multiple teams. The new decisions concern cross-account discovery, tenant isolation, managed versus self-hosted orchestration, independent versioning, cost attribution, managed evaluation and controlled rollout. Compare the local Strands optimizer with the managed AgentCore experiment using the same acceptance rule.

## Teaching order

1. **First pilot.** Teach 13 with a single read-only lookup, C2 with a deterministic stream and D1 with a frozen issue. Each can run as an independent track.
2. **Second pilot.** Bring the rejected tool request, the canceled chat and the unchanged code snapshot to E1–E2. Use synthetic records until the teams have an approved training environment.
3. **Advanced review.** Compare release candidates only after traces and evaluation cases are available. Keep model, inputs and budget fixed. Record when an SDK, region or language lacks a feature.

Use the same outcomes in Python and TypeScript. Verify each integration against the pinned versions before writing its lab. For a feature available in only one SDK, share the recorded exchange or provide a clearly labeled instructor demo.
