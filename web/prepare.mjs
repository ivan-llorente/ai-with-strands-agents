import fs from "node:fs";
import path from "node:path/posix";
import { unified } from "unified";
import parse from "remark-parse";
import gfm from "remark-gfm";
import rehype from "remark-rehype";
import raw from "rehype-raw";
import slug from "rehype-slug";
import stringify from "rehype-stringify";
import shiki from "@shikijs/rehype";
import { visit } from "unist-util-visit";
import { toString } from "hast-util-to-string";
import { files, dirs, root } from "./lib/files.mjs";
import { strands, motif, wave } from "./lib/art.mjs";
import { z } from "zod";
for (const dir of ["public", "generated"])
  fs.mkdirSync(dir, { recursive: true });
for (const file of [
  "../01-first-program/checkout-rate.webp",
  "../46-multimodal/dashboard.svg",
  "node_modules/mermaid/dist/mermaid.min.js",
  "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
])
  fs.copyFileSync(file, "public/" + path.basename(file));
fs.writeFileSync("public/strands.svg", strands());
fs.writeFileSync("public/wave.svg", wave());
for (let i = 0; i < 4; i++)
  fs.writeFileSync(
    "public/project" + i + ".svg",
    motif(i).replace(
      "currentColor",
      ["#53edce", "#79adff", "#ca9eff", "#ffb281"][i],
    ),
  );
const project = "/projects/incident-assistant";
const pages = files.map((source, i) => {
  const lesson = i < dirs.length;
  const id = lesson
    ? source.slice(0, 2)
    : ({
        "SETUP.md": "setup",
        "extras/README.md": "languages",
        "03-agent-loop/lab.md": "agent-loop-lab",
        "12-runtime/aws.md": "runtime-aws",
      }[source] ?? source.split("/")[1]);
  const url = lesson ? project + "/lessons/" + id : "/resources/" + id;
  const pdf = source.split("/")[0] + ".pdf";
  const hasPdf = lesson && fs.existsSync("../slides/" + pdf);
  if (hasPdf) fs.copyFileSync("../slides/" + pdf, "public/" + pdf);
  return { source, id, url, lesson, pdf: hasPdf ? "/" + pdf : null };
});
if (new Set(pages.map((p) => p.url)).size !== files.length)
  throw Error("Duplicate route");
const index = [],
  texts = [];
for (const page of pages) {
  const md = fs.readFileSync("../" + page.source, "utf8").trim();
  const title = z
    .string()
    .min(1)
    .parse(md.split("\n")[0].replace(/^# (\d+ · )?/, ""));
  const toc = [];
  let search = "";
  // Raw HTML is limited to the reviewed Markdown in the course repository.
  const html = String(
    await unified()
      .use(parse)
      .use(gfm)
      .use(rehype, { allowDangerousHtml: true })
      .use(raw)
      .use(slug)
      .use(() => (tree) => {
        search = toString(tree).replace(/\s+/g, " ");
        visit(tree, "element", (node) => {
          const props = node.properties;
          if (node.tagName === "img" && props.src === "header.webp") {
            if (!props.alt?.trim()) throw Error("Describe the illustration in " + page.source);
            const image = path.join(path.dirname(page.source), "header.webp");
            fs.mkdirSync("public/headers", { recursive: true });
            props.src = "/headers/" + page.id + ".webp";
            fs.copyFileSync("../" + image, "public" + props.src);
          }
          if (node.tagName === "h2")
            toc.push({ id: props.id, text: toString(node) });
          if (
            node.tagName === "pre" &&
            node.children[0]?.properties?.className?.includes(
              "language-mermaid",
            )
          ) {
            node.tagName = "div";
            node.properties = { className: ["mermaid"] };
            node.children = [{ type: "text", value: toString(node) }];
          }
          if (
            node.tagName === "img" &&
            ["dashboard.svg", "checkout-rate.webp"].includes(props.src)
          )
            props.src = "/" + props.src;
          if (
            node.tagName === "li" &&
            props.className?.includes("task-list-item")
          ) {
            const [checkbox, ...content] = node.children;
            if (checkbox.tagName !== "input") return;
            node.children = [
              {
                type: "element",
                tagName: "label",
                properties: {},
                children: [
                  checkbox,
                  {
                    type: "element",
                    tagName: "span",
                    properties: {},
                    children: content,
                  },
                ],
              },
            ];
          }
          if (
            node.tagName !== "a" ||
            !props.href ||
            /^(https?:|mailto:|#)/.test(props.href)
          )
            return;
          const [file, anchor] = props.href.split("#");
          const target = path.join(path.dirname(page.source), file);
          const local = pages.find((p) => p.source === target);
          let href = local?.url ?? root + "blob/main/" + target;
          if (
            target.startsWith("slides/") &&
            target.endsWith(".pdf") &&
            target !== "slides/course.pdf"
          ) {
            href = "/" + path.basename(target);
            fs.copyFileSync("../" + target, "public" + href);
            props.target = "_blank";
            props.rel = ["noopener"];
          }
          props.href = href + (anchor ? "#" + anchor : "");
        });
      })
      .use(shiki, {
        theme: "github-dark",
        langs: ["python", "typescript", "bash", "powershell", "json"],
        fallbackLanguage: "text",
        addLanguageClass: true,
      })
      .use(stringify)
      .process(
        md
          .slice(md.indexOf("\n"))
          .replaceAll("> [!TIP]", "> **Instructor tip**"),
      ),
  );
  index.push({ ...page, title });
  fs.writeFileSync(
    "generated/" + page.id + ".json",
    JSON.stringify({ html, toc }),
  );
  texts.push(search);
}
fs.writeFileSync("public/search.json", JSON.stringify(texts));
fs.writeFileSync("generated/index.json", JSON.stringify(index));
console.log("Prepared", index.length, "course pages");
