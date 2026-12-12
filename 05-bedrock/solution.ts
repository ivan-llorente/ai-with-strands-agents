import { BedrockRuntimeClient, ConverseCommand } from "@aws-sdk/client-bedrock-runtime"

const facts: Record<string, string> = { M1: "4.2% errors", D1: "08:55 UTC deployment" }
if (process.argv.includes("--omit")) delete facts.D1
const prompt = 'Return only JSON with keys observations and cause. ' +
  'Copy the following entire ID-to-text object into observations. ' +
  'Use the string "unknown" for cause. Evidence: ' + JSON.stringify(facts)

function validate(raw: string): boolean {
  try {
    const report = JSON.parse(raw)
    const observed = report.observations
    return Object.keys(report).length === 2 && report.cause === "unknown" &&
      Object.keys(observed).length === Object.keys(facts).length &&
      Object.entries(facts).every(([id, value]) => observed[id] === value)
  } catch {
    return false
  }
}

// A synthetic draft keeps D1 even if the request omitted it.
let raw = '{"observations":{"M1":"4.2% errors","D1":"08:55 UTC deployment"},"cause":"unknown"}'
if (process.argv.includes("--live")) {
  const { MODEL_ID: modelId, AWS_REGION: region } = process.env
  if (!modelId || !region) throw new Error("Set MODEL_ID and AWS_REGION")
  const client = new BedrockRuntimeClient({ region })
  const response = await client.send(new ConverseCommand({
    modelId, messages: [{ role: "user", content: [{ text: prompt }] }],
    inferenceConfig: { maxTokens: 160 }
  }))
  console.log("USAGE", response.usage)
  if (response.stopReason !== "end_turn") throw new Error("REJECT incomplete turn")
  raw = response.output?.message?.content?.map(block => block.text ?? "").join("") ?? ""
}
console.log("INPUT", prompt)
console.log("DRAFT", raw)
console.log(validate(raw) ? "ACCEPT" : "REJECT")
