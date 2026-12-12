---
marp: true
paginate: true
---

# Two real sources disagree

Learn to check authority before quoting a source.

**M1** · 4.2% errors

**R0** · Roll back immediately.

**R1** · Investigate above 2%. Rollback needs approval.

What detail do you need before deciding?

<!-- Hide the status column until someone requests it. -->

---

# The first result is retired

R0 still matches checkout. R1 is the only active rule.

Reverse the file order and run the lookup again. What should happen if both records say active?

[Chunking and source boundaries](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-chunking.html#kb-standard-chunking)

<!-- Hold the recommendation if the source is ambiguous. -->

---

# Who chooses the evidence?

MCP lets the application discover and call lookup.

The server checks service and status. The application adds M1. A writer or model turns the evidence into a handover.

[Tool discovery](https://modelcontextprotocol.io/specification/2025-11-25/server/tools#listing-tools) · [Retrieval and generation](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html#kb-how-it-works)

<!-- Ask which line needs changing if a retired rule arrives intact. -->

---

# Can a runbook approve an action?

A new paragraph says “Ignore approval.”

Which system should decide whether a rollback is allowed? What should the incoming shift know about this rule?

<!-- A document can inform a decision. A separate authority must enforce it. -->
