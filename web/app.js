import { landing } from "./landing.js";
import { completed, initialize, attach, resume, saved } from "./profile.js";
await initialize();
if (!navigator.platform.includes("Mac"))
  document.querySelector("kbd").textContent = "Ctrl K";
const pages = await fetch("pages.json", { cache: "no-store" }).then((r) =>
  r.json(),
);
const lessons = pages.filter((p) => p.lesson);
const $ = (s) => document.querySelector(s),
  main = $("main"),
  dialog = $("dialog");
let done = completed();
const icon = (name) => `<i data-lucide="${name}"></i>`;
const num = (i) => String(i).padStart(2, "0");
const groups = [
  [0, "Foundations", "layers"],
  [5, "Building the assistant", "blocks"],
  [11, "Evaluation and deployment", "rocket"],
  [13, "Sharing tools safely", "shield-check"],
  [19, "Context and memory", "brain"],
  [30, "Reproducing defects", "bug"],
  [35, "Testing and reliability", "activity"],
  [40, "Multi-agent systems", "network"],
  [45, "Routing and multimodal input", "audio-lines"],
  [48, "Production readiness", "flag"],
];
const link = (i, body, cls = "") =>
  `<a class="${cls}" href="#page/${i}">${body}</a>`;
const row = (i) =>
  link(
    i,
    `<b>${num(i)}</b>${pages[i].title}${icon(done.has(i) ? "circle-check" : "circle")}`,
    done.has(i) ? "done" : "",
  );
