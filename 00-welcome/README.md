# 00 · Meet the incident team

**Orientation · 10 minutes · No installation required**

## Welcome to the Checkout Reliability team

Your team keeps checkout running so customers can place orders. Incidents are frequent, and the team has spotted a recurring delay. At each shift change, engineers spend time reconstructing what their colleagues already checked. Error counts live on a dashboard, release times in a separate log and decisions in a busy chat channel.

**Your project is to build an incident assistant** that gives the next shift a short handover. It should summarize what the team has observed, cite the records and flag open questions. The incident lead decides whether to restore the previous version of the software.

At 09:15 UTC, a teammate reports that checkout errors are rising and asks whether the latest release caused them. Before we automate the handover, you’ll write one yourself. That gives you a standard for judging the assistant’s work later.

## Learning goal

Learn to distinguish observations, interpretations and unsupported claims when evaluating text produced by a generative AI system.

## What you will learn

- Separate a reported symptom from a recorded observation.
- Show a teammate where to verify each claim.
- Recognize when the available evidence cannot establish a cause.

> [!TIP]
> In this section we’ll read a handover the way an engineer reviews a change. For each claim, ask “Which record supports that?” Keep a list of claims you cannot verify. We’ll use that list to decide what our assistant should look up.

## Exercise outcome

Write a two-sentence handover for the incoming engineer. Cite the incident records and identify one question the team still needs to answer.

A checkout request is an attempt to place an order. We count a request as failed when the service returns an error.

## What the team knows

The short codes in parentheses are the labels you’ll see in the sample files and program output. Use them to trace a statement back to its source.

| Source | What it tells you |
|---|---|
| Deployment log (D1) | At 08:55 UTC the team released a new checkout version. |
| Checkout metrics (M1) | At 09:10 UTC the last 1,000 checkout requests included 42 errors. |
| Checkout runbook (R1) | Investigate if the error rate exceeds 2%. Only an incident lead can approve restoring the previous version, called a rollback. |
| Payments dashboard | No current reading is available. |

**First exercise.** Write two sentences for the next shift. Include a measurement, one uncertainty and a next step. Keep your draft for lesson 03. If working in pairs, swap drafts and ask for the source of each claim.

<details>
<summary>Worked example · an evidence-based handover</summary>

The checkout metrics (M1) show 42 failures in 1,000 requests, above the 2% threshold in the runbook (R1). The deployment log (D1) shows the release came first, but the cause is unknown, so compare failures by version before recommending a rollback.

We cannot tell whether payments is healthy. We also lack an earlier measurement to confirm that the checkout error rate is rising. The opening report is a claim to investigate.

</details>

## Where generative AI fits

A conventional program can apply a formula to the counts. Generative AI can draft a handover in everyday language. A **foundation model** learns broad patterns during training and can perform many tasks. A **large language model** (LLM) is a model that works with language.

When the application sends instructions and evidence to a model, that input forms a **prompt**. During **inference**, the model generates a response one small unit of text, or **token**, at a time. A fluent sentence can include a plausible detail that no record supports. Engineers call this a hallucination.

Read [grounding and relevance scores](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-contextual-grounding-check.html#guardrails-contextual-grounding-scores). A reply can address the right question and still invent an answer. Try spotting one here. “The release broke checkout, but payments is operating normally.” Which two claims would you remove? Check the deployment log (D1) and the payments dashboard.

<details>
<summary>Worked example · review the two claims</summary>

The deployment log (D1) tells us when the release happened. It cannot tell us why requests failed. The payments feed is missing, so we also have no evidence of normal operation. A defensible rewrite is “Checkout errors followed the deployment. Payments health is unknown.”

</details>

Read the **Foundation model**, **Inference** and **Token** entries in [Amazon Bedrock’s key terminology](https://docs.aws.amazon.com/bedrock/latest/userguide/key-definitions.html#key-definitions). Next read [What is a prompt?](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-engineering-guidelines.html#what-is-a-prompt) and identify which part of this exercise you would send to a model and which part you would check afterward.

## How the project grows

First, write code to measure the error rate. Then use that measurement to check a generated report. Once the application can look up more evidence, explore how a model chooses what to request. Strands supplies software for that decision process. Amazon Bedrock AgentCore provides services for running and managing the application.

Choose **Python** if you want to start with short scripts, or **TypeScript** if you want to work in the JavaScript ecosystem. Both tracks use the same incident records. You only need one.

## Completion checklist

- [ ] I can explain why a single reading cannot establish a trend.
- [ ] My handover cites the measurement and the investigation rule.
- [ ] I identify one unknown and propose a check that could resolve it.

Keep your two sentences. You will compare them with the evidence gathered by the simulated agent in lesson 03.

[Next · Set up your development environment](../01-first-program/README.md)
