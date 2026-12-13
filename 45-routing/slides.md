---
marp: true
paginate: true
---

# Who should take this request?

Decide when to route a request automatically and when to ask for clarification.

<!-- The remote reviewer now answers reliably. Sending every message there still wastes a turn. Alex asks “check it”. Does that mean fetch the error rate or review the draft? -->

---

# Apply threshold

A router chooses among named destinations. A threshold lets it abstain when its best score is low. These scores are invented for a threshold experiment. A score of 0.9 does not establish a 90% chance of correctness. A high score also grants no permission.

<!-- Which use case fits routing, and what input would you send to Decider v2? -->

---

# Route or clarify

| Case | Observed result |
|---|---|
| 1 | 2 correct 0 ask |
| 2 | 3 correct 1 ask |
| 3 | 1 correct 3 ask |

At 0.7 only the ambiguous request needs clarification. Three examples cannot establish a production threshold.

<!-- For each threshold count exact matches and clarification requests. Route scores at or above the threshold to the proposed destination. Otherwise ask. Never execute the proposal. -->

---

# Review the decision

What cost would you assign to a needless clarification compared with a wrong referral?

[Read the official section](https://strandsagents.com/blog/introducing-strands-decider-v2/#what-can-you-build-with-it)

<!-- Use the Decider example to classify the three texts with your own route descriptions. Record the returned labels. If your interface only provides labels, compare their accuracy directly. Keep authorization at the destination. The replay uses illustrative scores independent of the model. -->
