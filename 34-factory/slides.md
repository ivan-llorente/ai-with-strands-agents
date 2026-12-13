---
marp: true
paginate: true
---

# Would you accept the automated patch?

Judge an automated patch using independent evidence.

<!-- The dashboard team proposes changing the fallback from zero to unknown. The payments case passes. An inventory engineer then reports that a genuinely healthy feed also shows unknown. How could both outcomes come from the same fix? -->

---

# Replay boundary cases

A software factory can turn an issue into a candidate change and run tests. Independent acceptance criteria must come from the reviewer. Truthiness groups zero and missing values in many languages. An explicit missing-value test preserves zero.

<!-- Who determines completion in the Factory example, and what evidence should remain independent of the author? -->

---

# Reject regression

| Case | Observed result |
|---|---|
| 1 | FAIL missing |
| 2 | FAIL zero |
| 3 | PASS |

A truthiness check treats a valid numeric zero as missing. Check absence explicitly.

<!-- Compare the original fallback, the proposed truthiness patch and the explicit missing-value patch on identical data. Record the failed input for each candidate and review the supplied diff. -->

---

# Review the decision

If the change also updated the expected outputs, how would you recover an independent verdict?

[Read the official section](https://strandsagents.com/blog/introducing-strands-factory/#what-it-does)

<!-- Read candidate.diff and identify the line that changes zero. Use a scratch copy to correct it, then repeat both regression cases without editing the test oracle. Factory is an experimental architecture case study here. This exercise runs no autonomous worker and needs no repository credentials. -->
