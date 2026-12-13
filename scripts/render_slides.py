"""Publish the course's text, code and table Marp slides as linked PDF handouts."""
import re
import shutil
from pathlib import Path

import fitz
from markdown_it import MarkdownIt
from playwright.sync_api import sync_playwright

OUT = Path("slides")
RAW = "https://raw.githubusercontent.com/ivan-llorente/ai-with-strands-agents/main/slides/"
DECKS = [
    ("03-agent-loop", "The agent loop"),
    ("03-agent-loop/framework-sdk-harness.md", "Framework, SDK and harness"),
    ("05-bedrock", "Bedrock Converse"),
    ("06-tools", "Strands tools"),
    ("07-streaming", "Streaming and cancellation"),
    ("08-runbooks", "Runbooks and MCP"),
    ("09-sessions", "Sessions and memory"),
    ("10-approval", "Human approval"),
    ("11-evaluation", "Regression testing"),
    ("12-runtime", "AgentCore Runtime"),
    ("13-gateway", "AgentCore Gateway"),
    ("14-identity", "AgentCore Identity and OAuth"),
    ("15-policy", "AgentCore Policy and Cedar"),
    ("16-registry", "AWS Agent Registry"),
    ("17-observability", "AgentCore Observability"),
    ("18-memory", "AgentCore Memory"),
    ("19-structured", "Structured output"),
    ("20-providers", "Model providers"),
    ("21-parallel", "Parallel tools and discovery"),
    ("22-steering", "Hooks, plugins and steering"),
    ("23-skills", "Skills and standard operating procedures"),
    ("24-interrupts", "Interrupts and resumption"),
    ("25-harness", "Strands Harness and Harness SDK"),
    ("26-context", "Context windows"),
    ("27-retrieval", "Context retrieval and caching"),
    ("28-checkpoints", "Checkpoints and long-term memory"),
    ("29-stash", "Strands Stash"),
    ("30-shell", "Strands Shell"),
    ("31-box", "Strands Box"),
    ("32-box-runtime", "Box on AgentCore Runtime"),
    ("33-browser", "AgentCore Browser and Code Interpreter"),
    ("34-factory", "Strands Factory · experimental case study"),
    ("35-evals", "Strands Evals"),
    ("36-judges", "Model judges and AgentCore Evaluations"),
    ("37-simulation", "User and tool simulation"),
    ("38-resilience", "Guardrails and resilience"),
    ("39-optimization", "Harness optimization"),
    ("40-delegation", "Agents as tools"),
    ("41-workflow", "Workflow"),
    ("42-graph", "Graph"),
    ("43-swarm", "Swarm"),
    ("44-a2a", "Agent-to-Agent protocol (A2A)"),
    ("45-routing", "Strands Decider v2"),
    ("46-multimodal", "Multimodal evidence"),
    ("47-voice", "Bidirectional streaming"),
    ("48-infrastructure", "Infrastructure as code"),
    ("49-delivery", "Continuous delivery, cost and latency"),
    ("50-capstone", "Capstone"),
    ("extras/runtime-validation", "Zod and Pydantic"),
    ("extras/async-iteration", "Async iteration"),
    ("extras/local-files", "Local files"),
    ("projects/support-chat/C1-retrieval", "Support chat · Retrieval"),
]
COLORS = ["#80eed2", "#fcbd88", "#bfb4ff", "#94dbff"]
MD = MarkdownIt("commonmark", {"html": False}).enable("table")
CSS = Path("scripts/slides.css").read_text()


