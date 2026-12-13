import { Curriculum, Resume, Progress } from "@/components/progress";
import { SearchBox } from "@/components/navigation";
import { Terminal, BookOpen, ChevronRight } from "lucide-react";
import Link from "next/link";
export const metadata = { title: "Incident assistant" };
export default function Course() {
  return (
    <>
      <div className="hero">
        <img className="wave" src="/wave.svg" alt="" />
        <div className="tag">PROJECT 01</div>
        <h1>Incident assistant</h1>
        <p>
          Join the Checkout Reliability team. Build an assistant that helps the
          next shift see what failed, what’s been checked and what still needs
          investigation.
        </p>
        <Resume />
      </div>
      <div className="layout">
        <Curriculum />
        <aside>
          <section>
            <h3>Your progress</h3>
            <Progress full />
          </section>
          <section>
            <h3>Project resources</h3>
            <Link href="/resources/setup">
              <Terminal />
              Environment setup
              <ChevronRight />
            </Link>
            <Link href="/extras">
              <BookOpen />
              Extras · Libraries and guides
              <ChevronRight />
            </Link>
            <SearchBox pdf />
          </section>
        </aside>
      </div>
    </>
  );
}
