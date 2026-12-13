"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Layers,
  Blocks,
  Rocket,
  ShieldCheck,
  Brain,
  Bug,
  Activity,
  Network,
  AudioLines,
  Flag,
  ChevronDown,
  ChevronsUpDown,
  Circle,
  CircleCheck,
} from "lucide-react";
import { lessons } from "@/lib/course";
import { useLearning } from "./learning";
import { Button } from "./ui/button";
export function Resume() {
  const { count, next } = useLearning();
  return (
    <Link className="action" href={lessons[next ?? 0].url}>
      {count === lessons.length
        ? "Review project"
        : next === undefined
          ? "Start learning"
          : "Resume lesson " + lessons[next].id}
      <ArrowRight />
    </Link>
  );
}
export function Progress({ full = false }) {
  const { count } = useLearning();
  const summary = count + " of " + lessons.length + " steps complete";
  return full ? (
    <>
      <div className="stats">
        <strong>{Math.round((count / lessons.length) * 100)}%</strong>
        {summary}
      </div>
      <progress
        aria-label="Steps completed"
        value={count}
        max={lessons.length}
      />
    </>
  ) : (
    <span>{summary}</span>
  );
}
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
] as const;
export function Curriculum() {
  const { next, rows } = useLearning();
  const [expanded, setExpanded] = useState<number[] | null>(null);
  const active = groups.findLastIndex(([start]) => start <= (next ?? 0));
  const visible = expanded ?? [active];
  const all = visible.length === groups.length;
  return (
    <div>
      <div className="heading">
        <h2>Course curriculum</h2>
        <button
          id="expand"
          onClick={() => setExpanded(all ? [] : groups.map((_, i) => i))}
        >
          {all ? "Collapse" : "Expand"} all <ChevronsUpDown />
        </button>
      </div>
      {groups.map(([start, title], i) => {
        const Icon = [
          Layers,
          Blocks,
          Rocket,
          ShieldCheck,
          Brain,
          Bug,
          Activity,
          Network,
          AudioLines,
          Flag,
        ][i];
        const group = lessons.slice(start, groups[i + 1]?.[0]);
        return (
          <details className="module" key={start} open={visible.includes(i)}>
            <summary
              onClick={(e) => {
                e.preventDefault();
                setExpanded(
                  visible.includes(i)
                    ? visible.filter((n) => n !== i)
                    : [...visible, i],
                );
              }}
            >
              <span>
                <Icon />
              </span>
              {title}
              <small>{group.length} lessons</small>
              <ChevronDown />
            </summary>
            {group.map((l) => {
              const done = rows["done/" + l.id];
              return (
                <Link
                  key={l.id}
                  prefetch={false}
                  href={l.url}
                  className={done ? "done" : ""}
                >
                  <b>{l.id}</b>
                  {l.title}
                  {done ? <CircleCheck /> : <Circle />}
                </Link>
              );
            })}
          </details>
        );
      })}
    </div>
  );
}
export function LessonTools({ id }: { id: string }) {
  const { store, rows, save, failed } = useLearning();
  const [draft, setDraft] = useState<string>();
  const [message, setMessage] = useState("");
  const note = "note/" + id,
    bookmark = "bookmark/" + id;
  useEffect(() => {
    if (store && rows.last !== id) void save("last", id);
  }, [id, store, save]);
  useEffect(() => {
    const blocks = Array.from(
      document.querySelectorAll("article details"),
    ).filter((el) =>
      el.querySelector("summary")?.textContent?.includes("Working solution"),
    );
    const first = blocks.find((b) =>
      b.querySelector("summary")?.textContent?.includes(rows.track || "Python"),
    );
    if (
      blocks.length === 2 &&
      first &&
      first !== blocks[0] &&
      first.parentNode === blocks[0].parentNode
    )
      blocks[0].before(first);
  }, [rows.track, id]);
  if (failed) return <p>Saving paused. Reload to reconnect.</p>;
  return (
    <div className="tools">
      <button
        id="bookmark"
        disabled={!store}
        aria-pressed={!!rows[bookmark]}
        onClick={() => save(bookmark, rows[bookmark] ? "" : "1")}
      >
        {rows[bookmark] ? "★ Bookmarked" : "☆ Bookmark"}
      </button>
      <details>
        <summary>My notes{rows[note] ? " •" : ""}</summary>
        <textarea
          disabled={!store}
          maxLength={4000}
          aria-label="Lesson notes"
          value={draft ?? rows[note] ?? ""}
          onChange={(e) => {
            setDraft(e.target.value);
            setMessage("");
          }}
          placeholder="What would you like to remember?"
        />
        <button
          disabled={!store}
          id="save"
          onClick={async () => {
            if (await save(note, draft ?? rows[note] ?? ""))
              setMessage(
                store?.cloud
                  ? "Note saved to account"
                  : "Note saved on this browser",
              );
          }}
        >
          Save note
        </button>{" "}
        <span role="status" id="notice" hidden={!message}>
          {message}
        </span>
      </details>
      <label>
        Track{" "}
        <select
          disabled={!store}
          value={rows.track || ""}
          onChange={(e) => save("track", e.target.value)}
        >
          <option value="">Both</option>
          <option>Python</option>
          <option>TypeScript</option>
        </select>
      </label>
    </div>
  );
}
export function Mark({ id }: { id: string }) {
  const { store, rows, save } = useLearning();
  const key = "done/" + id;
  return (
    <Button
      id="mark"
      className="action"
      disabled={!store}
      aria-pressed={!!rows[key]}
      onClick={() => save(key, rows[key] ? "" : "1")}
    >
      {rows[key] ? "Completed · Undo" : "Mark complete"}
    </Button>
  );
}
