"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Search,
  ChevronDown,
  Check,
  Presentation,
  ChevronRight,
} from "lucide-react";
import { extras, extraId, matchesExtra } from "@/lib/extras";
import { pages, project } from "@/lib/course";

export function Projects() {
  const details = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (details.current && !details.current.contains(e.target as Node))
        details.current.open = false;
    };
    document.addEventListener("click", close);
    return () => document.removeEventListener("click", close);
  }, []);
  return (
    <details id="projects" ref={details}>
      <summary>
        Projects <ChevronDown />
      </summary>
      <section>
        <Link href={project} onClick={() => (details.current!.open = false)}>
          01 &nbsp; Incident assistant <Check />
        </Link>
        <small>More projects coming soon</small>
      </section>
    </details>
  );
}
export function SearchBox({ pdf = false }: { pdf?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [text, setText] = useState<string[]>([]);
  const [mac, setMac] = useState(false);
  const open = () => {
    setQuery("");
    ref.current?.showModal();
    if (!pdf && !text.length)
      fetch("/search.json")
        .then((r) => r.json())
        .then(setText)
        .catch(() => {});
  };
  useEffect(() => {
    if (pdf) return;
    setMac(navigator.platform.includes("Mac"));
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [pdf, text]);
  const extraResults =
    !pdf && query.trim()
      ? extras.filter((item) => matchesExtra(item, query)).slice(0, 4)
      : [];
  const results = pages.filter(
    (p, i) =>
      (!pdf || p.pdf) &&
      [p.title, p.id, text[i]]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  const label = pdf ? "Find lesson slides" : "Search lessons and resources";
  return (
    <>
      {pdf ? (
        <button id="slides" onClick={open}>
          <Presentation />
          Lesson slides
          <ChevronRight />
        </button>
      ) : (
        <button aria-label="Search course" id="search" onClick={open}>
          <Search />
          <span>Search course</span>
          <kbd>{mac ? "⌘ K" : "Ctrl K"}</kbd>
        </button>
      )}
      <dialog
        ref={ref}
        aria-label={label}
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
      >
        <input
          aria-label={label}
          placeholder={label}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div>
          {extraResults.map((item) => (
            <a
              key={item.title}
              href={item.guide ?? "/extras#" + extraId(item)}
              onClick={() => ref.current?.close()}
            >
              Extras · {item.title}
            </a>
          ))}
          {results.length
            ? results.map((p) => (
                <Link
                  key={p.id}
                  prefetch={false}
                  href={pdf ? p.pdf! : p.url}
                  target={pdf ? "_blank" : undefined}
                  onClick={() => ref.current?.close()}
                >
                  {p.lesson ? p.id + " · " : ""}
                  {p.title}
                  {pdf ? " ↗" : ""}
                </Link>
              ))
            : !extraResults.length && <p>No results</p>}
        </div>
      </dialog>
    </>
  );
}
export function LegacyLinks() {
  const router = useRouter();
  useEffect(() => {
    const redirect = () => {
      const [, id, anchor] =
        location.hash.match(/^#page\/(\d+)(?:\/(.*))?$/) ?? [];
      if (location.hash === "#project") router.replace(project);
      else if (id && pages[+id])
        router.replace(pages[+id].url + (anchor ? "#" + anchor : ""));
    };
    redirect();
    window.addEventListener("hashchange", redirect);
    return () => window.removeEventListener("hashchange", redirect);
  }, [router]);
  return null;
}
