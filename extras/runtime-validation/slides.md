---
marp: true
paginate: true
---

# Would you accept "5" minutes?

Learn to separate runtime validation from service lookup.

The API requires an integer. A model sends a string containing a digit.

**Predict** whether a type annotation alone can reject it at runtime.

<!-- Ask where an external JSON value first enters the program. -->

---

# Two independent decisions

| Request | Schema | Lookup |
|---|---|---|
| checkout, 5 | Pass | Found |
| checkout, "5" | Fail | Skipped |
| catalog, 5 | Pass | Unknown |

A valid service name can still have no matching record.

<!-- Ask the group which outcome could change if the catalog were updated. -->

---

# What happens to an extra key?

Zod’s default object schema strips unknown keys. Pydantic normally ignores them.

To reject them, use [z.strictObject](https://zod.dev/api#zstrictobject) or [extra="forbid"](https://docs.pydantic.dev/latest/concepts/models/#extra-data).

**Transfer question** · If the next tool accepts no arguments, should it reject a supplied service name or silently discard it?

<!-- Discuss how rejecting unexpected input makes a mistaken model request visible. -->
