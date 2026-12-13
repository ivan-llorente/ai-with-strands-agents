import fs from "node:fs";
export const dirs = fs
  .readdirSync("..")
  .filter((f) => /^\d\d-/.test(f) && fs.existsSync("../" + f + "/README.md"))
  .sort();
if (dirs.length !== 51 || dirs.some((dir, index) => parseInt(dir) !== index))
  throw Error("Expected orientation and lessons 01–50");
export const root = "https://github.com/ivan-llorente/ai-with-strands-agents/";
export const files = dirs
  .map((f) => f + "/README.md")
  .concat([
    "SETUP.md",
    ...fs
      .readdirSync("../extras", { recursive: true })
      .map((f) => f.replaceAll("\\", "/"))
      .filter((f) => f.endsWith("README.md"))
      .sort((a, b) =>
        a === "README.md" ? -1 : b === "README.md" ? 1 : a.localeCompare(b),
      )
      .map((f) => "extras/" + f),
    "03-agent-loop/lab.md",
    "12-runtime/aws.md",
  ]);
