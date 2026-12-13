"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Search } from "lucide-react";
import { extras, matchesExtra, extraId } from "@/lib/extras";
import { lessons } from "@/lib/course";

const tracks = ["All", "Python", "TypeScript"] as const;
export function Catalog() {
  const [track, setTrack] = useState<(typeof tracks)[number]>("All");
  const [query, setQuery] = useState("");
  const items = extras.filter(
    (entry) =>
      (track === "All" ||
        (track === "Python" ? entry.python : entry.typescript)) &&
      matchesExtra(entry, query),
  );
  return (
    <>
      <div className="catalog-tools">
        <label>
          <Search size={18} />
          <input
            aria-label="Search extras"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search topic, package or lesson"
          />
        </label>
        <div role="group" aria-label="Filter by language">
          {tracks.map((t) => (
            <button
              key={t}
              aria-pressed={t === track}
              onClick={() => setTrack(t)}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="catalog">
        {items.map((item) => (
          <section key={item.title} id={extraId(item)}>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
            {item.python && track !== "TypeScript" && (
              <div>
                Python <code>{item.python}</code>
              </div>
            )}
            {item.typescript && track !== "Python" && (
              <div>
                TypeScript <code>{item.typescript}</code>
              </div>
            )}
            <div className="catalog-links">
              {item.guide && (
                <Link href={item.guide}>
                  <BookOpen size={16} />
                  Read guide
                </Link>
              )}
              {item.docs && (
                <a href={item.docs} target="_blank" rel="noopener">
                  Official docs <ArrowUpRight size={16} />
                </a>
              )}
            </div>
            <div className="related">
              Lessons{" "}
              {item.lessons.map((id) => (
                <Link
                  key={id}
                  title={lessons[Number(id)].title}
                  href={lessons[Number(id)].url}
                  prefetch={false}
                >
                  {id}
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
      {!items.length && (
        <p role="status">
          No matches.{" "}
          <button
            onClick={() => {
              setTrack("All");
              setQuery("");
            }}
          >
            Show all extras
          </button>
        </p>
      )}
    </>
  );
}
