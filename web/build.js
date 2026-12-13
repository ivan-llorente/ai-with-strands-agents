import { build } from "esbuild";
import fs from "node:fs";
import { posix as path } from "node:path";
import { marked } from "marked";
const out = process.env.ACADEMY_LOCAL ? "local-dist/" : "dist/";
fs.mkdirSync(out, { recursive: true });
for (const f of [
  "index.html",
  "style.css",

  "node_modules/lucide/dist/umd/lucide.min.js",
  "node_modules/mermaid/dist/mermaid.min.js",
  "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
])
  fs.copyFileSync(f, out + path.basename(f));
const dirs = fs
  .readdirSync("..")
  .filter((f) => /^\d\d-/.test(f) && fs.existsSync("../" + f + "/README.md"))
  .sort();
if (dirs.length !== 51 || dirs.some((dir, index) => parseInt(dir) !== index))
  throw Error("Expected orientation and lessons 01–50");
const root = "https://github.com/ivan-llorente/ai-with-strands-agents/";
const files = dirs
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
fs.copyFileSync("../46-multimodal/dashboard.svg", out + "dashboard.svg");
const pages = files.map((f, i) => {
  const md = fs.readFileSync("../" + f, "utf8").trim();
  const title = md.split("\n")[0].replace(/^# (\d+ · )?/, "");
  const html = marked
    .parse(
      md.slice(md.indexOf("\n")).replaceAll("> [!TIP]", "> **Instructor tip**"),
    )
    .replace(/href="([^"]+)"/g, (all, href) => {
      if (/^\w+:/.test(href)) return all;
      const [file, anchor] = href.split("#");
      const target = file
        ? path.normalize(path.join(path.dirname(f), file))
        : f;
      if (
        target.startsWith("slides/") &&
        target.endsWith(".pdf") &&
        target !== "slides/course.pdf"
      ) {
        const name = path.basename(target);
        fs.copyFileSync("../" + target, out + name);
        return 'href="' + name + '" target="_blank"';
      }
      const j = files.indexOf(target);
      if (j >= 0)
        return 'href="#page/' + j + (anchor ? "/" + anchor : "") + '"';
      return (
        'href="' +
        root +
        "blob/main/" +
        target +
        (anchor ? "#" + anchor : "") +
        '"'
      );
    });
  const pdf = (dirs[i] || path.basename(path.dirname(f))) + ".pdf";
  if (fs.existsSync("../slides/" + pdf))
    fs.copyFileSync("../slides/" + pdf, out + pdf);
  return {
    source: f,
    title,
    html,
    pdf: dirs[i] && fs.existsSync(out + pdf) ? pdf : null,
    lesson: i < dirs.length,
  };
});
fs.writeFileSync(out + "pages.json", JSON.stringify(pages));

const url = process.env.AMPLIFY_BACKEND_URL || "";
const key = process.env.AMPLIFY_BACKEND_PUBLISHABLE_KEY || "";
if (Boolean(url) !== Boolean(key))
  throw Error("Both public Amplify settings are required");
await build({
  entryPoints: ["app.js"],
  bundle: true,
  format: "esm",
  outfile: out + "app.js",
  minify: true,
  define: {
    BACKEND_URL: JSON.stringify(url),
    PUBLIC_KEY: JSON.stringify(key),
    GITHUB_ENABLED: JSON.stringify(process.env.ACADEMY_GITHUB === "true"),
  },
});
