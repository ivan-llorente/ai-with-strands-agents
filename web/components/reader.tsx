import { readFileSync } from "node:fs";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Presentation,
  ArrowUpRight,
} from "lucide-react";
import { lessons, project, type Page } from "@/lib/course";
import { LessonTools, Mark } from "./progress";
import { Enhance } from "./enhance";
export function Reader({ page }: { page: Page }) {
  const { html, toc }: { html: string; toc: { id: string; text: string }[] } =
    JSON.parse(readFileSync("generated/" + page.id + ".json", "utf8"));
  const next = lessons[Number(page.id) + 1];
  return (
    <div className="reader">
      <article>
        <Link className="back" href={project}>
          <ArrowLeft /> Incident assistant
        </Link>
        <div className="tag">
          {page.lesson ? "LESSON " + page.id : "RESOURCE"}
        </div>
        <h1>{page.title}</h1>
        {page.lesson && <LessonTools id={page.id} key={page.id} />}
        <div className="reading" dangerouslySetInnerHTML={{ __html: html }} />
        <Enhance key={"diagram-" + page.id} />
        {page.lesson && (
          <footer>
            <Mark id={page.id} />
            {next ? (
              <Link href={next.url}>
                Next lesson <ArrowRight />
              </Link>
            ) : (
              <Link href={project}>Project overview</Link>
            )}
          </footer>
        )}
      </article>
      <aside>
        <section>
          <h3>On this page</h3>
          <div id="toc">
            {toc.map((h) => (
              <a href={"#" + h.id} key={h.id}>
                {h.text}
              </a>
            ))}
          </div>
          {page.pdf && (
            <a href={page.pdf} target="_blank">
              <Presentation />
              Slides (PDF) <ArrowUpRight />
            </a>
          )}
        </section>
      </aside>
    </div>
  );
}