def render(page, index, location, topic):
    source = Path(location)
    if source.is_dir():
        source /= "slides.md"
    name = source.parent.name if source.name == "slides.md" else "03-" + source.stem
    extra = location.startswith("extras/")
    number = chr(65 + sum(d.startswith("extras/") for d, _ in DECKS[:index])) if extra else name[:2]
    kind = "Extra" if extra else "Workshop" if location.startswith("projects/") else "Lesson"
    clean = re.sub(r"<!--.*?-->", "", source.read_text(), flags=re.S)
    blocks = re.split(r"^---[ \t]*$", clean, flags=re.M)[2:]
    title = blocks[0].strip().splitlines()[0].removeprefix("# ")
    html = f"<style>{CSS}</style>"
    for i, block in enumerate(blocks):
        layout = "cover" if i == 0 else "end" if i == len(blocks)-1 else ""
        side = f"<aside><small>{kind}</small>{number}</aside>" if not i else ""
        html += f"""
        <section class="{layout}" style="--accent:{COLORS[(index - 38 if extra or location.startswith("projects/") else index) % len(COLORS)]}">
          <header><span>{topic}</span><span>{kind} {number if i else 'series'}</span></header>
          {side}<main>{MD.render(block)}</main>
          <footer>Strands Agents &amp; Amazon Bedrock AgentCore
          <b>{i+1:02} / {len(blocks):02}</b></footer>
        </section>"""
    page.set_content(html)
    page.evaluate("""async () => {
      await document.fonts.ready
      for (const p of document.querySelectorAll('p'))
        if (p.textContent.endsWith('?')) p.classList.add('question')
      for (const m of document.querySelectorAll('main')) {
        let size = parseInt(getComputedStyle(m).fontSize)
        while (m.offsetHeight > 488 || m.scrollWidth > m.offsetWidth) {
          if (--size < 24) throw Error('Rework crowded slide: ' + m.innerText)
          m.style.fontSize = size + 'px'
        }
      }
    }""")
    pdf = fitz.open(stream=page.pdf(print_background=True, prefer_css_page_size=True), filetype="pdf")
    assert len(pdf) == len(blocks) and all(p.get_text().strip() for p in pdf), name
    assert {a["uri"] for p in pdf for a in p.get_links() if "uri" in a} == set(
        page.locator("a").evaluate_all("links => links.map(a => a.href)")), name
    pdf.set_metadata({"title": topic + " | Strands Agents and AgentCore"})
    pdf.save(OUT / f"{name}.pdf", garbage=4, deflate=True)
    pdf[0].get_pixmap(matrix=fitz.Matrix(.75, .75)).save(OUT / f"previews/{name}.jpg", jpg_quality=93)
    row = (f"| [![{topic}](previews/{name}.jpg)]({name}.pdf) | "
           f"**[{kind} {number} · {topic}]({name}.pdf)**<br>{title}<br><br>"
           f"[Download PDF]({RAW}{name}.pdf) · [Marp source](../{source}) · "
           f"[Reading](../{source.parent}/README.md) |")
    return pdf, f"{number} · {topic}", row


def build():
    (OUT / "previews").mkdir(parents=True, exist_ok=True)
    collection = fitz.open()
    toc = []
    gallery = ["# Teaching slides", "", "[Course home](../README.md) · "
               "[Open all slides](course.pdf) · "
               f"[Download the full PDF with bookmarks]({RAW}course.pdf)", "",
               "Select a cover to preview the slides on GitHub. For a workshop, download the PDF "
               "and open it full screen. The editable Marp files include instructor notes where available.", "",
               "| Preview | Presentation |", "|---|---|"]
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which("chromium"))
        page = browser.new_page(viewport={"width": 1280, "height": 720})
        for i, (location, topic) in enumerate(DECKS):
            pdf, label, row = render(page, i, location, topic)
            toc.append([1, label, len(collection) + 1])
            collection.insert_pdf(pdf)
            gallery.append(row)
        browser.close()
    collection.set_toc(toc)
    collection.set_metadata({"title": "Strands Agents and Amazon Bedrock AgentCore"})
    collection.save(OUT / "course.pdf", garbage=4, deflate=True)
    (OUT / "README.md").write_text("\n".join(gallery) + "\n")


if __name__ == "__main__":
    build()
