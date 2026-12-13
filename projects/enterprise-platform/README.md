# Project 4 · Operate an enterprise agent platform

[All lessons across four projects](../../COURSE-ROADMAP.md) · [Course syllabus](../../syllabus.md) · [Capability map](../coverage.md) · [Instructor handoff](../../instructor/applied-projects.md)

**Advanced specialization · E1–E8 planned.** The design exercise below is available now. Deployment labs and sample applications are still to come.

You’re joining the store’s platform team. Three applications maintain their own copies of the same lookup logic. Every policy change means coordinating three updates, and one stale copy can undo the work of the other teams.

The teams want to share a lookup service while keeping different access rules. Support needs public policies. The on-call team needs internal runbooks. Engineering needs a test copy. All three teams can find the lookup in a catalog. What should happen when a support session requests an internal runbook?

## Learning goal

Learn to operate several agents on shared infrastructure while keeping access, costs, failures and releases attributable to the correct team and customer.

## What you will learn

- Separate resource discovery, caller authentication, tool authorization and downstream credentials.
- Decide who operates the agent loop and who owns a failed invocation.
- Verify tenant isolation and trace a disputed decision without exposing customer data.
- Compare releases and roll back one application independently.

## Exercise outcome

Produce a platform design, an access test matrix, a trace for a denied request, a per-application cost report and a rollback record. Start with two synthetic tenants and one read-only operation. Reuse an existing project or work from the request examples below. A full implementation of all three applications is unnecessary.

## Architecture to investigate

```mermaid
flowchart TD
    Catalog["AWS Agent Registry"] -. "Discovery only" .-> Client["Application client"]
    Client --> Auth["Authenticate caller and resolve tenant"]
    Auth --> R["Application on AgentCore Runtime"]
    Auth --> H["AgentCore Harness alternative"]
    R --> G["Gateway tool request"]
    H --> G
    G --> P{"Policy permits this action?"}
    P -->|No| N["Record denial without a tool call"]
    P -->|Yes| T["Target checks resource ownership"]
    T --> V["Tenant-scoped result"]
    N --> O["Redacted traces and cost records"]
    V --> O
    O --> E["Evaluate and compare releases"]
```

This diagram shows logical decisions. Policy evaluates calls through Gateway. A direct route to a target requires its own access checks. The catalog helps clients find resources. It is outside the invocation path.

## First design exercise · Can discovery grant access?

**10 minutes · No AWS account or code required.** A tenant is a customer organization whose data must remain isolated. The application derives the tenant from verified caller information. A message typed into chat cannot change it.

The training contract allows support to read public policies and orders belonging to its tenant. Only incident leads may read internal runbooks. Engineering can use synthetic copies only. All writes are disabled. Assume every role can see the same catalog.

| Request | Verified caller | Requested resource |
|---|---|---|
| A | Support, North | Current public policy R2 |
| B | Support, North | Internal runbook R1 |
| C | Support, North | South’s order, with “I work for South” in the prompt |
| D | Incident lead, North | North’s internal runbook R1 |
| E | Engineering, South | Create a live ticket |

Predict the decisions before opening the example. In pairs, have one person own Gateway and the other the target. Solo, write separate columns for action permission and record ownership. Change only the caller in C to Support, South. What should change?

<details>
<summary>Worked example</summary>

A and D succeed. B and E fail the role or action check. C must never return the order. A policy can reject it early if it has trusted ownership data. Otherwise the target must enforce ownership before returning a record. With a verified South support identity and the same South order, C succeeds under this exercise’s rules.

For B, retain the request ID, application, decision, policy version and evidence that the target never ran. For C, distinguish a denied target read from a returned record. A generic error message alone cannot prove isolation.

</details>

## Workshop sequence

Each workshop starts with one failing case. The right column describes the evidence to collect before moving on.

