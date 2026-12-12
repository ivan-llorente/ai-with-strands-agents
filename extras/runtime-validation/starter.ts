import { z } from "zod"

const Query = z.object({
  service: z.string().min(1),
  minutes: z.number()
})
type QueryInput = z.infer<typeof Query>

function lookup(query: QueryInput) {
  return query.service === "checkout" ? "FOUND" : "UNKNOWN"
}

const inputs: unknown[] = [
  { service: "checkout", minutes: 5 },
  { service: "checkout", minutes: "5" },
  { service: "checkout", minutes: 0 },
  { service: "checkout", minutes: 5, extra: true },
  { service: "catalog", minutes: 5 }
]
for (const input of inputs) {
  const result = Query.safeParse(input)
  if (result.success) console.log(lookup(result.data))
  else console.log("INVALID", result.error.issues[0].path[0] ?? "object")
}