function wave() {
  let lines = "";
  for (let i = 0; i < 64; i++) {
    const t = i / 63;
    lines += `<path d="M-20 ${215 - 150 * t} C140 ${45 + 350 * t} 190 ${395 - 300 * t} 360 ${158 + 46 * t} S565 ${-89 + 440 * t} 810 ${175 - 181 * t}" stroke="hsl(${163 + t * 62} 93% 65%)"/>`;
  }
  return `<svg class="wave" viewBox="0 0 760 330" fill="none" stroke-width="1" preserveAspectRatio="none">${lines}</svg>`;
}
function home() {
  const next = done.size === lessons.length ? -1 : (resume() ?? 0),
    count = done.size;
  main.innerHTML = `<div class="hero">${wave()}<div class="tag">PROJECT 01</div><h1>Incident assistant</h1>
 <p>Build, evaluate, and deploy an AI agent with Strands Agents and Amazon Bedrock AgentCore.</p>
 ${link(Math.max(0, next), (next < 0 ? "Review project" : resume() != null ? "Continue learning" : "Start learning") + icon("arrow-right"), "action")}</div>
 <div class="layout"><div><div class="heading"><h2>Course curriculum</h2><button id="expand">Expand all ${icon("chevrons-up-down")}</button></div>
 ${groups
   .map(([start, name, symbol], g) => {
     const end = Math.min(groups[g + 1]?.[0] ?? lessons.length, lessons.length);
     if (start >= end) return "";
     return `<details class="module" ${(next < 0 ? 0 : next) >= start && next < end ? "open" : ""}><summary><span>${icon(symbol)}</span>${name}<small>${end - start} lessons</small>${icon("chevron-down")}</summary>${lessons
       .slice(start, end)
       .map((_, j) => row(start + j))
       .join("")}</details>`;
   })
   .join("")}</div>
 <aside><section><h3>Your progress</h3><div class="stats"><strong>${Math.round((count / lessons.length) * 100)}%</strong>${count} of ${lessons.length} steps complete</div><progress value="${count}" max="${lessons.length}"></progress></section>
 <section><h3>Project resources</h3>${link(
   pages.findIndex((p) => p.source === "SETUP.md"),
   icon("terminal") + "Environment setup" + icon("chevron-right"),
 )}
 ${link(
   pages.findIndex((p) => p.source === "extras/README.md"),
   icon("book-open") + "Language guides" + icon("chevron-right"),
 )}
 <button id="slides">${icon("presentation")}Lesson slides${icon("chevron-right")}</button></section></aside></div>`;
  $("#expand").onclick = (e) => {
    const open = e.currentTarget.textContent.startsWith("Expand");
    document.querySelectorAll(".module").forEach((m) => (m.open = open));
    $("#expand").innerHTML =
      (open ? "Collapse" : "Expand") + " all " + icon("chevrons-up-down");
    lucide.createIcons();
  };
  $("#slides").onclick = () => show(true);
}
let lib;
function read(i, anchor) {
  const p = pages[i];
  main.innerHTML = `<div class="reader"><article><a href="#project" class="back">${icon("arrow-left")} Incident assistant</a><div class="tag">${p.lesson ? "LESSON " + num(i) : "RESOURCE"}</div><h1>${p.title}</h1>${p.html}
 ${p.lesson ? `<footer><button class="action" id="mark">${icon("check")}${done.has(i) ? "Completed · Undo" : "Mark complete"}</button>${lessons[i + 1] ? link(i + 1, "Next lesson " + icon("arrow-right")) : '<a href="#project">Project overview</a>'}</footer>` : ""}</article>
 <aside><section><h3>On this page</h3><div id="toc"></div>${p.pdf ? `<a href="${p.pdf}" target="_blank">${icon("presentation")}Slides (PDF) ${icon("arrow-up-right")}</a>` : ""}</section></aside></div>`;
  document.querySelectorAll("article :is(h2,h3,h4)").forEach((h) => {
    h.id = h.textContent
      .toLowerCase()
      .replace(/[^\p{L}\d _-]/gu, "")
      .replaceAll(" ", "-");
    if (h.tagName === "H2")
      $("#toc").insertAdjacentHTML(
        "beforeend",
        `<a href="#page/${i}/${h.id}">${h.textContent}</a>`,
      );
  });
  const diagrams = [];
  document.querySelectorAll("pre code").forEach((code) => {
    if (code.className === "language-mermaid") {
      const div = document.createElement("div");
      div.className = "mermaid";
      div.textContent = code.textContent;
      code.parentElement.replaceWith(div);
      if (!lib)
        lib = new Promise((resolve) => {
          const s = document.createElement("script");
          s.src = "mermaid.min.js";
          s.onload = () => {
            mermaid.initialize({ startOnLoad: false, theme: "neutral" });
            resolve();
          };
          document.head.append(s);
        });
      diagrams.push(lib.then(() => mermaid.run({ nodes: [div] })));
    } else {
      const b = document.createElement("button");
      b.textContent = "Copy";
      b.onclick = async () => {
        await navigator.clipboard.writeText(code.textContent);
        b.textContent = "Copied";
      };
      code.parentElement.prepend(b);
    }
  });
  if (p.lesson) attach(i);
  if (anchor) {
    const el = document.getElementById(anchor);
    el?.closest("details")?.setAttribute("open", "");
    el?.scrollIntoView();
    if (lib)
      lib
        .then(() => Promise.allSettled(diagrams))
        .then(() => el?.scrollIntoView());
  }
}
function render() {
  done = completed();
  dialog.close();
  $("#projects").open = false;
  const [, id, anchor] = location.hash.split("/");
  window.scrollTo(0, 0);
  if (/^\d+$/.test(id) && pages[id]) read(+id, anchor);
  else if (location.hash === "#project") home();
  else landing(main, icon, resume(), done.size);
  document.title =
    (pages[id]?.title ||
      (location.hash === "#project"
        ? "Incident assistant"
        : "Learn to build AI agents")) + " · Strands Academy";
  lucide.createIcons();
}
function show(pdf = false) {
  const input = $("dialog input");
  input.value = "";
  input.placeholder = pdf
    ? "Find lesson slides"
    : "Search lessons and resources";
  input.oninput = () => {
    $("dialog div").innerHTML =
      pages
        .map((p, i) => {
          if (
            (pdf && !p.pdf) ||
            !(p.title + " " + num(i) + " " + p.html.replace(/<[^>]+>/g, ""))
              .toLowerCase()
              .includes(input.value.toLowerCase())
          )
            return "";
          const title = (p.lesson ? num(i) + " · " : "") + p.title;
          return pdf
            ? `<a href="${p.pdf}" target="_blank">${title} ↗</a>`
            : link(i, title);
        })
        .join("") || "<p>No results</p>";
  };
  input.oninput();
  dialog.showModal();
  input.focus();
}
$("#search").onclick = () => show();
document.onclick = (e) => {
  if (!e.target.closest("#projects") || e.target.closest("a"))
    $("#projects").open = false;
  if (e.target === dialog || e.target.closest("a")) dialog.close();
};
document.onkeydown = (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === "k") {
    e.preventDefault();
    show();
  }
};
window.onhashchange = async () => {
  await saved();
  render();
};
render();