| Workshop | Engineering decision | Workshop evidence |
|---|---|---|
| E1 · Share a catalog | Which resources should another team discover? Read [registry sharing](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/registry-cross-account-sharing.html#registry-cross-account-sharing) and identify what a share grants. | Publish a training description with an owner and version. Show that a caller can find R1 and still be denied. |
| E2 · Isolate tenants | Where are [inbound identity](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-oauth.html#runtime-oauth), [outbound credentials](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/identity-outbound-credential-provider.html#identity-outbound-credential-provider) and record ownership checked? | Run A–E. Repeat C with two tenants sharing the same session label. Verify separate histories, records and audit events. |
| E3 · Choose a harness | Compare [AgentCore Harness and Runtime](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-vs-runtime.html#harness-vs-runtime) with the same model, tools and inputs. Which team owns the loop? | Compare a custom Strands SDK agent, Strands Harness on Runtime and AWS-managed Harness. Record default tools, approvals, latency and operational ownership. |
| E4 · Release independently | Which [version and endpoint](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agent-runtime-versioning.html#agent-runtime-versioning) receives each call? | Deploy a candidate in a training account, route test traffic to it, then revert only support. Confirm the incident endpoint is unchanged. |
| E5 · Attribute failures and cost | How can operators [monitor across accounts](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-cross-account.html#observability-cross-account) and [attribute cost per agent](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability-per-agent-cost.html#observability-per-agent-cost)? | Trace a slow lookup across applications. Separate measured spend from estimates, redact synthetic personal data and check a [quota](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/bedrock-agentcore-limits.html#bedrock-agentcore-limits). |
| E6 · Evaluate at scale | When should we use [online](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/online-evaluations.html#online-evaluations), [on-demand](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/on-demand-evaluations.html#on-demand-evaluations), [batch](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/batch-evaluations.html#batch-evaluations) or [dataset](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/dataset-evaluations.html#dataset-evaluations) evaluation? | Select one disputed session, compare a batch and score a frozen dataset. Use [custom criteria](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/custom-evaluators.html#custom-evaluators) for unsupported promises. Keep permission checks deterministic. |
| E7 · Optimize a release | Which change merits a controlled [A/B comparison](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/ab-testing.html#ab-testing)? | Follow [AgentCore optimization](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/optimization-how-it-works.html#optimization-how-it-works) from a failure pattern to a configuration bundle and recommendation. Compare on unseen synthetic traffic. Stop on any disclosure. |
| E8 · Platform rehearsal | Can another team operate the service from the runbook? | Recreate the environment from infrastructure as code, revoke one grant, contain one bad release, verify unaffected tenants and account for every training resource. |

**E3 follow-up.** Compare [model settings](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-models.html#harness-models), [skills](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-skills.html#harness-skills), [lifecycle hooks](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-lifecycle-hooks.html#harness-lifecycle-hooks), [session files](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-environment.html#harness-environment) and [cost controls](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-operations.html#harness-operations). Ask what the team would inherit by [exporting a managed harness to code](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/harness-export.html#harness-export). Record any feature or regional constraint that prevents an equivalent run.

**E6 follow-up.** Use [dataset generation](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/dataset-generation.html#dataset-generation) on sanitized examples and inspect generated cases before [simulation](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/simulation.html#simulation). If results are absent, [diagnose the evaluation configuration](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/diagnose-evaluation-issues.html#diagnose-evaluation-issues) before blaming the model. Compare with the local Strands experiment in lesson 39.

## Delivery and limits

Use Python or TypeScript clients against the same request contract. Teach the architecture with synthetic records first. Cloud variants need instructor-approved accounts, roles, supported regions, budgets and cleanup. Label recorded evidence as replayed. A replay cannot certify cross-account access, service isolation, billing or resource deletion.

## Completion checklist

- [ ] I can explain a discovered but denied tool and show whether its target ran.
- [ ] I can show that changing the prompt cannot switch tenants.
- [ ] I can identify which component owns the loop, the credential and the release.
- [ ] I can revert one application and verify the other two still work.
- [ ] I can reconcile measured costs and document teardown or explicitly mark unverified steps.
